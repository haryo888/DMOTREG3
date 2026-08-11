# ✅ FIREBASE INTEGRATION IMPLEMENTATION CHECKLIST

**Project:** DMO LogBook Dashboard v2.0  
**Target:** Integrasi Firebase untuk Sosmed, Ads, & Dashboard  
**Status:** Ready for Implementation  

---

## 📋 Pre-Implementation

- [ ] **Backup project** sebelum mulai editing
  ```bash
  # Copy folder project ke backup
  cp -r dmo-logbook-firebase dmo-logbook-firebase-backup
  ```

- [ ] **Setup Firebase Project**
  - [ ] Buka https://console.firebase.google.com
  - [ ] Buat project baru atau select existing
  - [ ] Enable Firestore Database (Production Mode)
  - [ ] Enable Authentication → Email/Password
  - [ ] Copy Project Settings ke `assets/firebase-config.js`

- [ ] **Setup Firestore Rules**
  - [ ] Di Firebase Console → Firestore → Rules
  - [ ] Ganti dengan rules berikut:
  ```
  rules_version = '2';
  service cloud.firestore {
    match /databases/{database}/documents {
      match /appdata/{document=**} {
        allow read, write: if request.auth != null;
      }
    }
  }
  ```

- [ ] **Test Firebase Connection**
  - [ ] Deploy project dengan command: `firebase deploy --only firestore:rules`
  - [ ] Buka browser, check console.log tidak ada error `FIREBASE_CONFIG`

---

## 🔧 Step 1: Update `assets/js/90-firebase.js`

### ✅ Tambah KEYMAP untuk Sosmed & Ads

**File:** `assets/js/90-firebase.js` (line ~41)

**Ganti:**
```javascript
const KEYMAP = {
  dmo_users: "users",
  dmo_tasks: "tasks",
  dmo_logs: "logs",
  dmo_docs: "docs",
  join_finance_data: "finance",
  dmo_access: "access",
};
```

**Dengan:**
```javascript
const KEYMAP = {
  dmo_users: "users",
  dmo_tasks: "tasks",
  dmo_logs: "logs",
  dmo_docs: "docs",
  join_finance_data: "finance",
  dmo_access: "access",
  // Sosmed & Ads (NEW)
  dmo_manual_sosmed: "sosmed",
  dmo_manual_ads: "ads",
  dmo_sosmed_kpi: "sosmed_kpi",
};
```

**Checklist:**
- [ ] KEYMAP telah ditambah 3 entry baru
- [ ] Syntax JavaScript valid (test dengan online JS validator)

### ✅ Update ARRAY_DOCS & DEFAULTS

**File:** `assets/js/90-firebase.js` (line ~49-53)

**Ganti:**
```javascript
const ARRAY_DOCS = ["users", "tasks", "logs", "docs", "finance"];
const DEFAULTS = {
  dmo_users: [], dmo_tasks: [], dmo_logs: [], dmo_docs: [],
  join_finance_data: [], dmo_access: { sosmed: [], finance: [] },
};
```

**Dengan:**
```javascript
const ARRAY_DOCS = ["users", "tasks", "logs", "docs", "finance", "sosmed", "ads"];
const DEFAULTS = {
  dmo_users: [], dmo_tasks: [], dmo_logs: [], dmo_docs: [],
  join_finance_data: [], dmo_access: { sosmed: [], finance: [] },
  // Sosmed & Ads defaults
  dmo_manual_sosmed: [],
  dmo_manual_ads: [],
  dmo_sosmed_kpi: {},
};
```

**Checklist:**
- [ ] ARRAY_DOCS ditambah "sosmed" dan "ads"
- [ ] DEFAULTS ditambah 3 key baru

### ✅ Perbaiki function `applyDoc()`

**File:** `assets/js/90-firebase.js` (line ~96-108)

**Ganti:**
```javascript
function applyDoc(docName, data) {
  const key = Object.keys(KEYMAP).find((k) => KEYMAP[k] === docName);
  if (!key) return false;
  let val;
  if (docName === "access") {
    val = data && (data.sosmed || data.finance) ? { sosmed: data.sosmed || [], finance: data.finance || [] } : clone(DEFAULTS.dmo_access);
  } else {
    val = (data && Array.isArray(data.items)) ? data.items : [];
  }
  const changed = JSON.stringify(MIRROR[key]) !== JSON.stringify(val);
  if (changed) MIRROR[key] = val;
  return changed;
}
```

**Dengan:**
```javascript
function applyDoc(docName, data) {
  const key = Object.keys(KEYMAP).find((k) => KEYMAP[k] === docName);
  if (!key) return false;
  let val;
  if (docName === "access") {
    val = data && (data.sosmed || data.finance) ? { sosmed: data.sosmed || [], finance: data.finance || [] } : clone(DEFAULTS.dmo_access);
  } else if (docName === "sosmed_kpi") {
    // sosmed_kpi adalah object, bukan array
    val = (data && typeof data === "object" && !Array.isArray(data)) ? data : {};
  } else if (ARRAY_DOCS.includes(docName)) {
    val = (data && Array.isArray(data.items)) ? data.items : [];
  } else {
    val = data || DEFAULTS[key];
  }
  const changed = JSON.stringify(MIRROR[key]) !== JSON.stringify(val);
  if (changed) MIRROR[key] = val;
  return changed;
}
```

**Checklist:**
- [ ] Tambah kondisi untuk `sosmed_kpi` (object bukan array)
- [ ] Tambah kondisi untuk check ARRAY_DOCS

### ✅ Tambah Helper Functions untuk Sosmed & Ads

**File:** `assets/js/90-firebase.js` (sebelum line 422 `window.startApp`)

**Tambahkan code berikut:**
```javascript
// ── Helper functions untuk Sosmed & Ads ──────────────────────────────────
/**
 * Sinkronisasi data manual sosmed dari localStorage ke Firestore
 * @param {Array} items - Array data sosmed dari manual input
 */
window.fbSyncSosmed = function (items) {
  LS.set("dmo_manual_sosmed", items || []);
};

/**
 * Sinkronisasi data manual ads dari localStorage ke Firestore
 * @param {Array} items - Array data ads dari manual input
 */
window.fbSyncAds = function (items) {
  LS.set("dmo_manual_ads", items || []);
};

/**
 * Simpan KPI sosmed per platform
 * @param {Object} kpiData - KPI data { "Instagram|all": { foll: X, eng: Y, ... }, ... }
 */
window.fbSyncSosmedKpi = function (kpiData) {
  LS.set("dmo_sosmed_kpi", kpiData || {});
};

/**
 * Get semua data sosmed (dari Firestore via mirror)
 */
window.fbGetSosmed = function () {
  return LS.get("dmo_manual_sosmed") || [];
};

/**
 * Get semua data ads (dari Firestore via mirror)
 */
window.fbGetAds = function () {
  return LS.get("dmo_manual_ads") || [];
};

/**
 * Get KPI sosmed
 */
window.fbGetSosmedKpi = function () {
  return LS.get("dmo_sosmed_kpi") || {};
};
```

**Checklist:**
- [ ] 6 helper functions ditambahkan
- [ ] Semua function mengakses LS (yang sudah override ke mirror)
- [ ] Syntax JavaScript valid

---

## 🔧 Step 2: Update `assets/js/11-sosmed.js`

### ✅ Update `initManualInput()` untuk sync ke Firebase

**File:** `assets/js/11-sosmed.js` (cari function `initManualInput`)

**Di tempat call `renderSmManual()` & `renderAllForCurrentYears()` (dalam event listener), tambahkan:**

```javascript
// Setelah: renderSmManual(); renderAllForCurrentYears(); toast('Data sosmed tersimpan', 'success');
// TAMBAHKAN:
if (typeof fbSyncSosmed === 'function') fbSyncSosmed(arr);
```

**Contoh for Sosmed:**
```javascript
const arr = readLS(MAN_SM); 
arr.push(rec); 
writeLS(MAN_SM, arr);

// TAMBAHKAN BARIS INI
if (typeof fbSyncSosmed === 'function') fbSyncSosmed(arr);

renderSmManual(); 
renderAllForCurrentYears(); 
toast('Data sosmed tersimpan', 'success');
```

**Untuk Ads (similar):**
```javascript
const arr = readLS(MAN_ADS);
arr.push(rec);
writeLS(MAN_ADS, arr);

// TAMBAHKAN BARIS INI
if (typeof fbSyncAds === 'function') fbSyncAds(arr);

renderAdsManual(); 
renderAllForCurrentYears(); 
toast('Data ads tersimpan', 'success');
```

**Checklist:**
- [ ] `fbSyncSosmed()` call ditambah di sosmed save handler
- [ ] `fbSyncAds()` call ditambah di ads save handler
- [ ] `fbSyncSosmed()` call ditambah di delete handler
- [ ] `fbSyncAds()` call ditambah di delete handler
- [ ] `fbSyncSosmed([])` call ditambah di "Hapus Semua" handler
- [ ] `fbSyncAds([])` call ditambah di "Hapus Semua" handler

### ✅ Update Delete handlers untuk sync ke Firebase

**Di dalam renderSmManual() & renderAdsManual()**, saat delete:

```javascript
// Setelah: writeLS(MAN_SM, filtered);
// TAMBAHKAN:
if (typeof fbSyncSosmed === 'function') fbSyncSosmed(filtered);
```

**Checklist:**
- [ ] Delete handlers untuk sosmed sync ke Firebase
- [ ] Delete handlers untuk ads sync ke Firebase

### ✅ Tambah Real-time Event Listener

**Di dalam function `initManualInput()` atau `init()`, tambahkan:**

```javascript
// Dengarkan update dari Firestore (real-time sync)
document.addEventListener('firestore-update', (ev) => {
  if (ev.detail === 'sosmed' || ev.detail === 'ads') {
    // Data dari Firestore telah diupdate, re-render
    try { 
      renderSmManual(); 
      renderAdsManual(); 
      renderAllForCurrentYears(); 
    } catch(e) {
      console.error('[Sosmed] Firestore update render error:', e);
    }
  }
});
```

**Checklist:**
- [ ] Event listener untuk `firestore-update` ditambahkan
- [ ] Listener check untuk `sosmed` atau `ads` update
- [ ] Auto re-render triggered

---

## 🔧 Step 3: Update `assets/js/04-dashboard.js` (Optional)

### ✅ Load Sosmed Data dari Firebase saat init

**File:** `assets/js/04-dashboard.js`

Jika ada function `initDashboard()` atau `renderDashboard()`, tambahkan:

```javascript
// Load sosmed data dari Firebase untuk dashboard charts
const sosmedData = typeof fbGetSosmed === 'function' ? fbGetSosmed() : [];
const adsData = typeof fbGetAds === 'function' ? fbGetAds() : [];

// Gunakan sosmedData & adsData untuk render charts
```

**Checklist:**
- [ ] Dashboard load data dari `fbGetSosmed()` & `fbGetAds()`
- [ ] Charts render dengan data terbaru dari Firestore
- [ ] Auto-update saat Firestore data berubah

---

## 🧪 Testing & Validation

### ✅ Test 1: JavaScript Syntax

```javascript
// Di browser DevTools Console:
// Pastikan tidak ada syntax error
console.log(typeof fbSyncSosmed); // "function"
console.log(typeof fbGetSosmed);  // "function"
```

**Checklist:**
- [ ] `fbSyncSosmed` function accessible
- [ ] `fbGetSosmed` function accessible
- [ ] Tidak ada error di console

### ✅ Test 2: Data Input & Firebase Save

1. [ ] Buka aplikasi, login
2. [ ] Go to Sosmed → Manual Input
3. [ ] Isi form: Januari 2024, Area 1, Instagram, Followers 50000
4. [ ] Click "Simpan"
5. [ ] Buka Firebase Console → Firestore → appdata/sosmed
6. [ ] ✅ Cek data muncul dengan struktur: `{ items: [{ month: "Januari", ... }] }`

**Checklist:**
- [ ] Data sosmed muncul di Firestore
- [ ] Struktur: `items` array dengan records
- [ ] Toast notification "Data sosmed tersimpan" muncul

### ✅ Test 3: Real-time Sync

1. [ ] Buka 2 browser window dengan aplikasi
2. [ ] Di Window 1: Input data sosmed baru
3. [ ] Di Window 2: Cek dashboard auto-update tanpa refresh
4. [ ] ✅ Data muncul di Window 2 (real-time)

**Checklist:**
- [ ] Real-time sync bekerja
- [ ] Tidak perlu manual refresh
- [ ] Data konsisten di semua perangkat

### ✅ Test 4: Offline Mode

1. [ ] Buka DevTools → Network → Offline
2. [ ] Input data sosmed
3. [ ] ✅ Data disimpan ke localStorage (bukan Firestore, normal)
4. [ ] Nyalakan network
5. [ ] ✅ Data otomatis sync ke Firestore

**Checklist:**
- [ ] Offline mode tetap bisa input data
- [ ] Online kembali, data auto sync ke Firestore

### ✅ Test 5: Delete & Sync

1. [ ] Input 3 data sosmed
2. [ ] Delete 1 data
3. [ ] Buka Firestore → appdata/sosmed
4. [ ] ✅ Cek dokumen hanya punya 2 items (tidak 3)

**Checklist:**
- [ ] Delete handler trigger Firebase sync
- [ ] Firestore dokumen updated langsung

### ✅ Test 6: Dashboard Charts

1. [ ] Input beberapa data sosmed (Instagram, Facebook, TikTok)
2. [ ] Go to Dashboard
3. [ ] ✅ Cek charts menampilkan data dengan benar
4. [ ] Charts responsive terhadap filter tahun/bulan

**Checklist:**
- [ ] Dashboard load data dari Firestore
- [ ] Charts render dengan data terbaru
- [ ] Filter bekerja dengan baik

---

## 📊 Performance Monitoring

### Debouncing Write
- [ ] Verify bahwa multiple rapid saves di-debounce (cek Firestore write count)
- [ ] Expected: 1 write untuk multiple changes dalam 250ms window

### Data Clone
- [ ] No mutation errors di console
- [ ] Data integrity maintained across operations

### Real-time Listener
- [ ] Check Network tab → WebSocket connections aktif
- [ ] Listener tetap active setelah long operation

---

## 🚀 Deployment

### Pre-Production
- [ ] Semua tests passed ✅
- [ ] Backup data production sudah dilakukan
- [ ] Firestore Rules sudah diupdate
- [ ] Firebase credentials sudah dikonfigurasi

### Production Checklist
- [ ] Deploy ke Firebase Hosting: `firebase deploy`
- [ ] Test di production environment
- [ ] Monitor Firestore quota & latency
- [ ] Setup backup rules di Firestore (auto-backups)

---

## 📝 Documentation

- [ ] `FIREBASE_INTEGRATION.md` sudah created
- [ ] Helper function dokumentasi tersedia
- [ ] Error troubleshooting guide tersedia
- [ ] API reference tersedia

---

## 🎯 Completion Status

**Total Checklist Items:** ~80

**Estimated Time:**
- Setup Firebase: 15 min
- Code Updates: 30 min
- Testing: 30 min
- **Total: ~75 minutes**

---

## 📞 Post-Implementation Support

Jika ada issue:
1. Check browser DevTools Console untuk error
2. Check Firestore Rules di Firebase Console
3. Check Firebase credentials di `assets/firebase-config.js`
4. Check network connectivity
5. Clear browser cache & localStorage (jika perlu)
6. Check Firestore write quota

---

**Ready to implement? Start with Step 1! ✅**
