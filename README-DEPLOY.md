# strider.tech — Panduan Deploy Web & PWA (HP / Laptop)

Konfigurasi Firebase (`projectId: strider-tech`) sudah ditanam langsung di `index.html`.

## 1. Pasang Aturan Keamanan Database (`firestore.rules`) — WAJIB
1. Buka **Firebase Console** -> proyek **strider-tech** -> **Firestore Database** -> tab **Rules**.
2. Hapus isi lama, salin seluruh isi file `firestore.rules`, tempel, lalu klik **Publish**.
   *(Aturan ini mengunci data agar hanya akun pemilik UID yang bisa membaca/menulis datanya sendiri.)*

## 2. Aktifkan Login (Authentication)
1. Masuk ke **Authentication** -> **Sign-in method**.
2. Aktifkan **Email/Password** (paling stabil di browser HP) dan **Google** (pilih support email -> Save).

## 3. Online-kan Gratis lewat GitHub Pages (Bisa dari Chrome HP)
1. Buat repositori publik baru di GitHub: `<username-kamu>.github.io` (disarankan agar domain root bersih).
   *(Alternatif: beri nama `strider-tech`, lalu hubungkan ke Netlify dengan Publish directory `.`)*
2. Upload semua file di dalam paket ini (`index.html`, `manifest.json`, `sw.js`, `strider-logo.svg`, `strider-mark.svg`, `strider-icon-192.png`, `strider-icon-512.png`, `strider-icon-maskable-512.png`, `apple-touch-icon.png`) sejajar di folder utama repo.
3. Buka **Settings** -> **Pages** -> pilih Branch `main` / `/ (root)` -> **Save**.
4. Tunggu 1-2 menit sampai link `https://...` muncul.

## 4. Daftarkan Domain ke Authorized Domains
1. Buka **Firebase Console** -> **Authentication** -> **Settings** -> **Authorized domains** -> **Add domain**.
2. Masukkan domain hosting aktif tanpa `https://` dan tanpa `/` (misal `username.github.io` atau `namasitus.netlify.app`).

## 5. Pasang sebagai Aplikasi Android (PWA)
1. Buka link `https://...` langsung di **Google Chrome HP** (bukan pratinjau chat).
2. Login lewat tab **Daftar Akun** (Email & Kata Sandi) atau tombol Google.
3. Ketuk menu titik tiga Chrome -> **Tambahkan ke layar utama / Install app** (atau gunakan tombol **Pasang Aplikasi** di tab **Akun**).

## 6. (Opsional) Deploy ke Firebase Hosting agar Login Google 100% Satu Domain
Jika nanti memakai komputer atau Termux:
```bash
npm install -g firebase-tools
firebase login
firebase use strider-tech
firebase deploy
```
Setelah itu aktifkan custom domain `strider.tech` di menu **Hosting** -> **Add custom domain**.
