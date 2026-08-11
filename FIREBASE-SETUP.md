# 🔥 Panduan Setup Firebase — DMO LogBook

Aplikasi ini sekarang memakai **Firebase Authentication** (login asli) dan
**Cloud Firestore** (database asli, tersinkron real-time antar perangkat).
Tidak perlu build tool — cukup HTML/JS biasa.

---

## 1. Buat Proyek Firebase

1. Buka [console.firebase.google.com](https://console.firebase.google.com) → **Add project**.
2. Beri nama (mis. `dmo-logbook`), ikuti langkahnya sampai selesai.

## 2. Aktifkan Authentication (Email/Password)

1. Menu kiri → **Build → Authentication → Get started**.
2. Tab **Sign-in method** → aktifkan **Email/Password** → **Save**.

## 3. Buat Cloud Firestore

1. Menu kiri → **Build → Firestore Database → Create database**.
2. Pilih lokasi (mis. `asia-southeast2` / Jakarta) → **Next**.
3. Mulai dengan mode apa pun — rules akan kita timpa di langkah 5.

## 4. Ambil konfigurasi & tempel ke aplikasi

1. **Project Settings** (ikon gerigi) → bagian **Your apps** → **Web app** (`</>`).
2. Daftarkan app, salin objek `firebaseConfig`.
3. Buka **`assets/firebase-config.js`** dan ganti nilainya:

```js
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "dmo-logbook.firebaseapp.com",
  projectId: "dmo-logbook",
  storageBucket: "dmo-logbook.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef",
};
```

> Nilai-nilai ini memang dipasang di sisi klien — itu normal untuk Firebase.
> Keamanan data dijaga oleh **Firestore Rules** (langkah berikut), bukan dengan
> menyembunyikan apiKey.

## 5. Pasang Firestore Rules

File **`firestore.rules`** sudah disertakan. Tempel isinya ke
**Firestore → Rules** di Console, atau deploy lewat CLI:

```bash
npm install -g firebase-tools
firebase login
firebase deploy --only firestore:rules
```

Rules bawaan: siapa pun yang **sudah login** boleh baca/tulis data tim.
Cocok untuk alat internal. Bisa diperketat per-role nanti.

## 6. Jalankan & buat akun Manager pertama

```bash
npm start          # atau: npx http-server
```

Buka di browser. Karena belum ada akun, halaman login menampilkan kotak
**"Setup pertama — buat akun Manager"**. Isi nama, email, password (min. 6
karakter) → **Buat Akun Manager**. Anda langsung masuk sebagai Manager.

Setelah itu tambahkan staff/magang lewat menu **Monitoring → Tambah Anggota**
(akun mereka otomatis dibuat di Firebase Auth).

## 7. Deploy ke Firebase Hosting (opsional)

```bash
firebase init hosting   # public dir: "." (titik)
firebase deploy
```

---

## Cara kerja singkat (untuk developer)

- **`assets/js/90-firebase.js`** adalah adapter inti. Ia menimpa `LS.get/LS.set`
  dan `finData/finSave` agar **membaca dari mirror in-memory** (sinkron, supaya
  semua kode `render()` lama tetap jalan) dan **menulis write-through ke Firestore**.
- Data disimpan di koleksi `appdata` (1 dokumen per kategori: `users`, `tasks`,
  `logs`, `docs`, `finance`, `access`).
- `onSnapshot` membuat data tersinkron real-time antar perangkat.
- Login/logout/registrasi anggota/ganti password memakai Firebase Auth asli.

## Troubleshooting

| Masalah | Solusi |
|---|---|
| Layar "Konfigurasi Firebase belum diisi" | Isi `assets/firebase-config.js`. |
| "Missing or insufficient permissions" | Deploy `firestore.rules` (langkah 5). |
| Tidak bisa tambah anggota | Pastikan Email/Password aktif & password ≥ 6 karakter. |
| Ubah email gagal ("requires-recent-login") | Logout lalu login lagi, baru ubah email. |
