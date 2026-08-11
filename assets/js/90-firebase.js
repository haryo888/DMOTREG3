// ============================================================================
// FIREBASE ADAPTER — Auth asli (Firebase Auth) + Database asli (Firestore)
// ----------------------------------------------------------------------------
// Strategi: app ini sinkron (render() membaca localStorage langsung). Daripada
// menulis ulang semua fitur jadi async, kita:
//   1. Tarik seluruh data dari Firestore ke "mirror" in-memory saat boot.
//   2. Override LS.get/LS.set & finData/finSave agar BACA dari mirror (sinkron)
//      dan TULIS write-through ke Firestore.
//   3. Pasang listener real-time (onSnapshot) → data tersinkron antar perangkat.
//   4. Login/logout/registrasi anggota pakai Firebase Auth yang sebenarnya.
//
// Pemetaan Firestore (koleksi "appdata", 1 dokumen per kategori):
//   appdata/users   = { items:[ {id,uid,name,email,role,position} ] }
//   appdata/tasks   = { items:[ ... ] }
//   appdata/logs    = { items:[ ... ] }
//   appdata/docs    = { items:[ ... ] }
//   appdata/finance = { items:[ ... ] }
//   appdata/access  = { sosmed:[], finance:[], kpi:{ userId:"view"|"edit" } }
//   appdata/kpis    = { items:[ ... ] }  — item KPI manual (target + realisasi bulanan)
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
  // ===== SOSMED & ADS: Menambahkan koleksi Firestore untuk data sosmed & ads =====
  const KEYMAP = {
    dmo_users: "users",
    dmo_tasks: "tasks",
    dmo_logs: "logs",
    dmo_docs: "docs",
    join_finance_data: "finance",
    dmo_access: "access",
    dmo_kpis: "kpis",
    // Sosmed & Ads (baru)
    dmo_manual_sosmed: "sosmed",
    dmo_manual_ads: "ads",
    dmo_sosmed_kpi: "sosmed_kpi",
  };
  const ARRAY_DOCS = ["users", "tasks", "logs", "docs", "finance", "sosmed", "ads", "kpis"];
  const DEFAULTS = {
    dmo_users: [], dmo_tasks: [], dmo_logs: [], dmo_docs: [],
    join_finance_data: [], dmo_access: { sosmed: [], finance: [], kpi: {} },
    dmo_kpis: [],
    // Sosmed & Ads defaults
    dmo_manual_sosmed: [],
    dmo_manual_ads: [],
    dmo_sosmed_kpi: {},
  };
  const MIRROR = JSON.parse(JSON.stringify(DEFAULTS));
  const clone = (v) => (v == null ? v : JSON.parse(JSON.stringify(v)));

  // ── Override LS (baca mirror, tulis write-through) ────────────────────────
  // LS adalah const tapi objeknya bisa dimutasi → kita ganti method-nya.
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
    clearTimeout(timers[docName]);
    timers[docName] = setTimeout(() => {
      const payload = docName === "access" ? MIRROR[k] : { items: MIRROR[k] };
      db.collection("appdata").doc(docName).set(payload)
        .catch((e) => console.error("Gagal menyimpan", docName, e));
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
      val = data && (data.sosmed || data.finance || data.kpi) ? { sosmed: data.sosmed || [], finance: data.finance || [], kpi: data.kpi || {} } : clone(DEFAULTS.dmo_access);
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
        if (changed) try { render(); } catch {}
      }, (e) => console.error("listener", docName, e));
    });
  }

  function findProfile(fbUser) {
    const users = MIRROR.dmo_users || [];
    return users.find((u) => u.uid === fbUser.uid) ||
           users.find((u) => (u.email || "").toLowerCase() === (fbUser.email || "").toLowerCase()) || null;
  }
  function syncCurrentUserProfile() {
    if (!auth.currentUser) return;
    const p = findProfile(auth.currentUser);
    if (p) state.currentUser = p;
  }

  // ── Override AUTH: login / logout ─────────────────────────────────────────
  window.doLogin = async function () {
    const email = (document.getElementById("login-email").value || "").trim();
    const pw = document.getElementById("login-pw").value || "";
    const errEl = document.getElementById("login-error");
    if (!email || !pw) { if (errEl) errEl.innerHTML = '<div class="error-msg">Email dan password wajib diisi.</div>'; return; }
    try {
      await auth.signInWithEmailAndPassword(email, pw);
      // onAuthStateChanged akan memuat data & merender dashboard.
    } catch (e) {
      const map = {
        "auth/invalid-credential": "Email atau password salah.",
        "auth/wrong-password": "Email atau password salah.",
        "auth/user-not-found": "Akun tidak ditemukan.",
        "auth/invalid-email": "Format email tidak valid.",
        "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi nanti.",
      };
      if (errEl) errEl.innerHTML = `<div class="error-msg">${map[e.code] || "Gagal masuk: " + e.message}</div>`;
    }
  };

  window.doLogout = async function () {
    try { await auth.signOut(); } catch {}
    state.currentUser = null;
    state.page = "dashboard"; state.subPage = null;
  };

  // ── Override TAMBAH ANGGOTA (buat akun Auth tanpa mengganggu sesi Manager) ─
  window.saveStaff = async function () {
    const name = document.getElementById("as-name").value.trim();
    const email = document.getElementById("as-email").value.trim().toLowerCase();
    const pos = document.getElementById("as-pos").value.trim();
    const role = document.getElementById("as-role").value;
    const pw = document.getElementById("as-pw").value;
    const errEl = document.getElementById("as-error");
    const fail = (m) => { if (errEl) errEl.innerHTML = `<div class="error-msg">${m}</div>`; };
    if (!name || !email) return fail("Nama dan email wajib diisi.");
    if ((pw || "").length < 6) return fail("Password minimal 6 karakter.");
    if ((MIRROR.dmo_users || []).some((u) => (u.email || "").toLowerCase() === email)) return fail("Email sudah terdaftar.");

    const btn = document.querySelector('#as-error ~ .modal-footer .btn-primary, .modal-footer .btn-primary');
    if (btn) { btn.disabled = true; btn.textContent = "Membuat akun…"; }
    // App sekunder agar createUser tidak menggusur sesi Manager yang sedang login.
    const secApp = firebase.initializeApp(window.FIREBASE_CONFIG, "secondary-" + Date.now());
    try {
      const cred = await secApp.auth().createUserWithEmailAndPassword(email, pw);
      const uid = cred.user.uid;
      await secApp.auth().signOut();
      const users = (LS.get("dmo_users") || []);
      users.push({ id: uid, uid, name, email, position: pos, role });
      LS.set("dmo_users", users);
      closeModal();
      showToast("Anggota ditambahkan!", name);
      render();
    } catch (e) {
      const map = {
        "auth/email-already-in-use": "Email sudah dipakai akun lain.",
        "auth/weak-password": "Password terlalu lemah (min. 6 karakter).",
        "auth/invalid-email": "Format email tidak valid.",
      };
      fail(map[e.code] || "Gagal membuat akun: " + e.message);
      if (btn) { btn.disabled = false; btn.textContent = "Tambah Anggota"; }
    } finally {
      try { await secApp.delete(); } catch {}
    }
  };

  // ── Override GANTI PASSWORD (Firebase Auth updatePassword + reauth) ────────
  window.changePassword = async function () {
    const u = state.currentUser;
    const cur = document.getElementById("prof-curpw").value || "";
    const npw = document.getElementById("prof-newpw").value || "";
    const conf = document.getElementById("prof-confpw").value || "";
    if (npw.length < 6) return profMsg("Password baru minimal 6 karakter.", false);
    if (npw !== conf) return profMsg("Konfirmasi password tidak cocok.", false);
    try {
      const cred = firebase.auth.EmailAuthProvider.credential(u.email, cur);
      await auth.currentUser.reauthenticateWithCredential(cred);
      await auth.currentUser.updatePassword(npw);
      showToast("Password berhasil diubah!");
      ["prof-curpw", "prof-newpw", "prof-confpw"].forEach((id) => { const el = document.getElementById(id); if (el) el.value = ""; });
    } catch (e) {
      if (e.code === "auth/wrong-password" || e.code === "auth/invalid-credential")
        return profMsg("Password saat ini salah.", false);
      profMsg("Gagal mengubah password: " + e.message, false);
    }
  };

  // ── Override SIMPAN PROFIL (sinkron ke Firestore + email Auth) ─────────────
  const _saveProfileInfo = window.saveProfileInfo;
  window.saveProfileInfo = async function () {
    const u = state.currentUser;
    const name = (document.getElementById("prof-name").value || "").trim();
    const email = (document.getElementById("prof-email").value || "").trim().toLowerCase();
    const position = (document.getElementById("prof-position").value || "").trim();
    if (!name) return profMsg("Nama tidak boleh kosong.", false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return profMsg("Format email tidak valid.", false);
    if ((MIRROR.dmo_users || []).some((x) => x.id !== u.id && (x.email || "").toLowerCase() === email))
      return profMsg("Email itu sudah dipakai akun lain.", false);
    try {
      if (email !== (u.email || "").toLowerCase() && auth.currentUser) {
        await auth.currentUser.updateEmail(email); // mungkin butuh login ulang
      }
      const users = LS.get("dmo_users") || [];
      const idx = users.findIndex((x) => x.id === u.id);
      const updated = { ...u, name, email, position };
      if (idx >= 0) users[idx] = updated; else users.push(updated);
      LS.set("dmo_users", users);
      state.currentUser = updated;
      showToast("Profil berhasil diperbarui!", name);
      render();
    } catch (e) {
      if (e.code === "auth/requires-recent-login")
        return profMsg("Demi keamanan, silakan logout lalu login lagi sebelum mengubah email.", false);
      profMsg("Gagal menyimpan: " + e.message, false);
    }
  };

  // ── Halaman LOGIN baru (Firebase-aware, + setup Manager pertama) ───────────
  window.renderLogin = function () {
    const noUsers = (MIRROR.dmo_users || []).length === 0;
    const setupBlock = noUsers ? `
      <div class="demo-accounts" style="border:1px dashed var(--border2);background:var(--bg3)">
        <div class="demo-title">🚀 Setup pertama — buat akun Manager</div>
        <div class="form-group"><label>Nama Manager</label><input id="su-name" placeholder="Nama lengkap"/></div>
        <div class="form-group"><label>Email</label><input type="email" id="su-email" placeholder="manager@dmo.com"/></div>
        <div class="form-group"><label>Password (min. 6)</label><input type="password" id="su-pw" placeholder="••••••••"/></div>
        <div id="su-error"></div>
        <button class="btn btn-primary" style="width:100%;justify-content:center" onclick="firstRunSetup()">Buat Akun Manager →</button>
      </div>` : "";
    return `<div class="login-page">
      <div class="login-card">
        <div class="login-logo">
          <div class="logo-icon" style="width:90px;height:90px;margin:0 auto 14px;border-radius:14px;background:#fff;border:1px solid var(--border2);padding:6px;"><img src="Logo Indibiz.png" alt="Indibiz Logo" onerror="this.style.display='none'" style="width:100%;height:100%;object-fit:contain;"/></div>
          <h1>DMO LogBook</h1>
          <p>KPI Monitoring — Digital Marketing Operation</p>
        </div>
        ${setupBlock}
        <div id="login-error"></div>
        <div class="form-group"><label>Email</label><input type="email" id="login-email" placeholder="email@dmo.com" onkeydown="if(event.key==='Enter')doLogin()" /></div>
        <div class="form-group"><label>Password</label><input type="password" id="login-pw" placeholder="••••••••" onkeydown="if(event.key==='Enter')doLogin()" /></div>
        <button class="btn btn-primary" style="width:100%;justify-content:center" onclick="doLogin()">Masuk →</button>
      </div>
    </div>`;
  };

  // ── Setup Manager pertama kali ────────────────────────────────────────────
  window.firstRunSetup = async function () {
    const name = (document.getElementById("su-name").value || "").trim();
    const email = (document.getElementById("su-email").value || "").trim().toLowerCase();
    const pw = document.getElementById("su-pw").value || "";
    const errEl = document.getElementById("su-error");
    const fail = (m) => { if (errEl) errEl.innerHTML = `<div class="error-msg">${m}</div>`; };
    if (!name || !email) return fail("Nama dan email wajib diisi.");
    if (pw.length < 6) return fail("Password minimal 6 karakter.");
    try {
      // Pastikan benar-benar belum ada user (hindari pembuatan Manager liar).
      const usersSnap = await db.collection("appdata").doc("users").get();
      const existing = usersSnap.exists && Array.isArray(usersSnap.data().items) ? usersSnap.data().items : [];
      if (existing.length > 0) return fail("Sudah ada akun terdaftar. Silakan login.");

      const cred = await auth.createUserWithEmailAndPassword(email, pw);
      const uid = cred.user.uid;
      const manager = { id: uid, uid, name, email, role: "manager", position: "Manager" };
      await db.collection("appdata").doc("users").set({ items: [manager] });
      await db.collection("appdata").doc("access").set({ sosmed: [], finance: [], kpi: {} });
      MIRROR.dmo_users = [manager];
      MIRROR.dmo_access = { sosmed: [], finance: [], kpi: {} };
      // onAuthStateChanged akan menyelesaikan boot & masuk dashboard.
    } catch (e) {
      const map = {
        "auth/email-already-in-use": "Email sudah dipakai. Coba login.",
        "auth/weak-password": "Password terlalu lemah (min. 6).",
        "auth/invalid-email": "Format email tidak valid.",
      };
      fail(map[e.code] || "Gagal setup: " + e.message);
    }
  };

  // ── Hapus akun (Manager) — hapus profil + akses. ──────────────────────────
  // Catatan: penghapusan akun Firebase Auth butuh Admin SDK (server). Dari sisi
  // klien kita hapus PROFIL-nya; tanpa profil, user tsb otomatis ditolak login.
  window.deleteUserProfile = function (userId) {
    if (!state.currentUser || state.currentUser.role !== "manager") {
      showToast("Hanya Manager yang bisa menghapus akun."); return;
    }
    if (userId === state.currentUser.id) {
      showToast("Tidak bisa menghapus akun sendiri."); return;
    }
    const users = LS.get("dmo_users") || [];
    const target = users.find((u) => u.id === userId);
    if (!target) return;
    if (!confirm(`Hapus akun "${target.name}" (${target.email})?\nAkun akan kehilangan akses ke aplikasi.`)) return;

    // Hapus dari daftar user.
    LS.set("dmo_users", users.filter((u) => u.id !== userId));
    // Cabut dari daftar akses.
    const acc = getAccess();
    acc.sosmed = (acc.sosmed || []).filter((id) => id !== userId);
    acc.finance = (acc.finance || []).filter((id) => id !== userId);
    if (acc.kpi) delete acc.kpi[userId];
    LS.set("dmo_access", acc);

    showToast("Akun dihapus", target.name);
    render();
  };

  // ── BOOT: gating berdasarkan status Auth ──────────────────────────────────
  function splash(msg) {
    const root = document.getElementById("root");
    if (root) root.innerHTML =
      '<div style="height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:Sora,sans-serif;color:var(--text2,#475569)">' +
      '<div style="width:42px;height:42px;border:4px solid #e5e7eb;border-top-color:#0ea5e9;border-radius:50%;animation:dmospin 0.8s linear infinite"></div>' +
      `<div>${msg || "Memuat…"}</div></div>` +
      '<style>@keyframes dmospin{to{transform:rotate(360deg)}}</style>';
  }

  let booted = false;
  // ── Sinkronisasi data Sosmed (iframe same-origin) lewat localStorage bersama ──
  // Induk yang sudah login menulis/membaca Firestore (koleksi "sosmed", 1 doc/key)
  // dan menukar data dengan iframe via localStorage + storage event + postMessage.
  let sosmedSyncStarted = false;
  function setupSosmedSync() {
    if (sosmedSyncStarted) return;
    sosmedSyncStarted = true;
    const COL = "sosmed";
    const EXCLUDE = new Set(["nexus-theme"]);
    const isSosmedKey = (k) => !!k && !EXCLUDE.has(k) && (
      k.indexOf("ba_") === 0 || k.indexOf("dmo_manual") === 0 || k.indexOf("dmo_sosmed") === 0 ||
      k === "dmo_targets" || k === "dmo_kpi_overrides"
    );
    const lastSent = {}, timers = {};
    let loaded = false;

    function notifyFrame() {
      function send() { const f = document.getElementById("sosmed-frame"); if (f && f.contentWindow) { try { f.contentWindow.postMessage({ type: "sosmed-refresh" }, "*"); } catch {} } }
      send(); setTimeout(send, 500); setTimeout(send, 1500); // retry: frame mungkin belum siap
    }
    function pushKey(k) {
      clearTimeout(timers[k]);
      timers[k] = setTimeout(() => {
        let v = null; try { v = localStorage.getItem(k); } catch {}
        if (lastSent[k] === v) return;
        lastSent[k] = v;
        if (v === null) db.collection(COL).doc(k).delete().catch((e) => console.error("[sosmed] del", e));
        else db.collection(COL).doc(k).set({ value: v }).catch((e) => console.error("[sosmed] set", e));
      }, 400);
    }

    // Tangkap perubahan localStorage dari IFRAME via storage event + postMessage.
    window.addEventListener("storage", (e) => { if (loaded && isSosmedKey(e.key)) pushKey(e.key); });
    window.addEventListener("message", (e) => {
      if (e && e.data && e.data.type === "sosmed-ls-change" && loaded && isSosmedKey(e.data.key)) pushKey(e.data.key);
    });

    // Muat Firestore → localStorage (dibaca iframe), unggah key lokal baru, lalu listen.
    db.collection(COL).get().then((snap) => {
      snap.forEach((doc) => {
        const d = doc.data();
        if (d && typeof d.value === "string") { try { localStorage.setItem(doc.id, d.value); } catch {} lastSent[doc.id] = d.value; }
      });
    }).catch((e) => console.error("[sosmed] load", e)).then(() => {
      try {
        Object.keys(localStorage).forEach((k) => {
          if (!isSosmedKey(k)) return;
          const v = localStorage.getItem(k);
          if (lastSent[k] !== v) pushKey(k);
        });
      } catch {}
      notifyFrame();
      db.collection(COL).onSnapshot((snap) => {
        let changed = false;
        snap.docChanges().forEach((ch) => {
          const k = ch.doc.id; if (EXCLUDE.has(k)) return;
          if (ch.type === "removed") {
            if (lastSent[k] != null) { try { localStorage.removeItem(k); } catch {} lastSent[k] = null; changed = true; }
          } else {
            const v = ch.doc.data().value;
            if (typeof v === "string" && lastSent[k] !== v) { try { localStorage.setItem(k, v); } catch {} lastSent[k] = v; changed = true; }
          }
        });
        if (changed) notifyFrame();
      }, (e) => console.error("[sosmed] snap", e));
      loaded = true; // mulai izinkan push dari perubahan iframe
    });
  }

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

  window.startApp = function () {
    splash("Menghubungkan ke Firebase…");
    auth.onAuthStateChanged(async (fbUser) => {
      try {
        if (!fbUser) {
          // Logout / belum login → muat daftar user (untuk deteksi setup) lalu tampilkan login.
          try {
            const snap = await db.collection("appdata").doc("users").get();
            applyDoc("users", snap.exists ? snap.data() : null);
          } catch {}
          state.currentUser = null;
          render();
          return;
        }
        splash("Memuat data…");
        await loadAllOnce();
        attachListeners();
        const profile = findProfile(fbUser);
        if (!profile) {
          // Akun Auth ada tapi tidak punya profil (mis. sudah dihapus Manager,
          // atau dibuat di luar aplikasi) → tolak akses & logout.
          await auth.signOut();
          state.currentUser = null;
          render();
          const errEl = document.getElementById("login-error");
          if (errEl) errEl.innerHTML = '<div class="error-msg">Akun ini tidak terdaftar atau telah dihapus. Hubungi Manager.</div>';
          return;
        }
        state.currentUser = profile;
        if (!state.page) state.page = "dashboard";
        booted = true;
        render();
        setupSosmedSync();
      } catch (e) {
        console.error(e);
        const root = document.getElementById("root");
        if (root) root.innerHTML = `<div style="max-width:520px;margin:80px auto;font-family:Sora,sans-serif;color:#b91c1c">Gagal memuat: ${e.message}. Cek Firestore Rules & koneksi.</div>`;
      }
    });
  };
})();
