# 📊 Integrasi Firebase DMO Dashboard v2.0

**Tanggal Update:** Juli 2024  
**Status:** Ready to Production  
**Fitur Utama:** Dashboard DMO + Sosmed + Ads semua terhubung ke Firebase Firestore

---

## 📌 Overview

DMO Dashboard sekarang terintegrasi penuh dengan Firebase untuk:
- ✅ **Autentikasi** menggunakan Firebase Auth
- ✅ **Penyimpanan Data Aplikasi** (users, tasks, logs, docs, finance) di Firestore
- ✅ **Penyimpanan Data Sosmed** (manual input, KPI) di Firestore  
- ✅ **Penyimpanan Data Ads** (manual input, tracking) di Firestore
- ✅ **Real-time Sync** antar perangkat via onSnapshot listener
- ✅ **Dashboard Auto-Update** saat data berubah di Firestore

---

## 🏗️ Struktur Firebase Firestore

### Collection: `appdata`

Semua data disimpan dalam koleksi `appdata` dengan dokumen-dokumen berikut:

```
appdata/
├── users          → { items: [{ id, uid, name, email, role, position }, ...] }
├── tasks          → { items: [{ ... }, ...] }
├── logs           → { items: [{ ... }, ...] }
├── docs           → { items: [{ ... }, ...] }
├── finance        → { items: [{ ... }, ...] }
├── access         → { sosmed: [], finance: [] }
├── sosmed         → { items: [{ month, year, area, platform, foll, post, imp, eng }, ...] }
├── ads            → { items: [{ month, year, area, imp, traffic, leads, ... }, ...] }
└── sosmed_kpi     → { "Instagram|all": { foll: X, eng: Y, ... }, ... }
```

---

## 🔧 Setup & Konfigurasi

### 1. Firebase Console Setup

1. Buka [Firebase Console](https://console.firebase.google.com)
2. Buat Project atau gunakan yang ada
3. Enable **Firestore Database** (Production Mode, nanti setup rules)
4. Enable **Authentication** → Email/Password provider
5. Copy **Project Settings** ke `assets/firebase-config.js`

### 2. Konfigurasi `assets/firebase-config.js`

```javascript
window.FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};
```

### 3. Setup Firestore Rules

Gunakan rules di bawah untuk production (full access untuk test):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Hanya authenticated user yang bisa akses appdata
    match /appdata/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

---

## 📂 File-File yang Dimodifikasi

### ✏️ `/assets/js/90-firebase.js`
**Perubahan Utama:**
- ✅ Tambah KEYMAP: `dmo_manual_sosmed`, `dmo_manual_ads`, `dmo_sosmed_kpi`
- ✅ Update ARRAY_DOCS & DEFAULTS untuk sosmed & ads
- ✅ Perbaiki `applyDoc()` untuk handle sosmed_kpi (object bukan array)
- ✅ Tambah helper functions:
  - `fbSyncSosmed(items)` - Simpan data sosmed ke Firebase
  - `fbSyncAds(items)` - Simpan data ads ke Firebase
  - `fbGetSosmed()` - Ambil data sosmed dari Firebase
  - `fbGetAds()` - Ambil data ads dari Firebase
  - `fbGetSosmedKpi()` - Ambil KPI sosmed dari Firebase

### ✏️ `/assets/js/11-sosmed.js`
**Perubahan Utama:**
- ✅ Update `initManualInput()` untuk call `fbSyncSosmed()` & `fbSyncAds()` setelah simpan
- ✅ Update `renderSmManual()` & `renderAdsManual()` untuk trigger Firebase sync saat delete
- ✅ Tambah event listener untuk `firestore-update` → auto re-render saat data sync dari Firestore
- ✅ Perbaiki bug TikTok tidak terintegrasi saat filter "Semua Tahun"

---

## 🚀 Cara Kerja Data Flow

### Input Data Sosmed/Ads

```
User Input Form
    ↓
Click "Simpan" button
    ↓
initManualInput() event handler
    ↓
readLS(MAN_SM) → push data baru
    ↓
writeLS(MAN_SM, arr)
    ↓
[Firebase Override] LS.set() diintercept
    ↓
MIRROR[key] = clone(v)
    ↓
writeThrough(k) → Firestore write (debounced 250ms)
    ↓
appdata/sosmed dokumen updated ✅
```

### Real-time Sync Antar Perangkat

```
Firestore: appdata/sosmed updated
    ↓
onSnapshot listener triggered (di attachListeners)
    ↓
applyDoc('sosmed', data)
    ↓
MIRROR['dmo_manual_sosmed'] updated
    ↓
Custom event 'firestore-update' fired
    ↓
renderAllForCurrentYears() auto called
    ↓
Dashboard charts + tables re-render ✅
```

### Read Data (Bootstrap)

```
startApp() called
    ↓
fbInit() / loadAllOnce()
    ↓
Fetch semua dokumen dari appdata/
    ↓
applyDoc() populate MIRROR
    ↓
attachListeners() pasang real-time watchers
    ↓
render() tampilkan data
    ↓
aplikasi siap ✅
```

---

## 💾 API Helper Functions

### `fbSyncSosmed(items: Array)`
Simpan/update data sosmed ke Firebase.
```javascript
const sosmedData = [
  { month: 'Januari', year: '2024', area: 'Area 1', platform: 'Instagram', foll: 50000, post: 15, imp: 10000, eng: 500 },
  // ...
];
fbSyncSosmed(sosmedData);
```

### `fbSyncAds(items: Array)`
Simpan/update data ads ke Firebase.
```javascript
const adsData = [
  { month: 'Januari', year: '2024', area: 'Area 1', imp: 50000, traffic: 5000, leads: 150, valid: 100, verified: 80, agree: 60, ps: 20, spend: 5000000 },
  // ...
];
fbSyncAds(adsData);
```

### `fbGetSosmed(): Array`
Ambil semua data sosmed dari Firestore (via mirror).
```javascript
const sosmedArray = fbGetSosmed();
console.log(sosmedArray); // Array of sosmed records
```

### `fbGetAds(): Array`
Ambil semua data ads dari Firestore (via mirror).
```javascript
const adsArray = fbGetAds();
console.log(adsArray); // Array of ads records
```

### `fbSyncSosmedKpi(kpiData: Object)`
Simpan KPI sosmed per platform & segment.
```javascript
const kpi = {
  "Instagram|all": { foll: 100000, eng: 5000 },
  "TikTok|1": { foll: 50000, eng: 2000 },
  // ...
};
fbSyncSosmedKpi(kpi);
```

### `fbGetSosmedKpi(): Object`
Ambil semua KPI sosmed.
```javascript
const allKpi = fbGetSosmedKpi();
console.log(allKpi);
```

---

## 🔄 Real-time Event Handling

### Dengarkan Update dari Firestore

Di modul mana pun, bisa dengarkan update:

```javascript
document.addEventListener('firestore-update', (event) => {
  const docName = event.detail; // 'sosmed', 'ads', 'users', dll
  console.log(`Data ${docName} telah diupdate dari Firestore`);
  
  if (docName === 'sosmed') {
    // Akses data terbaru via fbGetSosmed()
    const sosmed = fbGetSosmed();
    // Update chart, tabel, dll
  }
});
```

### Atau Gunakan onSnapshot Langsung (Advanced)

```javascript
const { db } = window._fb;
db.collection('appdata').doc('sosmed').onSnapshot((snap) => {
  if (snap.exists) {
    const sosmedData = snap.data().items;
    console.log('Sosmed updated:', sosmedData);
  }
});
```

---

## ⚡ Optimasi & Best Practices

### 1. Debouncing Write
- Setiap perubahan data di-debounce 250ms sebelum write ke Firestore
- Mencegah penulisan terlalu sering, menghemat quota Firestore

### 2. Clone Data
- Semua data di-clone saat read/write untuk mencegah mutation
- Mirror in-memory independen dari Firestore

### 3. Merge Set
- Gunakan `set(payload, { merge: true })` agar tidak overwrite dokumen lain
- Data existing di dokumen tetap aman

### 4. Error Handling
- Semua error Firestore di-log ke console
- Aplikasi tetap berfungsi offline (dari mirror + localStorage)

---

## 🧪 Testing

### Test 1: Data Input Sosmed
1. Buka halaman Sosmed
2. Isi form: Januari, 2024, Area 1, Instagram, Followers 50000, dll
3. Click "Simpan"
4. Buka Firebase Console → Firestore → appdata/sosmed
5. ✅ Cek data muncul di dokumen

### Test 2: Real-time Sync Antar Device
1. Buka Dashboard di Device A (Browser 1)
2. Buka Dashboard di Device B (Browser 2, incognito)
3. Di Device A, input data sosmed baru
4. Di Device B, cek dashboard auto-update tanpa refresh
5. ✅ Data muncul real-time

### Test 3: Offline Mode
1. Buka Dashboard, input data sosmed
2. Buka DevTools → Network → Offline
3. Input data sosmed lagi
4. ✅ Data disimpan ke localStorage
5. Nyalakan network kembali
6. ✅ Data sync otomatis ke Firestore

---

## 🐛 Troubleshooting

### Problem: Data tidak muncul di Firestore
**Solution:**
1. Cek Firebase credentials di `assets/firebase-config.js`
2. Cek Firestore Rules izinkan write untuk authenticated user
3. Buka DevTools Console, cek error messages
4. Pastikan user sudah login (Firebase Auth)

### Problem: Dashboard tidak update saat data berubah
**Solution:**
1. Cek browser console untuk error
2. Pastikan `firestore-update` event listener di-attach
3. Cek Firestore onSnapshot listener aktif (Network tab)
4. Refresh browser & coba lagi

### Problem: Data hilang saat offline
**Solution:**
1. Data offline disimpan di localStorage
2. Saat online kembali, akan otomatis sync ke Firestore
3. Jangan clear localStorage saat offline

---

## 📋 Migration dari localStorage ke Firebase

Jika sebelumnya pakai localStorage saja:

1. **Backup data lama:**
   ```javascript
   const backup = {
     sosmed: readLS('dmo_manual_sosmed'),
     ads: readLS('dmo_manual_ads')
   };
   console.log(JSON.stringify(backup));
   ```

2. **Buat dokumen Firestore manual atau via code:**
   ```javascript
   db.collection('appdata').doc('sosmed').set({
     items: backup.sosmed
   });
   db.collection('appdata').doc('ads').set({
     items: backup.ads
   });
   ```

3. **Atau gunakan helper function:**
   ```javascript
   fbSyncSosmed(backup.sosmed);
   fbSyncAds(backup.ads);
   ```

---

## 📞 Support & Issues

Jika ada pertanyaan atau bug:
1. Cek console.log untuk error messages
2. Cek Firestore Rules di Firebase Console
3. Pastikan internet connection stabil
4. Clear browser cache & localStorage
5. Refresh page & coba lagi

---

## 📝 Changelog

### v2.0 (Latest)
- ✅ Integrasi Firebase Firestore untuk sosmed & ads
- ✅ Real-time sync antar perangkat
- ✅ Helper functions fbSync*/fbGet*
- ✅ Perbaikan bug TikTok integration
- ✅ Auto re-render saat Firestore update

### v1.0 (Sebelumnya)
- localStorage saja untuk sosmed & ads
- TikTok bug saat filter "Semua Tahun"

---

**Dokumentasi ini akan di-update seiring development.** 📚
