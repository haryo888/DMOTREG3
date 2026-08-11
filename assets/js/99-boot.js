// ============================================================================
// BOOT — Inisialisasi Aplikasi (Firebase)
// Boot ditangani oleh adapter (90-firebase.js): tunggu status Auth, muat data
// Firestore, baru render. Tidak ada lagi seeding localStorage.
// ============================================================================
if (typeof window.startApp === "function") {
  window.startApp();
} else {
  // Fallback (mis. config Firebase belum diisi → adapter sudah menampilkan pesan).
  console.warn("startApp tidak tersedia — periksa assets/firebase-config.js");
}
