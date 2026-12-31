const functions = require('firebase-functions');
const admin = require('firebase-admin');
const crypto = require('crypto');

admin.initializeApp();
const db = admin.firestore();

// Contoh webhook Midtrans / Xendit untuk update status order & catat mutasi secara aman di server.
// Set secret di environment Firebase Functions, jangan pernah taruh di index.html.
exports.paymentWebhook = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');

  try {
    const serverKey = process.env.MIDTRANS_SERVER_KEY || '';
    const { order_id, status_code, gross_amount, signature_key, transaction_status, payment_type, uid, orderDocId } = req.body || {};

    if (serverKey && signature_key) {
      const expected = crypto
        .createHash('sha512')
        .update(`${order_id}${status_code}${gross_amount}${serverKey}`)
        .digest('hex');
      if (expected !== signature_key) {
        return res.status(401).json({ ok: false, error: 'Invalid signature' });
      }
    }

    const isPaid = transaction_status === 'settlement' || transaction_status === 'capture';
    if (!isPaid || !uid || !orderDocId) {
      return res.status(200).json({ ok: true, ignored: true });
    }

    const amount = Math.max(0, Math.round(Number(gross_amount) || 0));
    const base = db.collection('users').doc(uid);
    const orderRef = base.collection('orders').doc(orderDocId);

    await db.runTransaction(async (tx) => {
      const snap = await tx.get(orderRef);
      if (!snap.exists) return;
      const cur = snap.data();
      const nextPaid = Math.max(Number(cur.paid) || 0, amount);
      tx.update(orderRef, {
        paid: nextPaid,
        lastPaymentMethod: payment_type || 'QRIS',
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      const payRef = base.collection('payments').doc(`webhook_${order_id}`);
      tx.set(payRef, {
        type: 'income',
        amount,
        date: new Date().toISOString().slice(0, 10),
        category: (payment_type || 'QRIS').toUpperCase(),
        orderId: orderDocId,
        description: `Webhook ${order_id}`,
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, error: 'Internal error' });
  }
});
