// ============================================================================
// FIREBASE ADAPTER — Auth asli (Firebase Auth) + Database asli (Firestore)
// Dengan dukungan lengkap Sosmed & Ads data
// ============================================================================

(function () {
  if (!window.FIREBASE_CONFIG || window.FIREBASE_CONFIG.apiKey === "YOUR_API_KEY") {
    document.addEventListener("DOMContentLoaded", () => {
      const root = document.getElementById("root");
      if (root) root.innerHTML =
        '<div style="max-width:520px;margin:80px auto;font-family:Sora,sans-serif;background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:28px;color:#0f172a">' +
        '<h2 style="margin:0 0 8px">⚙️ Konfigurasi Firebase belum diisi</h2>' +
        '<p style="color:#475569;line-height:1.6">Buka <code>assets/firebase-config.js</code> lalu tempelkan konfigurasi dari Firebase Console (Project Settings → Your apps). Lihat <b>FIREBASE-SETUP.md</b> untuk langkah lengkap.</p>' +
        '</div>';
    });
    return;
  }

  // ── Inisialisasi Firebase (compat SDK) ───────────────────────────────────
  firebase.initializeApp(window.FIREBASE_CONFIG);
  const auth = firebase.auth();
  const db = firebase.firestore();
  window._fb = { auth, db };

  // ── Mirror in-memory + pemetaan kunci ────────────────────────────────────
  // KEYMAP memetakan localStorage key → dokumen Firestore collection 'appdata'
  const KEYMAP = {
    // Koleksi aplikasi utama
    dmo_users: "users",
    dmo_tasks: "tasks",
    dmo_logs: "logs",
    dmo_docs: "docs",
    dmo_access: "access",
    join_finance_data: "finance",
    
    // ===== SOSMED & ADS (baru) =====
    dmo_manual_sosmed: "sosmed",      // Data manual sosmed dari input
    dmo_manual_ads: "ads",            // Data manual ads dari input
    dmo_sosmed_kpi: "sosmed_kpi",     // Target KPI sosmed per platform
  };
  
  const ARRAY_DOCS = ["users", "tasks", "logs", "docs", "finance", "sosmed", "ads"];
  const DEFAULTS = {
    dmo_users: [],
    dmo_tasks: [],
    dmo_logs: [],
    dmo_docs: [],
    join_finance_data: [],
    dmo_access: { sosmed: [], finance: [] },
    
    // Sosmed & Ads defaults
    dmo_manual_sosmed: [],
    dmo_manual_ads: [],
    dmo_sosmed_kpi: {},
  };
  
  const MIRROR = JSON.parse(JSON.stringify(DEFAULTS));
  const clone = (v) => (v == null ? v : JSON.parse(JSON.stringify(v)));

  // ── Override LS (baca mirror, tulis write-through) ────────────────────────
  LS.get = function (k) {
    if (k in KEYMAP) return clone(MIRROR[k]);
    try { return JSON.parse(localStorage.getItem(k)); } catch { return null; }
  };
  LS.set = function (k, v) {
    if (k in KEYMAP) { MIRROR[k] = clone(v); writeThrough(k); return; }
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  };

  // Finance memakai localStorage langsung → arahkan ke mirror juga.
  window.finData = function () { return clone(MIRROR["join_finance_data"]) || []; };
  window.finSave = function (d) { LS.set("join_finance_data", d); };

  // initStorage dulu menyemai localStorage; kini sumber data dari Firestore.
  window.initStorage = function () {};

  // ── Write-through ke Firestore (debounce per dokumen) ─────────────────────
  const timers = {};
  function writeThrough(k) {
    const docName = KEYMAP[k];
    if (!docName) return;
    clearTimeout(timers[docName]);
    timers[docName] = setTimeout(() => {
      const payload = (docName === "access")
        ? MIRROR[k]
        : { items: MIRROR[k] };
      db.collection("appdata").doc(docName).set(payload, { merge: true })
        .catch((e) => console.error(`[Firebase] Gagal menyimpan ${docName}:`, e));
    }, 250);
  }

  // ── Tarik semua data sekali (dipakai saat boot) ───────────────────────────
  async function loadAllOnce() {
    const names = Object.values(KEYMAP);
    const snaps = await Promise.all(
      names.map((n) => db.collection("appdata").doc(n).get())
    );
    snaps.forEach((snap, i) => applyDoc(names[i], snap.exists ? snap.data() : null));
  }

  function applyDoc(docName, data) {
    const key = Object.keys(KEYMAP).find((k) => KEYMAP[k] === docName);
    if (!key) return false;
    let val;
    
    if (docName === "access") {
      val = data && (data.sosmed || data.finance)
        ? { sosmed: data.sosmed || [], finance: data.finance || [] }
        : clone(DEFAULTS.dmo_access);
    } else if (ARRAY_DOCS.includes(docName)) {
      val = (data && Array.isArray(data.items)) ? data.items : [];
    } else {
      val = data || DEFAULTS[key];
    }
    
    const changed = JSON.stringify(MIRROR[key]) !== JSON.stringify(val);
    if (changed) MIRROR[key] = val;
    return changed;
  }

  // ── Listener real-time (sinkron antar perangkat) ──────────────────────────
  let listenersOn = false;
  function attachListeners() {
    if (listenersOn) return;
    listenersOn = true;
    Object.values(KEYMAP).forEach((docName) => {
      db.collection("appdata").doc(docName).onSnapshot((snap) => {
        const changed = applyDoc(docName, snap.exists ? snap.data() : null);
        // Kalau user yang sedang login profilnya berubah, segarkan juga.
        if (changed && state.currentUser) syncCurrentUserProfile();
        if (changed) {
          try {
            // Re-render untuk reflect perubahan data realtime
            if (typeof render === 'function') render();
            // Trigger custom event untuk modul lain (sosmed, dashboard, etc)
            document.dispatchEvent(new CustomEvent('firestore-update', { detail: docName }));
          } catch (e) {
            console.error('[Firebase] Error rendering after update:', e);
          }
        }
      });
    });
  }

  // ── Auth helpers ──────────────────────────────────────────────────────────
  window.fbSignOut = function () {
    return auth.signOut();
  };

  window.fbSignUp = function (email, password, displayName) {
    return auth.createUserWithEmailAndPassword(email, password)
      .then((cred) => {
        const uid = cred.user.uid;
        const userData = {
          id: uid,
          uid: uid,
          name: displayName || email.split("@")[0],
          email: email,
          role: "staff",
          position: "Staff",
        };
        // Tambah ke dmo_users dan sync ke Firestore
        const users = LS.get("dmo_users") || [];
        users.push(userData);
        LS.set("dmo_users", users);
        return userData;
      });
  };

  function syncCurrentUserProfile() {
    const u = state.currentUser;
    if (!u) return;
    const users = LS.get("dmo_users") || [];
    const idx = users.findIndex((x) => x.id === u.id || x.uid === u.uid);
    if (idx >= 0) Object.assign(u, users[idx]);
  }

  window.fbUpdateProfile = function (uid, updates) {
    const users = LS.get("dmo_users") || [];
    const idx = users.findIndex((u) => u.id === uid || u.uid === uid);
    if (idx >= 0) {
      users[idx] = Object.assign({}, users[idx], updates);
      LS.set("dmo_users", users);
      return users[idx];
    }
    return null;
  };

  // ── Bootstrap ──────────────────────────────────────────────────────────────
  window.fbInit = async function () {
    return new Promise((resolve) => {
      // Tunggu sampai auth state siap
      const unsub = auth.onAuthStateChanged(async (fbUser) => {
        unsub();
        try {
          // Tarik semua data Firestore ke MIRROR
          await loadAllOnce();
          
          // Pasang listener real-time
          attachListeners();
          
          // Set current user kalau sudah logged in
          if (fbUser) {
            const users = MIRROR.dmo_users || [];
            let currentUser = users.find((u) => u.uid === fbUser.uid);
            if (!currentUser) {
              // User pertama kali login, buat record
              currentUser = {
                id: fbUser.uid,
                uid: fbUser.uid,
                name: fbUser.displayName || fbUser.email.split("@")[0],
                email: fbUser.email,
                role: "staff",
                position: "Staff",
              };
              users.push(currentUser);
              LS.set("dmo_users", users);
            }
            if (typeof setCurrentUser === "function") setCurrentUser(currentUser);
          }
          
          resolve();
        } catch (e) {
          console.error("[Firebase] fbInit error:", e);
          resolve();
        }
      });
    });
  };

  // ── Helper functions untuk Sosmed & Ads (dari localStorage ke Firebase) ──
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
})();
