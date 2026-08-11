// ============================================================================
// FITUR: Sosmed DMO (embed, self-contained, sinkron Firestore non-blocking)
// ----------------------------------------------------------------------------
// Seluruh modul Sosmed (HTML + CSS + script + sinkronisasi Firestore) ada di
// file ini sebagai dokumen `SOSMED_DOC`, dipasang ke iframe via srcdoc oleh
// renderSosmedDMO(). Modul SELALU init normal dgn localStorage (input pasti
// masuk), Firestore hanya dilapis non-blocking. Logo: "Logo Indibiz.png".
// ============================================================================

function renderSosmedDMO() {
  return `
    <style>
      .page:has(.sosmed-embed-wrap){ padding:0 !important; max-width:none !important; }
      .sosmed-embed-wrap{ width:100%; height:100vh; line-height:0; }
      .sosmed-embed{ width:100%; height:100%; border:0; display:block; background:#ffffff; }
    </style>
    <div class="sosmed-embed-wrap">
      <iframe class="sosmed-embed" id="sosmed-frame"
              title="Sosmed DMO — Manajemen Engagement & Kegiatan"
              onload="if(window.SOSMED_DOC && !this.dataset.filled){this.dataset.filled='1';this.srcdoc=window.SOSMED_DOC;}"></iframe>
    </div>`;
}

// === DOKUMEN SOSMED DMO (self-contained, multi-baris) ===
window.SOSMED_DOC = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DMO TREG3 | Digital Marketing Operations</title>
<style>
/* ========================================
   NEXUS - Digital Marketing Dashboard
   CSS Stylesheet
======================================== */

/* ---- Variables ---- */
:root {
  --bg: #f3f5f9;
  --bg-card: #ffffff;
  --bg-subtle: #f7f9fc;
  --sidebar-bg: #0e2444;
  --sidebar-text: #a7b8d4;
  --sidebar-active-bg: rgba(47,111,229,0.18);
  --sidebar-active: #4d97f0;
  --header-bg: #ffffff;
  --text: #15233c;
  --text-secondary: #5d6b85;
  --border: #e5e9f1;
  --shadow: 0 1px 2px rgba(20,40,80,0.04), 0 2px 8px rgba(20,40,80,0.05);
  --shadow-lg: 0 10px 30px rgba(20,40,80,0.12);
  --sidebar-w: 252px;
  --header-h: 64px;
  --radius: 10px;
  --radius-sm: 6px;
  --accent: #1f6fe5;
  --brand: #1f6fe5;
  --brand-dark: #143c78;
  --brand-grad: linear-gradient(135deg, #2b80f0, #1850ad);
  --accent-soft: #eaf2fe;
  --font-display: 'Plus Jakarta Sans', sans-serif;
  --font-body: 'DM Sans', sans-serif;
  --transition: all 0.2s cubic-bezier(0.4,0,0.2,1);
}

[data-theme="dark"] {
  --bg: #0a1018;
  --bg-card: #141d2e;
  --bg-subtle: #0f1828;
  --sidebar-bg: #080d16;
  --sidebar-text: #8090a8;
  --sidebar-active-bg: rgba(47,111,229,0.22);
  --sidebar-active: #5aa0f5;
  --header-bg: #0d1422;
  --text: #e9eef6;
  --text-secondary: #8595af;
  --border: rgba(255,255,255,0.08);
  --shadow: 0 1px 2px rgba(0,0,0,0.3), 0 2px 10px rgba(0,0,0,0.35);
  --shadow-lg: 0 12px 32px rgba(0,0,0,0.5);
  --accent: #3b86ee;
  --brand: #3b86ee;
  --accent-soft: rgba(47,111,229,0.14);
}

/* ---- Reset & Base ---- */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { font-size: 14px; scroll-behavior: smooth; }
body {
  font-family: var(--font-body);
  background: var(--bg);
  color: var(--text);
  overflow-x: hidden;
  transition: background 0.3s, color 0.3s;
}

/* ---- Loader ---- */
#loader {
  position: fixed; inset: 0; z-index: 9999;
  background: var(--bg);
  display: flex; align-items: center; justify-content: center;
  transition: opacity 0.5s, visibility 0.5s;
}
#loader.hide { opacity: 0; visibility: hidden; pointer-events: none; }
.loader-inner { text-align: center; }
.loader-img {
  height: 56px; width: auto; max-width: 220px;
  object-fit: contain; display: block; margin: 0 auto 22px;
}
.loader-logo {
  font-family: var(--font-display);
  font-size: 1.7rem; font-weight: 800;
  color: var(--text); letter-spacing: 0.5px;
  margin-bottom: 22px;
}
.loader-logo span { color: var(--brand); }
.loader-bar {
  width: 200px; height: 4px; background: var(--border);
  border-radius: 4px; overflow: hidden; margin: 0 auto 16px;
}
.loader-fill {
  height: 100%; width: 0;
  background: var(--brand);
  border-radius: 4px;
  animation: loadAnim 1.8s ease forwards;
}
@keyframes loadAnim { to { width: 100%; } }
.loader-text { color: var(--text-secondary); font-size: 0.85rem; letter-spacing: 1px; }

/* ---- Sidebar ---- */
.sidebar {
  position: fixed; left: 0; top: 0; bottom: 0;
  width: var(--sidebar-w);
  background: var(--sidebar-bg);
  display: flex; flex-direction: column;
  z-index: 100;
  transition: width 0.3s cubic-bezier(0.4,0,0.2,1);
  overflow-y: auto; overflow-x: hidden;
  border-right: 1px solid rgba(255,255,255,0.04);
}
.sidebar::-webkit-scrollbar { width: 6px; }
.sidebar::-webkit-scrollbar-track { background: transparent; }
.sidebar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 3px; }
.sidebar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }
.sidebar.collapsed { width: 68px; }
.sidebar.collapsed .brand-name,
.sidebar.collapsed .sidebar-section-label,
.sidebar.collapsed .nav-item span,
.sidebar.collapsed .nav-arrow,
.sidebar.collapsed .nav-children,
.sidebar.collapsed .user-info-sm { display: none; }
.sidebar.collapsed .nav-item { justify-content: center; padding: 10px; }
.sidebar.collapsed .sidebar-footer { padding: 12px 8px; }

.sidebar-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 16px 14px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  flex-shrink: 0;
}
.brand { display: flex; align-items: center; gap: 11px; min-width: 0; }
.brand-logo-wrap {
  flex-shrink: 0;
  display: inline-flex; align-items: center; justify-content: center;
  background: #fff;
  border-radius: 9px;
  padding: 5px 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.18);
}
.brand-logo {
  height: 30px; width: auto; max-width: 132px;
  object-fit: contain; display: block;
}
.brand-logo-fallback {
  display: none; /* shown only if the logo image fails to load */
  width: 30px; height: 30px; border-radius: 7px;
  background: var(--brand-grad);
  align-items: center; justify-content: center;
  color: #fff; font-size: 0.9rem;
}
.brand-name {
  font-family: var(--font-display);
  font-size: 1.18rem; font-weight: 700;
  color: #fff; letter-spacing: 0.3px;
  white-space: nowrap; overflow: hidden;
}
.brand-name em { font-style: normal; color: var(--sidebar-active); }
.sidebar.collapsed .brand-logo { max-width: 30px; height: 24px; }
.sidebar.collapsed .brand-logo-wrap { padding: 3px 4px; }
.sidebar-toggle {
  background: none; border: none; color: #7b8ead;
  cursor: pointer; font-size: 1rem; padding: 4px;
  border-radius: 6px;
  transition: color 0.2s;
}
.sidebar-toggle:hover { color: #fff; }

.sidebar-section-label {
  padding: 16px 16px 6px;
  font-size: 0.68rem; letter-spacing: 1.5px;
  color: #6480a8; font-weight: 700;
  text-transform: uppercase;
}

.sidebar-nav { padding: 2px 10px; }
.nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 9px 12px; border-radius: 10px;
  color: var(--sidebar-text); font-size: 0.88rem;
  text-decoration: none; cursor: pointer;
  transition: var(--transition);
  white-space: nowrap;
  position: relative;
}
.nav-item i:first-child { width: 18px; font-size: 0.9rem; flex-shrink: 0; }
.nav-item:hover { color: #e2e8f0; background: rgba(255,255,255,0.05); }
.nav-item.active {
  color: #fff;
  background: var(--sidebar-active-bg);
  box-shadow: inset 3px 0 0 var(--sidebar-active);
}
.nav-item.active i:first-child { color: var(--sidebar-active); }

.nav-arrow { margin-left: auto; font-size: 0.65rem; transition: transform 0.25s; }
.nav-group.open .nav-arrow { transform: rotate(180deg); }
.nav-children {
  display: none; padding: 4px 0 4px 28px;
  flex-direction: column; gap: 2px;
}
.nav-group.open .nav-children { display: flex; }
.nav-child {
  display: flex; align-items: center; gap: 8px;
  padding: 7px 10px; border-radius: 8px;
  color: #475569; font-size: 0.82rem;
  text-decoration: none; cursor: pointer;
  transition: var(--transition);
}
.nav-child i { font-size: 0.78rem; width: 14px; }
.nav-child:hover, .nav-child.active { color: #e2e8f0; background: rgba(255,255,255,0.05); }
.nav-child.separator {
  padding: 12px 10px 8px; color: #334155; font-size: 0.7rem;
  text-transform: uppercase; letter-spacing: 1px; font-weight: 700;
  cursor: default; pointer-events: none;
}
.nav-child.separator:hover { background: none; }

.sidebar-footer {
  margin-top: auto; padding: 14px 12px;
  border-top: 1px solid rgba(255,255,255,0.06);
  flex-shrink: 0;
}
.sidebar-user { display: flex; align-items: center; gap: 10px; }
.user-avatar-sm {
  width: 34px; height: 34px; border-radius: 10px;
  background: var(--brand-grad);
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 0.7rem; font-weight: 700; flex-shrink: 0;
}
.user-name-sm { color: #e2e8f0; font-size: 0.82rem; font-weight: 600; }
.user-role-sm { color: #475569; font-size: 0.72rem; }

/* ---- Main Wrapper ---- */
.main-wrapper {
  margin-left: var(--sidebar-w);
  min-height: 100vh;
  transition: margin-left 0.3s cubic-bezier(0.4,0,0.2,1);
  display: flex; flex-direction: column;
}
.main-wrapper.collapsed { margin-left: 68px; }

/* ---- Header ---- */
.header {
  position: sticky; top: 0; z-index: 50;
  height: var(--header-h);
  background: var(--header-bg);
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 24px;
  gap: 16px;
}
.header-left { display: flex; align-items: center; gap: 14px; }
.mobile-toggle { display: none; background: none; border: none; color: var(--text); cursor: pointer; font-size: 1.1rem; }
.page-breadcrumb {
  font-family: var(--font-display);
  font-size: 1rem; font-weight: 700; color: var(--text);
}

.header-right { display: flex; align-items: center; gap: 12px; }
.search-box {
  display: flex; align-items: center; gap: 8px;
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: 10px; padding: 7px 14px;
}
.search-box i { color: var(--text-secondary); font-size: 0.8rem; }
.search-box input { border: none; background: none; color: var(--text); font-size: 0.85rem; width: 160px; outline: none; font-family: var(--font-body); }
.search-box input::placeholder { color: var(--text-secondary); }

.header-clock {
  font-family: var(--font-display); font-size: 0.9rem;
  color: var(--text-secondary); letter-spacing: 1px;
}
.dark-mode-btn, .notif-btn {
  width: 36px; height: 36px; border-radius: 10px;
  background: var(--bg-card); border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; color: var(--text-secondary);
  transition: var(--transition); position: relative;
}
.dark-mode-btn:hover, .notif-btn:hover { color: var(--text); background: var(--border); }
.notif-badge {
  position: absolute; top: -4px; right: -4px;
  background: #ef4444; color: #fff;
  font-size: 0.6rem; padding: 1px 4px;
  border-radius: 6px; font-weight: 700;
}

.user-profile {
  display: flex; align-items: center; gap: 10px;
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: 12px; padding: 6px 12px 6px 6px;
  cursor: pointer;
}
.user-avatar {
  width: 32px; height: 32px; border-radius: 8px;
  background: var(--brand-grad);
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 0.7rem; font-weight: 700;
}
.user-name { font-size: 0.8rem; font-weight: 600; color: var(--text); }
.user-role { font-size: 0.7rem; color: var(--text-secondary); }

/* ---- Page Container ---- */
.page-container { flex: 1; padding: 24px; max-width: 1600px; }
.page { display: none; animation: fadeIn 0.35s ease; }
.page.active { display: block; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

.page-header {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 24px; flex-wrap: wrap; gap: 12px;
}
.page-header h1 {
  font-family: var(--font-display); font-size: 1.5rem; font-weight: 800;
  color: var(--text);
}
.header-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

/* ---- Filter Select ---- */
.filter-select {
  padding: 7px 12px; border-radius: 10px;
  border: 1px solid var(--border); background: var(--bg-card);
  color: var(--text); font-size: 0.82rem; cursor: pointer;
  font-family: var(--font-body); outline: none;
  transition: var(--transition);
}
.filter-select:hover { border-color: var(--accent); }

/* ---- Cards Grid ---- */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px; margin-bottom: 24px;
}
.cards-grid.four-col { grid-template-columns: repeat(4, 1fr); }

/* ---- Stat Card ---- */
.stat-card {
  background: var(--bg-card);
  border-radius: var(--radius);
  padding: 20px;
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  display: flex; flex-direction: column; gap: 12px;
  position: relative; overflow: hidden;
  transition: var(--transition); cursor: default;
}
.stat-card::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 3px;
  background: var(--accent);
  opacity: 0; transition: opacity 0.25s;
}
.stat-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-lg); }
.stat-card:hover::before { opacity: 1; }

.stat-card-icon {
  width: 40px; height: 40px; border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 15%, transparent);
  display: flex; align-items: center; justify-content: center;
  color: var(--accent); font-size: 1rem;
}
.stat-label { font-size: 0.78rem; color: var(--text-secondary); font-weight: 500; margin-bottom: 4px; }
.stat-value {
  font-family: var(--font-display); font-size: 1.6rem; font-weight: 800;
  color: var(--text); line-height: 1;
}
.stat-value.small { font-size: 1.3rem; }
.stat-change { font-size: 0.75rem; display: flex; align-items: center; gap: 4px; }
.stat-change.up { color: #10b981; }
.stat-change.down { color: #ef4444; }
.stat-sparkline { height: 40px; margin-top: auto; }

/* ---- Chart Cards ---- */
.charts-row {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 16px; margin-bottom: 24px;
}
.charts-row.three-col { grid-template-columns: repeat(3, 1fr); }

.chart-card {
  background: var(--bg-card); border-radius: var(--radius);
  border: 1px solid var(--border); box-shadow: var(--shadow);
  padding: 20px; overflow: hidden;
  transition: var(--transition);
}
.chart-card:hover { box-shadow: var(--shadow-lg); }
.chart-card-header {
  display: flex; align-items: flex-start; justify-content: space-between;
  margin-bottom: 16px;
}
.chart-card-header h3 {
  font-family: var(--font-display); font-size: 1rem; font-weight: 700;
  color: var(--text);
}
.chart-card-header p { font-size: 0.78rem; color: var(--text-secondary); margin-top: 2px; }
.chart-wrap { position: relative; height: 220px; overflow-y: auto; overflow-x: hidden; }
.chart-wrap::-webkit-scrollbar { width: 6px; }
.chart-wrap::-webkit-scrollbar-track { background: transparent; }
.chart-wrap::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.2); border-radius: 3px; }
.chart-wrap::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.3); }
[data-theme="dark"] .chart-wrap::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); }
[data-theme="dark"] .chart-wrap::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }
.chart-legend {
  display: flex; align-items: center; gap: 10px;
  font-size: 0.75rem; color: var(--text-secondary); flex-wrap: wrap;
}
.legend-dot {
  width: 8px; height: 8px; border-radius: 50%;
  display: inline-block; margin-right: 2px;
}

/* ---- Funnel ---- */
.funnel-card { grid-column: 1; }
.funnel-visual { display: flex; flex-direction: column; gap: 8px; padding-top: 8px; }
.funnel-step { width: 100%; }
.funnel-bar {
  width: var(--w); margin: 0 auto;
  background: color-mix(in srgb, var(--color) 20%, transparent);
  border: 1px solid color-mix(in srgb, var(--color) 40%, transparent);
  border-radius: 6px; padding: 7px 14px;
  display: flex; justify-content: space-between; align-items: center;
  transition: all 0.4s ease;
}
.funnel-bar:hover { background: color-mix(in srgb, var(--color) 35%, transparent); }
.funnel-label { font-size: 0.8rem; color: var(--text); font-weight: 600; }
.funnel-val { font-size: 0.8rem; color: var(--color); font-weight: 700; font-family: var(--font-display); }

/* ---- Table ---- */
.table-card {
  background: var(--bg-card); border-radius: var(--radius);
  border: 1px solid var(--border); box-shadow: var(--shadow);
  overflow: hidden; margin-bottom: 24px;
}
.table-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid var(--border);
}
.table-header h3 {
  font-family: var(--font-display); font-size: 1rem; font-weight: 700;
  color: var(--text);
}
.table-wrap { overflow-x: auto; }
.data-table { width: 100%; border-collapse: collapse; }
.data-table th {
  padding: 12px 16px; text-align: left;
  font-size: 0.75rem; font-weight: 700; letter-spacing: 0.5px;
  color: var(--text-secondary); text-transform: uppercase;
  background: var(--bg); border-bottom: 1px solid var(--border);
  white-space: nowrap;
}
.data-table td {
  padding: 13px 16px; font-size: 0.84rem; color: var(--text);
  border-bottom: 1px solid var(--border); white-space: nowrap;
}
.data-table tbody tr:hover { background: var(--bg); }
.data-table tbody tr:last-child td { border-bottom: none; }

.platform-tag {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 4px 10px; border-radius: 6px;
  font-size: 0.78rem; font-weight: 600;
}
.platform-tag.ig { background: #e1306c18; color: #e1306c; }
.platform-tag.fb { background: #1877f218; color: #1877f2; }
.platform-tag.tt { background: #01010118; color: var(--text); }
.platform-tag.yt { background: #ff000018; color: #ff0000; }

.badge {
  padding: 3px 8px; border-radius: 6px;
  font-size: 0.72rem; font-weight: 700;
}
.badge.up { background: #10b98118; color: #10b981; }
.badge.down { background: #ef444418; color: #ef4444; }

.report-metric-icon {
  margin-right: 8px; color: var(--accent2, #6366f1); opacity: 0.85; width: 14px; text-align: center;
}

.status-dot {
  width: 8px; height: 8px; border-radius: 50%; display: inline-block;
}
.status-dot.green { background: #10b981; }
.status-dot.yellow { background: #f59e0b; }
.status-dot.red { background: #ef4444; }

/* ---- Buttons ---- */
.btn-export {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 7px 14px; border-radius: 8px;
  border: 1px solid var(--border); background: var(--bg);
  color: var(--text-secondary); font-size: 0.8rem;
  cursor: pointer; transition: var(--transition);
  font-family: var(--font-body);
}
.btn-export:hover { color: var(--text); border-color: var(--accent); }
.btn-export.pdf { border-color: #ef444440; color: #ef4444; background: #ef444408; }
.btn-export.pdf:hover { background: #ef444418; }
.btn-export.excel { border-color: #10b98140; color: #10b981; background: #10b98108; }
.btn-export.excel:hover { background: #10b98118; }

.btn-primary {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 10px 20px; border-radius: 10px;
  background: var(--brand-grad);
  color: #fff; border: none; font-size: 0.85rem; font-weight: 600;
  cursor: pointer; transition: var(--transition);
  font-family: var(--font-body);
}
.btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }
.btn-primary.sm { padding: 7px 14px; font-size: 0.8rem; }

.btn-outline {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 7px 14px; border-radius: 8px;
  border: 1px solid var(--border); background: transparent;
  color: var(--text-secondary); font-size: 0.8rem;
  cursor: pointer; transition: var(--transition);
  font-family: var(--font-body);
}
.btn-outline:hover { border-color: var(--accent); color: var(--accent); }

/* ---- Formula Row ---- */
.formula-row {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px; margin-bottom: 24px;
}
.formula-card {
  background: var(--bg-card); border-radius: var(--radius);
  border: 1px solid var(--border); box-shadow: var(--shadow);
  padding: 16px; display: flex; align-items: center; gap: 14px;
  transition: var(--transition);
}
.formula-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
.formula-icon {
  width: 42px; height: 42px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem; flex-shrink: 0;
}
.formula-label { font-size: 0.72rem; color: var(--text-secondary); margin-bottom: 2px; font-weight: 600; }
.formula-value {
  font-family: var(--font-display); font-size: 1rem; font-weight: 800;
  color: var(--text);
}
.formula-desc { font-size: 0.68rem; color: var(--text-secondary); margin-top: 2px; }

/* ---- Area Comparison ---- */
.area-hero {
  display: flex; align-items: stretch; gap: 0;
  margin-bottom: 24px; border-radius: var(--radius);
  overflow: hidden; box-shadow: var(--shadow-lg);
}
.area-hero-card {
  flex: 1; padding: 28px 32px;
  position: relative; overflow: hidden;
}
.area-hero-card.area1 { background: linear-gradient(135deg, #1a4894, #102f63); color: #fff; }
.area-hero-card.area2 { background: linear-gradient(135deg, #0f7d80, #0a5a5e); color: #fff; }
.area-hero-label {
  font-family: var(--font-display); font-size: 1.1rem; font-weight: 800;
  opacity: 0.9; margin-bottom: 20px;
}
.area-hero-stats { display: flex; gap: 28px; flex-wrap: wrap; }
.ah-stat span { display: block; font-size: 0.75rem; opacity: 0.7; margin-bottom: 4px; }
.ah-stat strong { font-family: var(--font-display); font-size: 1.6rem; font-weight: 800; }
.vs-badge {
  display: flex; align-items: center; justify-content: center;
  width: 52px; background: var(--bg-card); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
  font-family: var(--font-display); font-size: 1.1rem; font-weight: 800;
  color: var(--text-secondary); flex-shrink: 0;
}

/* ---- KPI ---- */
.kpi-sections { display: flex; flex-direction: column; gap: 24px; }
.kpi-section-title {
  font-family: var(--font-display); font-size: 1rem; font-weight: 700;
  color: var(--text); margin-bottom: 14px;
  display: flex; align-items: center; gap: 8px;
}
.kpi-section-title i { color: var(--accent); }
.kpi-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
}
.kpi-card {
  background: var(--bg-card); border-radius: var(--radius);
  border: 1px solid var(--border); box-shadow: var(--shadow);
  padding: 18px 20px;
  transition: var(--transition);
}
.kpi-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
.kpi-card-header {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 10px;
}
.kpi-card-header span:first-child {
  font-weight: 700; font-size: 0.9rem; color: var(--text);
}
.kpi-area { font-size: 0.72rem; color: var(--text-secondary); }
.kpi-values { display: flex; justify-content: space-between; margin-bottom: 10px; }
.kpi-target { font-size: 0.8rem; color: var(--text-secondary); }
.kpi-actual { font-size: 0.8rem; font-weight: 700; }
.kpi-actual.good { color: #10b981; }
.kpi-actual.warn { color: #f59e0b; }
.kpi-actual.bad { color: #ef4444; }

.progress-bar-wrap { display: flex; align-items: center; gap: 10px; }
.progress-bar-track {
  flex: 1; height: 7px; background: var(--bg);
  border-radius: 10px; overflow: hidden;
}
.progress-bar-fill {
  height: 100%; border-radius: 10px;
  transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
}
.progress-pct { font-size: 0.78rem; font-weight: 700; color: var(--text-secondary); min-width: 36px; text-align: right; }

/* ---- Editable KPI Monitoring ---- */
.kpi-edit-grid {
  display: grid; grid-template-columns: auto 1fr; gap: 8px 10px;
  align-items: center; margin-bottom: 12px;
}
.kpi-edit-grid label { font-size: 0.74rem; color: var(--text-secondary); font-weight: 600; }
.kpi-inp {
  width: 100%; padding: 6px 10px; font-size: 0.82rem; font-weight: 600;
  color: var(--text); background: var(--bg); border: 1px solid var(--border);
  border-radius: 8px; outline: none; transition: var(--transition); font-family: var(--font-body);
}
.kpi-inp:focus { border-color: var(--accent, #6366f1); box-shadow: 0 0 0 3px rgba(99,102,241,0.15); }
.kpi-actual-val {
  width: 100%; padding: 6px 10px; font-size: 0.82rem; font-weight: 700;
  color: var(--text); background: var(--bg-muted, rgba(99,102,241,0.06));
  border: 1px dashed var(--border); border-radius: 8px;
  font-family: var(--font-body); display: flex; align-items: center; min-height: 32px;
}
.kpi-edit-bar {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  flex-wrap: wrap; background: var(--bg-card); border: 1px solid var(--border);
  border-radius: 12px; padding: 12px 16px; margin-bottom: 18px;
}
.kpi-edit-hint { font-size: 0.82rem; color: var(--text-secondary); }
.kpi-edit-actions { display: flex; gap: 8px; }

/* ---- Reports ---- */
.report-tabs {
  display: flex; gap: 4px; background: var(--bg-card);
  border: 1px solid var(--border); border-radius: 12px;
  padding: 4px; margin-bottom: 20px; width: fit-content;
}
.report-tab {
  padding: 8px 20px; border-radius: 8px;
  border: none; background: none;
  color: var(--text-secondary); font-size: 0.85rem; font-weight: 500;
  cursor: pointer; transition: var(--transition);
  font-family: var(--font-body);
}
.report-tab.active {
  background: var(--brand-grad);
  color: #fff;
}
.report-header-bar {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 16px; flex-wrap: wrap; gap: 10px;
}
.report-header-bar h3 {
  font-family: var(--font-display); font-size: 1rem; font-weight: 700;
}
.export-btns { display: flex; gap: 8px; }

/* ---- Data Input ---- */
.input-tabs {
  display: flex; gap: 4px; background: var(--bg-card);
  border: 1px solid var(--border); border-radius: 12px;
  padding: 4px; margin-bottom: 20px; width: fit-content;
}
.input-tab {
  padding: 8px 20px; border-radius: 8px;
  border: none; background: none;
  color: var(--text-secondary); font-size: 0.85rem; font-weight: 500;
  cursor: pointer; transition: var(--transition);
  font-family: var(--font-body);
}
.input-tab.active {
  background: var(--brand-grad);
  color: #fff;
}
.input-form-card {
  background: var(--bg-card); border-radius: var(--radius);
  border: 1px solid var(--border); box-shadow: var(--shadow);
  padding: 24px;
}
.input-form-card.hidden { display: none; }
.input-form-card h3 {
  font-family: var(--font-display); font-size: 1rem; font-weight: 700;
  color: var(--text); margin-bottom: 20px;
  display: flex; align-items: center; gap: 8px;
}
.input-form-card h3 i { color: var(--accent); }

.form-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px; margin-bottom: 20px;
}
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-group label { font-size: 0.78rem; font-weight: 600; color: var(--text-secondary); }
.form-control {
  padding: 9px 12px; border-radius: 8px;
  border: 1px solid var(--border); background: var(--bg);
  color: var(--text); font-size: 0.85rem;
  font-family: var(--font-body); outline: none;
  transition: var(--transition);
}
.form-control:focus { border-color: var(--accent); }

.upload-zone {
  border: 2px dashed var(--border); border-radius: var(--radius);
  padding: 48px; text-align: center; cursor: pointer;
  transition: var(--transition); margin-bottom: 20px;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
}
.upload-zone:hover { border-color: var(--accent); background: #1f6fe508; }
.upload-zone i { font-size: 2.5rem; color: var(--accent); margin-bottom: 8px; }
.upload-zone p { color: var(--text); font-weight: 600; }
.upload-zone span { color: var(--text-secondary); font-size: 0.85rem; }
.upload-zone small { color: var(--text-secondary); font-size: 0.75rem; }
.upload-template { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.upload-template span { font-size: 0.82rem; color: var(--text-secondary); }

/* ---- Settings ---- */
.settings-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}
.settings-card {
  background: var(--bg-card); border-radius: var(--radius);
  border: 1px solid var(--border); box-shadow: var(--shadow);
  padding: 24px;
}
.settings-icon {
  width: 48px; height: 48px; border-radius: 12px;
  background: linear-gradient(135deg, #1f6fe515, #2b80f015);
  display: flex; align-items: center; justify-content: center;
  color: var(--accent); font-size: 1.3rem; margin-bottom: 14px;
}
.settings-card h3 {
  font-family: var(--font-display); font-size: 1rem; font-weight: 700;
  color: var(--text); margin-bottom: 6px;
}
.settings-card p { font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 16px; }
.settings-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; }
.settings-item {
  display: flex; align-items: center; justify-content: space-between;
  font-size: 0.84rem; color: var(--text);
  padding: 8px 0; border-bottom: 1px solid var(--border);
}
.settings-item span { display: flex; align-items: center; gap: 8px; }
.settings-item i { width: 16px; }
.badge-role { padding: 3px 8px; border-radius: 6px; font-size: 0.7rem; font-weight: 700; }
.badge-role.admin { background: #1f6fe518; color: #1f6fe5; }
.badge-role.editor { background: #10b98118; color: #10b981; }
.badge-role.viewer { background: #f59e0b18; color: #f59e0b; }

/* Toggle Switch */
.toggle-switch { position: relative; width: 40px; height: 22px; }
.toggle-switch input { opacity: 0; width: 0; height: 0; }
.toggle-slider {
  position: absolute; inset: 0; background: var(--border);
  border-radius: 22px; cursor: pointer; transition: 0.3s;
}
.toggle-slider::before {
  content: ''; position: absolute;
  width: 16px; height: 16px; left: 3px; top: 3px;
  background: white; border-radius: 50%; transition: 0.3s;
}
.toggle-switch input:checked + .toggle-slider { background: #10b981; }
.toggle-switch input:checked + .toggle-slider::before { transform: translateX(18px); }

/* ---- Brand Activation ---- */
.ba-welcome-card {
  display: flex; align-items: flex-start; gap: 24px;
  background: var(--bg-card); border-radius: var(--radius);
  border: 1px solid var(--border); box-shadow: var(--shadow);
  padding: 32px;
  margin-top: 8px;
  position: relative; overflow: hidden;
}
.ba-welcome-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
  background: var(--brand);
}
.ba-welcome-icon {
  width: 64px; height: 64px; border-radius: 16px; flex-shrink: 0;
  background: var(--brand-grad);
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 1.8rem;
  box-shadow: 0 8px 24px rgba(31,111,229,0.3);
}
.ba-welcome-content h2 {
  font-family: var(--font-display); font-size: 1.3rem; font-weight: 800;
  color: var(--text); margin-bottom: 8px;
}
.ba-welcome-content p {
  font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 20px; line-height: 1.6;
}
.ba-menu-pills { display: flex; flex-wrap: wrap; gap: 10px; }
.ba-pill {
  display: flex; align-items: center; gap: 7px;
  padding: 8px 16px; border-radius: 20px;
  background: var(--bg);
  border: 1px solid var(--border);
  font-size: 0.8rem; font-weight: 600; color: var(--text);
  cursor: pointer; transition: var(--transition);
}
.ba-pill i { color: var(--accent); font-size: 0.78rem; }
.ba-pill:hover {
  background: rgba(31,111,229,0.1); border-color: var(--accent);
  color: var(--accent); transform: translateY(-1px);
}

/* ---- Modal Styling ---- */
.modal { display: none; position: fixed; inset: 0; z-index: 1000; align-items: center; justify-content: center; padding: 20px; }
.modal.active { display: flex; }
.modal-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 999; backdrop-filter: blur(4px); }
.modal-overlay.active { display: block; }
.modal-content {
  background: var(--bg-card); border-radius: var(--radius);
  border: 1px solid var(--border);
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  max-width: 900px; width: 100%; max-height: 90vh;
  overflow-y: auto; animation: modalSlideIn 0.35s cubic-bezier(0.4,0,0.2,1);
}
@keyframes modalSlideIn {
  from { opacity: 0; transform: translateY(20px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.modal-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 24px;
  border-bottom: 1px solid var(--border);
  position: sticky; top: 0; background: var(--bg-card); z-index: 10;
}
.modal-header h2 {
  font-family: var(--font-display); font-size: 1.2rem; font-weight: 700;
  color: var(--text);
}
.modal-close {
  background: none; border: none; color: var(--text-secondary);
  font-size: 1.5rem; cursor: pointer; width: 36px; height: 36px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 8px; transition: var(--transition);
}
.modal-close:hover { background: var(--border); color: var(--text); }

/* ---- Form Styling ---- */
.modal-form { padding: 24px; }
.form-group-row {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 16px; margin-bottom: 16px;
}
.form-group-row.full { grid-template-columns: 1fr; }
.form-group { display: flex; flex-direction: column; }
.form-group label {
  font-size: 0.85rem; font-weight: 600; color: var(--text);
  margin-bottom: 8px;
}
.form-group input,
.form-group select {
  padding: 10px 14px; border-radius: 10px;
  border: 1px solid var(--border); background: var(--bg-card);
  color: var(--text); font-size: 0.9rem; font-family: var(--font-body);
  outline: none; transition: var(--transition);
}
.form-group input:focus,
.form-group select:focus {
  border-color: var(--accent); box-shadow: 0 0 0 3px rgba(31,111,229,0.1);
}
.form-group select { cursor: pointer; }
.form-actions {
  display: flex; gap: 12px; justify-content: flex-end;
  padding: 16px 0; border-top: 1px solid var(--border);
}

/* ---- Button Styles ---- */
.btn-primary, .btn-secondary, .btn-danger {
  padding: 10px 20px; border-radius: 10px; border: none;
  font-size: 0.9rem; font-weight: 600; cursor: pointer;
  transition: var(--transition); font-family: var(--font-body);
}
.btn-primary {
  background: var(--accent); color: #fff;
  display: flex; align-items: center; gap: 8px;
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(31,111,229,0.3); }
.btn-secondary {
  background: var(--border); color: var(--text);
}
.btn-secondary:hover { background: rgba(0,0,0,0.1); }
.btn-danger {
  background: #ef4444; color: #fff;
}
.btn-danger:hover { background: #dc2626; }
.btn-sm {
  padding: 6px 12px; font-size: 0.8rem;
}

.modal-close-btn { border: 1px solid var(--border); }

/* ---- BA Input Section ---- */
.ba-input-section { margin-bottom: 24px; }
.ba-analytics-grid {
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 16px; margin-bottom: 24px;
}
.ba-stat-card {
  background: var(--bg-card); border-radius: var(--radius);
  border: 1px solid var(--border); padding: 20px;
  text-align: center; box-shadow: var(--shadow);
  animation: fadeIn 0.5s ease;
}
.ba-stat-label {
  font-size: 0.8rem; color: var(--text-secondary);
  font-weight: 500; margin-bottom: 8px;
}
.ba-stat-value {
  font-family: var(--font-display); font-size: 2rem;
  font-weight: 800; color: var(--accent);
}

/* ---- Table Controls ---- */
.table-controls {
  display: flex; gap: 10px; flex-wrap: wrap;
}
.search-input {
  padding: 8px 12px; border-radius: 8px;
  border: 1px solid var(--border); background: var(--bg-card);
  color: var(--text); font-size: 0.85rem; outline: none;
  transition: var(--transition);
}
.search-input:focus {
  border-color: var(--accent); box-shadow: 0 0 0 3px rgba(31,111,229,0.1);
}

/* ---- Table Row Actions ---- */
.action-buttons {
  display: flex; gap: 6px;
}
.btn-edit, .btn-delete {
  padding: 6px 10px; border-radius: 6px; border: none;
  font-size: 0.75rem; cursor: pointer; transition: var(--transition);
  display: flex; align-items: center; gap: 4px;
}
.btn-edit {
  background: rgba(31,111,229,0.2); color: var(--accent);
}
.btn-edit:hover { background: rgba(31,111,229,0.3); }
.btn-delete {
  background: rgba(239,68,68,0.2); color: #ef4444;
}
.btn-delete:hover { background: rgba(239,68,68,0.3); }

/* ---- Overlay (mobile) ---- */
.sidebar-overlay {
  display: none; position: fixed; inset: 0;
  background: rgba(0,0,0,0.5); z-index: 99;
}

/* ---- Responsive BA Input ---- */
@media (max-width: 1200px) {
  .ba-analytics-grid { grid-template-columns: repeat(2, 1fr); }
  .form-group-row { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 600px) {
  .ba-analytics-grid { grid-template-columns: 1fr; }
  .form-group-row { grid-template-columns: 1fr; }
  .modal-content { max-width: 95%; }
  .table-controls { flex-direction: column; }
}

/* ---- Responsive ---- */
@media (max-width: 1200px) {
  .charts-row.three-col { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 900px) {
  .sidebar { transform: translateX(-100%); }
  .sidebar.mobile-open { transform: translateX(0); }
  .main-wrapper { margin-left: 0 !important; }
  .mobile-toggle { display: flex; }
  .sidebar-overlay.show { display: block; }
  .charts-row { grid-template-columns: 1fr; }
  .charts-row.three-col { grid-template-columns: 1fr; }
  .cards-grid.four-col { grid-template-columns: 1fr 1fr; }
  .area-hero { flex-direction: column; }
  .vs-badge { width: 100%; height: 40px; border-top: none; border-bottom: none; border-left: 1px solid var(--border); border-right: 1px solid var(--border); }
  .formula-row { grid-template-columns: repeat(2, 1fr); }
  .search-box { display: none; }
  .header-clock { display: none; }
}

@media (max-width: 600px) {
  .page-container { padding: 16px; }
  .cards-grid { grid-template-columns: 1fr 1fr; }
  .cards-grid.four-col { grid-template-columns: 1fr 1fr; }
  .formula-row { grid-template-columns: 1fr; }
  .settings-grid { grid-template-columns: 1fr; }
  .kpi-grid { grid-template-columns: 1fr; }
  .user-info { display: none; }
  .report-tabs, .input-tabs { flex-wrap: wrap; }
}

/* ============================================================
   DMO TREG3 — ADDITIONS
============================================================ */

/* Brand rename sizing (DMO TREG3 is longer than NEXUS) */
.brand-name { font-size: 1.05rem; letter-spacing: 1px; }
.loader-logo { font-size: 2.4rem; letter-spacing: 3px; }

/* Toast notifications */
#toastWrap { position: fixed; top: 78px; right: 24px; z-index: 4000; display: flex; flex-direction: column; gap: 10px; }
.toast {
  display: flex; align-items: center; gap: 10px;
  background: var(--bg-card); color: var(--text);
  border: 1px solid var(--border); border-left: 4px solid var(--accent);
  box-shadow: var(--shadow-lg); border-radius: 10px;
  padding: 12px 16px; font-size: 0.85rem; min-width: 240px; max-width: 340px;
  animation: toastIn 0.35s cubic-bezier(0.4,0,0.2,1);
}
.toast.success { border-left-color: #10b981; }
.toast.success i { color: #10b981; }
.toast.error { border-left-color: #ef4444; }
.toast.error i { color: #ef4444; }
.toast.info i { color: var(--accent); }
.toast i { font-size: 1rem; }
@keyframes toastIn { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
.toast.out { animation: toastOut 0.3s forwards; }
@keyframes toastOut { to { opacity: 0; transform: translateX(40px); } }

/* Year switcher active */
.filter-select.year-switch { font-weight: 700; border-color: var(--accent); color: var(--accent); }

/* BA Data Input page header bar */
.ba-page-bar {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 20px; flex-wrap: wrap; gap: 12px;
}
.ba-page-bar .table-controls { align-items: center; }

/* Empty table state */
.empty-row td {
  text-align: center; color: var(--text-secondary);
  padding: 32px 16px !important; font-size: 0.85rem;
}
.empty-row i { display: block; font-size: 1.8rem; margin-bottom: 8px; color: var(--border); }

/* Excel upload preview */
.excel-preview {
  margin-top: 20px; border: 1px solid var(--border); border-radius: var(--radius);
  overflow: hidden;
}
.excel-preview-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 16px; background: var(--bg); border-bottom: 1px solid var(--border);
}
.excel-preview-head h4 { font-family: var(--font-display); font-size: 0.9rem; }
.excel-sheet-tabs { display: flex; gap: 6px; flex-wrap: wrap; padding: 12px 16px; border-bottom: 1px solid var(--border); }
.excel-sheet-tab {
  padding: 5px 12px; border-radius: 6px; border: 1px solid var(--border);
  background: var(--bg); color: var(--text-secondary); font-size: 0.78rem;
  cursor: pointer; transition: var(--transition); white-space: nowrap;
}
.excel-sheet-tab.active { background: var(--accent); color: #fff; border-color: var(--accent); }
.excel-table-scroll { max-height: 420px; overflow: auto; }
.excel-table-scroll table { width: 100%; border-collapse: collapse; font-size: 0.78rem; }
.excel-table-scroll th, .excel-table-scroll td {
  padding: 7px 12px; border: 1px solid var(--border); white-space: nowrap;
  text-align: left; color: var(--text);
}
.excel-table-scroll th { background: var(--bg); font-weight: 700; position: sticky; top: 0; }

/* Drag-over state */
.upload-zone.dragover { border-color: var(--accent); background: rgba(31,111,229,0.08); }

/* Insight chips on cards */
.insight-bar {
  display: flex; gap: 10px; flex-wrap: wrap; margin: -8px 0 20px;
}
.insight-chip {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 8px 14px; border-radius: 10px;
  background: var(--bg-card); border: 1px solid var(--border);
  font-size: 0.78rem; color: var(--text-secondary); box-shadow: var(--shadow);
}
.insight-chip strong { color: var(--text); font-family: var(--font-display); }
.insight-chip i { color: var(--accent); }

/* Section note */
.section-note {
  font-size: 0.78rem; color: var(--text-secondary);
  background: rgba(31,111,229,0.06); border: 1px solid var(--border);
  border-radius: 8px; padding: 10px 14px; margin-bottom: 16px;
  display: flex; align-items: center; gap: 8px;
}
.section-note i { color: var(--accent); }

/* Data source badge */
.data-badge {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 3px 10px; border-radius: 20px; font-size: 0.68rem; font-weight: 700;
  background: #10b98115; color: #10b981; margin-left: 8px; vertical-align: middle;
}

/* Mini KPI pill grid for BA input pages */
.ba-input-actions { display: flex; gap: 10px; flex-wrap: wrap; }

/* Responsive modal form on small screens already handled. Extra: */
@media (max-width: 700px) {
  #toastWrap { right: 12px; left: 12px; }
  .toast { max-width: none; }
}

/* Print styles for reports */
@media print {
  .sidebar, .header, .sidebar-overlay, .btn-export, .header-actions { display: none !important; }
  .main-wrapper { margin-left: 0 !important; }
  .page { display: none !important; }
  .page.active { display: block !important; }
}

/* =====================================================================
   DMO TREG3 — SOSMED RESTRUCTURE (segment tabs, platform tabs, KPI)
   ===================================================================== */
.seg-tabs { display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap; }
.seg-tab {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 9px 18px; border-radius: 999px; cursor: pointer;
  background: var(--bg-card); color: var(--text-secondary);
  border: 1.5px solid var(--border); font-family: var(--font-body);
  font-size: 13px; font-weight: 600; transition: var(--transition);
}
.seg-tab:hover { color: var(--text); border-color: var(--accent); }
.seg-tab.active { background: var(--accent); color: #fff; border-color: var(--accent); box-shadow: 0 4px 14px rgba(31,111,229,0.3); }

.platform-tabs { display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap; }
.ptab {
  --pc: var(--accent);
  display: inline-flex; align-items: center; gap: 8px;
  padding: 9px 16px; border-radius: var(--radius-sm); cursor: pointer;
  background: var(--bg-card); color: var(--text-secondary);
  border: 1.5px solid var(--border); font-family: var(--font-body);
  font-size: 13px; font-weight: 600; transition: var(--transition);
}
.ptab i { font-size: 15px; }
.ptab:hover { color: var(--text); border-color: var(--pc); transform: translateY(-1px); }
.ptab.active { background: var(--pc); color: #fff; border-color: var(--pc); box-shadow: 0 4px 14px rgba(0,0,0,0.18); }

.scope-note {
  display: flex; align-items: center; gap: 8px;
  font-size: 13px; color: var(--text-secondary); margin-bottom: 14px;
  padding: 10px 14px; background: var(--bg-card); border: 1px solid var(--border);
  border-left: 3px solid var(--accent); border-radius: var(--radius-sm);
}
.scope-note b { color: var(--text); }
.scope-note .scope-sub { color: var(--accent); font-weight: 600; }

/* editable sosmed KPI */
.sm-kpi-card {
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 18px 20px; margin-bottom: 18px;
  box-shadow: var(--shadow);
}
.sm-kpi-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 16px; flex-wrap: wrap; }
.sm-kpi-head h3 { font-family: var(--font-display); font-size: 16px; color: var(--text); margin: 0; display: flex; align-items: center; gap: 8px; }
.sm-kpi-head h3 i { color: var(--accent); }
.sm-kpi-head p { font-size: 12px; color: var(--text-secondary); margin: 4px 0 0; }
.kpi-scope-badge {
  font-size: 12px; font-weight: 600; color: var(--accent);
  background: rgba(31,111,229,0.12); padding: 6px 12px; border-radius: 999px; white-space: nowrap;
}
.sm-kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.sm-kpi-item {
  border: 1px solid var(--border); border-radius: var(--radius-sm);
  padding: 14px; background: var(--bg); transition: var(--transition);
}
.sm-kpi-item.kurang { border-color: rgba(239,68,68,0.45); }
.sm-kpi-item.pas { border-color: rgba(16,185,129,0.45); }
.sm-kpi-item.lebih { border-color: rgba(31,111,229,0.5); }
.sm-kpi-label { font-size: 12px; font-weight: 700; color: var(--text); display: flex; align-items: center; gap: 6px; margin-bottom: 8px; }
.sm-kpi-label i { color: var(--text-secondary); }
.sm-kpi-actual { font-size: 12px; color: var(--text-secondary); margin-bottom: 8px; }
.sm-kpi-actual b { color: var(--text); font-size: 14px; }
.sm-kpi-input-row { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
.sm-kpi-input-row span { font-size: 11px; color: var(--text-secondary); }
.sm-kpi-input {
  flex: 1; min-width: 0; padding: 7px 10px; border-radius: 6px;
  border: 1px solid var(--border); background: var(--bg-card); color: var(--text);
  font-family: var(--font-body); font-size: 13px;
}
.sm-kpi-input:focus { outline: none; border-color: var(--accent); }
.sm-kpi-status { font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 999px; }
.sm-kpi-status.none { color: var(--text-secondary); background: var(--border); }
.sm-kpi-status.kurang { color: #ef4444; background: rgba(239,68,68,0.14); }
.sm-kpi-status.pas { color: #10b981; background: rgba(16,185,129,0.14); }
.sm-kpi-status.lebih { color: #1f6fe5; background: rgba(31,111,229,0.16); }

.btn-ghost {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 9px 16px; border-radius: var(--radius-sm); cursor: pointer;
  background: transparent; color: var(--text-secondary);
  border: 1.5px solid var(--border); font-family: var(--font-body);
  font-size: 13px; font-weight: 600; transition: var(--transition);
}
.btn-ghost:hover { color: var(--text); border-color: var(--accent); }

@media (max-width: 900px) {
  .sm-kpi-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 560px) {
  .sm-kpi-grid { grid-template-columns: 1fr; }
  .platform-tabs, .seg-tabs { overflow-x: auto; flex-wrap: nowrap; -webkit-overflow-scrolling: touch; }
  .ptab, .seg-tab { white-space: nowrap; }
}

</style>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
<script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"><\/script>
<!-- Sinkronisasi Firestore Sosmed ditangani aplikasi INDUK (yang sudah login) -->
<!-- lewat localStorage bersama (same-origin). Iframe cukup refresh tampilan. -->
<script>
(function () {
  function refresh() {
    try { if (typeof window.loadAndDisplayAllData === "function") window.loadAndDisplayAllData(); } catch (e) {}
    try { if (window.DMO && typeof window.DMO.renderAllForCurrentYears === "function") window.DMO.renderAllForCurrentYears(); } catch (e) {}
  }
  // Also retry on storage changes (parent synced Firebase data)
  window.addEventListener("storage", function() { setTimeout(refreshSoon, 200); });
  var t = null;
  function refreshSoon() { clearTimeout(t); t = setTimeout(refresh, 120); }
  function isSosmedKey(k) {
    return !!k && k !== "nexus-theme" && (
      k.indexOf("ba_") === 0 || k.indexOf("dmo_manual") === 0 || k.indexOf("dmo_sosmed") === 0 ||
      k === "dmo_targets" || k === "dmo_kpi_overrides"
    );
  }
  // Perubahan localStorage dari aplikasi induk (mis. data dari Firestore).
  window.addEventListener("storage", function (e) { if (e.key === null || isSosmedKey(e.key)) refreshSoon(); });
  // Pesan refresh eksplisit dari induk.
  window.addEventListener("message", function (e) { if (e && e.data && e.data.type === "sosmed-refresh") refreshSoon(); });

  // Override localStorage.setItem/removeItem: beritahu parent setiap kali data berubah
  // agar parent bisa push ke Firestore (lebih reliabel dari storage event).
  var _origSet = localStorage.setItem.bind(localStorage);
  var _origRem = localStorage.removeItem.bind(localStorage);
  localStorage.setItem = function(k, v) {
    _origSet(k, v);
    try { if (window.parent && window.parent !== window) window.parent.postMessage({ type:"sosmed-ls-change", key:k }, "*"); } catch(e){}
  };
  localStorage.removeItem = function(k) {
    _origRem(k);
    try { if (window.parent && window.parent !== window) window.parent.postMessage({ type:"sosmed-ls-change", key:k }, "*"); } catch(e){}
  };
})();
<\/script>
<script>
// Failsafe: hide loader after 6s even if everything fails
setTimeout(function(){var l=document.getElementById('loader');if(l){l.style.transition='opacity 0.3s';l.style.opacity='0';setTimeout(function(){l.remove()},400);}},6000);
// Global error handler
window.onerror=function(msg,src,line){console.error('[sosmed] ERROR:',msg,'at line',line);var l=document.getElementById('loader');if(l)l.remove();};
<\/script>
</head>
<body>
<!-- Loading Screen -->
<div id="loader">
  <div class="loader-inner">
    <img src="Logo Indibiz.png" alt="Indibiz" class="loader-img" onerror="this.style.display='none'">
    <div class="loader-logo">DMO <span>TREG3</span></div>
    <div class="loader-bar"><div class="loader-fill"></div></div>
    <div class="loader-text">Memuat Dashboard…</div>
  </div>
</div>

<!-- Toast container -->
<div id="toastWrap"></div>

<!-- Sidebar -->
<aside id="sidebar" class="sidebar">
  <div class="sidebar-header">
    <div class="brand">
      <span class="brand-logo-wrap">
        <img src="Logo Indibiz.png" alt="Indibiz" class="brand-logo" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
        <span class="brand-logo-fallback"><i class="fa-solid fa-chart-line"></i></span>
      </span>
      <span class="brand-name">DMO <em>TREG3</em></span>
    </div>
    <button id="sidebarToggle" class="sidebar-toggle"><i class="fa-solid fa-bars"></i></button>
  </div>

  <div class="sidebar-section-label">MAIN</div>
  <nav class="sidebar-nav">
    <a href="#" class="nav-item active" data-page="overview">
      <i class="fa-solid fa-chart-pie"></i><span>Overview</span>
    </a>
  </nav>

  <div class="sidebar-section-label">SOCIAL MEDIA</div>
  <nav class="sidebar-nav">
    <div class="nav-group">
      <a href="#" class="nav-item nav-parent" data-page="social-media">
        <i class="fa-solid fa-share-nodes"></i><span>Social Media</span>
        <i class="fa-solid fa-chevron-down nav-arrow"></i>
      </a>
      <div class="nav-children">
        <a href="#" class="nav-child" data-page="social-media"><i class="fa-solid fa-share-nodes"></i>Sosmed</a>
        <a href="#" class="nav-child" data-page="sm-kpi"><i class="fa-solid fa-bullseye"></i>KPI Sosmed</a>
      </div>
    </div>
  </nav>

  <div class="sidebar-section-label">ADS / PILAR</div>
  <nav class="sidebar-nav">
    <a href="#" class="nav-item" data-page="ads">
      <i class="fa-solid fa-rectangle-ad"></i><span>Ads / Pilar</span>
    </a>
  </nav>

  <div class="sidebar-section-label">BRAND ACTIVATION</div>
  <nav class="sidebar-nav">
    <div class="nav-group">
      <a href="#" class="nav-item nav-parent" data-page="brand-activation">
        <i class="fa-solid fa-rocket"></i><span>Brand Activation</span>
        <i class="fa-solid fa-chevron-down nav-arrow"></i>
      </a>
      <div class="nav-children">
        <a href="#" class="nav-child" data-page="ba-kol"><i class="fa-solid fa-star"></i>KOL Performance</a>
        <a href="#" class="nav-child" data-page="ba-event"><i class="fa-solid fa-calendar-check"></i>Event Activation</a>
        <a href="#" class="nav-child" data-page="ba-sobiz"><i class="fa-solid fa-store"></i>Sobiz Performance</a>
        <a href="#" class="nav-child" data-page="ba-webinar"><i class="fa-solid fa-video"></i>Webinar Online</a>
        <a href="#" class="nav-child" data-page="ba-media"><i class="fa-solid fa-newspaper"></i>Enterprise Media Engagement</a>
        <a href="#" class="nav-child" data-page="ba-sentiment"><i class="fa-solid fa-heart-pulse"></i>Brand Sentiment</a>
        <a href="#" class="nav-child" data-page="ba-joinx"><i class="fa-solid fa-database"></i>Data Base Join</a>
      </div>
    </div>
  </nav>

  <div class="sidebar-section-label">ANALYTICS</div>
  <nav class="sidebar-nav">
    <a href="#" class="nav-item" data-page="area-comparison">
      <i class="fa-solid fa-code-compare"></i><span>Area Comparison</span>
    </a>
    <a href="#" class="nav-item" data-page="kpi">
      <i class="fa-solid fa-gauge-high"></i><span>KPI Monitoring</span>
    </a>
  </nav>

  <div class="sidebar-section-label">MANAGEMENT</div>
  <nav class="sidebar-nav">
    <a href="#" class="nav-item" data-page="reports">
      <i class="fa-solid fa-file-chart-column"></i><span>Reports</span>
    </a>
    <a href="#" class="nav-item" data-page="data-input">
      <i class="fa-solid fa-database"></i><span>Data Input</span>
    </a>
    <a href="#" class="nav-item" data-page="settings">
      <i class="fa-solid fa-gear"></i><span>Settings</span>
    </a>
  </nav>

  <div class="sidebar-footer">
    <div class="sidebar-user">
      <div class="user-avatar-sm">T3</div>
      <div class="user-info-sm">
        <div class="user-name-sm">Admin DMO</div>
        <div class="user-role-sm">TREG 3</div>
      </div>
    </div>
  </div>
</aside>

<!-- Main Wrapper -->
<div id="mainWrapper" class="main-wrapper">
  <!-- Header -->
  <header class="header">
    <div class="header-left">
      <button id="mobileSidebarToggle" class="mobile-toggle"><i class="fa-solid fa-bars"></i></button>
      <div class="page-breadcrumb">
        <span id="pageTitle">Overview</span>
      </div>
    </div>
    <div class="header-right">
      <div class="search-box">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input type="text" placeholder="Cari...">
      </div>
      <div class="header-clock" id="headerClock">--:--:--</div>
      <button class="dark-mode-btn" id="darkModeToggle" title="Mode Gelap">
        <i class="fa-solid fa-moon"></i>
      </button>
      <div class="notif-btn">
        <i class="fa-solid fa-bell"></i>
        <span class="notif-badge">3</span>
      </div>
      <div class="user-profile">
        <div class="user-avatar">T3</div>
        <div class="user-info">
          <div class="user-name">Admin DMO</div>
          <div class="user-role">TREG 3</div>
        </div>
      </div>
    </div>
  </header>

  <!-- Pages Container -->
  <main class="page-container">

    <!-- ====== OVERVIEW PAGE ====== -->
    <div id="page-overview" class="page active">
      <div class="page-header">
        <h1>Marketing Operations Overview <span class="data-badge"><i class="fa-solid fa-circle-check"></i> Data Excel</span></h1>
        <div class="header-actions">
          <select class="filter-select year-switch" id="yearSwitch"><option value="all" selected>Semua Tahun</option><option value="2030">2030</option><option value="2029">2029</option><option value="2028">2028</option><option value="2027">2027</option><option value="2026">2026</option><option value="2025">2025</option><option value="2024">2024</option><option value="2023">2023</option><option value="2022">2022</option><option value="2021">2021</option><option value="2020">2020</option></select>
          <select class="filter-select" id="ovrMonthFilter"><option value="all">Semua Bulan</option><option value="Q1">Q1 (Jan-Mar)</option><option value="Q2">Q2 (Apr-Jun)</option><option value="Q3">Q3 (Jul-Sep)</option><option value="Q4">Q4 (Okt-Des)</option><option disabled>──────────</option><option value="0">Januari</option><option value="1">Februari</option><option value="2">Maret</option><option value="3">April</option><option value="4">Mei</option><option value="5">Juni</option><option value="6">Juli</option><option value="7">Agustus</option><option value="8">September</option><option value="9">Oktober</option><option value="10">November</option><option value="11">Desember</option></select>
        </div>
      </div>

      <div class="insight-bar" id="ovrInsight"></div>

      <!-- Summary Cards -->
      <div class="cards-grid">
        <div class="stat-card" style="--accent:#6366f1">
          <div class="stat-card-icon"><i class="fa-solid fa-eye"></i></div>
          <div class="stat-card-body">
            <div class="stat-label">Total Impression</div>
            <div class="stat-value" id="ovrImpression" data-target="0">0</div>
            <div class="stat-change up" id="ovrImpressionChg"><i class="fa-solid fa-arrow-trend-up"></i> YTD Ads</div>
          </div>
          <div class="stat-sparkline"><canvas id="spark1"></canvas></div>
        </div>
        <div class="stat-card" style="--accent:#0ea5e9">
          <div class="stat-card-icon"><i class="fa-solid fa-arrow-pointer"></i></div>
          <div class="stat-card-body">
            <div class="stat-label">Total Traffic</div>
            <div class="stat-value" id="ovrTraffic" data-target="0">0</div>
            <div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Click YTD</div>
          </div>
          <div class="stat-sparkline"><canvas id="spark2"></canvas></div>
        </div>
        <div class="stat-card" style="--accent:#10b981">
          <div class="stat-card-icon"><i class="fa-solid fa-user-plus"></i></div>
          <div class="stat-card-body">
            <div class="stat-label">Total Leads</div>
            <div class="stat-value" id="ovrLeads" data-target="0">0</div>
            <div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Leads YTD</div>
          </div>
          <div class="stat-sparkline"><canvas id="spark3"></canvas></div>
        </div>
        <div class="stat-card" style="--accent:#f59e0b">
          <div class="stat-card-icon"><i class="fa-solid fa-sack-dollar"></i></div>
          <div class="stat-card-body">
            <div class="stat-label">Total Sales (PS)</div>
            <div class="stat-value" id="ovrSales" data-target="0">0</div>
            <div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Penjualan YTD</div>
          </div>
          <div class="stat-sparkline"><canvas id="spark4"></canvas></div>
        </div>
        <div class="stat-card" style="--accent:#ec4899">
          <div class="stat-card-icon"><i class="fa-solid fa-heart"></i></div>
          <div class="stat-card-body">
            <div class="stat-label">Total Engagement</div>
            <div class="stat-value" id="ovrEngagement" data-target="0">0</div>
            <div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Sosmed YTD</div>
          </div>
          <div class="stat-sparkline"><canvas id="spark5"></canvas></div>
        </div>
        <div class="stat-card" style="--accent:#8b5cf6">
          <div class="stat-card-icon"><i class="fa-solid fa-users"></i></div>
          <div class="stat-card-body">
            <div class="stat-label">Total Followers</div>
            <div class="stat-value" id="ovrFollowers" data-target="0">0</div>
            <div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Semua platform</div>
          </div>
          <div class="stat-sparkline"><canvas id="spark6"></canvas></div>
        </div>
        <div class="stat-card" style="--accent:#ef4444">
          <div class="stat-card-icon"><i class="fa-solid fa-credit-card"></i></div>
          <div class="stat-card-body">
            <div class="stat-label">Total Spend Ads</div>
            <div class="stat-value" id="ovrSpend" data-target="0" data-prefix="Rp">0</div>
            <div class="stat-change down"><i class="fa-solid fa-arrow-trend-down"></i> Budget YTD</div>
          </div>
          <div class="stat-sparkline"><canvas id="spark7"></canvas></div>
        </div>
        <div class="stat-card" style="--accent:#14b8a6">
          <div class="stat-card-icon"><i class="fa-solid fa-dollar-sign"></i></div>
          <div class="stat-card-body">
            <div class="stat-label">CPS</div>
            <div class="stat-value" id="ovrCPS" data-target="0" data-prefix="Rp">0</div>
            <div class="stat-change down"><i class="fa-solid fa-arrow-trend-down"></i> Cost / Sales</div>
          </div>
          <div class="stat-sparkline"><canvas id="spark8"></canvas></div>
        </div>
      </div>

      <!-- Charts Row -->
      <div class="charts-row">
        <div class="chart-card funnel-card">
          <div class="chart-card-header"><div><h3>Marketing Funnel</h3><p>Conversion flow dari Impression ke Sales</p></div></div>
          <div class="funnel-visual" id="ovrFunnel"></div>
        </div>
        <div class="chart-card">
          <div class="chart-card-header">
            <div><h3>Monthly Trend</h3><p id="ovrTrendSub">Januari – Desember</p></div>
            <div class="chart-legend">
              <span class="legend-dot" style="background:#6366f1"></span>Impression
              <span class="legend-dot" style="background:#10b981"></span>Leads
              <span class="legend-dot" style="background:#f59e0b"></span>Sales
            </div>
          </div>
          <div class="chart-wrap"><canvas id="trendChart"></canvas></div>
        </div>
      </div>

      <!-- Platform & Area Row -->
      <div class="charts-row three-col">
        <div class="chart-card">
          <div class="chart-card-header"><div><h3>Platform Share</h3><p>Engagement by Platform</p></div></div>
          <div class="chart-wrap"><canvas id="platformChart"></canvas></div>
        </div>
        <div class="chart-card">
          <div class="chart-card-header"><div><h3>Area Performance</h3><p>Followers & Engagement per Area</p></div></div>
          <div class="chart-wrap"><canvas id="areaChart"></canvas></div>
        </div>
        <div class="chart-card">
          <div class="chart-card-header"><div><h3>Spend Efficiency</h3><p>CPL / CPS Trend</p></div></div>
          <div class="chart-wrap"><canvas id="efficiencyChart"></canvas></div>
        </div>
      </div>
    </div>

    <!-- ====== ADS PAGE ====== -->
    <div id="page-ads" class="page">
      <div class="page-header">
        <h1>Ads / Pilar Dashboard <span class="data-badge"><i class="fa-solid fa-circle-check"></i> Data Excel</span></h1>
        <div class="header-actions">
          <select class="filter-select year-switch" id="yearSwitchAds"><option value="all" selected>Semua Tahun</option><option value="2030">2030</option><option value="2029">2029</option><option value="2028">2028</option><option value="2027">2027</option><option value="2026">2026</option><option value="2025">2025</option><option value="2024">2024</option><option value="2023">2023</option><option value="2022">2022</option><option value="2021">2021</option><option value="2020">2020</option></select>
          <select class="filter-select" id="adsMonthFilter"><option value="all">Semua Bulan</option><option value="Q1">Q1 (Jan-Mar)</option><option value="Q2">Q2 (Apr-Jun)</option><option value="Q3">Q3 (Jul-Sep)</option><option value="Q4">Q4 (Okt-Des)</option><option disabled>──────────</option><option value="0">Januari</option><option value="1">Februari</option><option value="2">Maret</option><option value="3">April</option><option value="4">Mei</option><option value="5">Juni</option><option value="6">Juli</option><option value="7">Agustus</option><option value="8">September</option><option value="9">Oktober</option><option value="10">November</option><option value="11">Desember</option></select>
          <button class="btn-danger btn-sm" id="btnResetAdsData" title="Hapus semua input ads manual"><i class="fa-solid fa-trash"></i> Reset Data</button>
        </div>
      </div>

      <div class="cards-grid">
        <div class="stat-card sm" style="--accent:#6366f1"><div class="stat-card-icon"><i class="fa-solid fa-eye"></i></div><div class="stat-card-body"><div class="stat-label">Impression</div><div class="stat-value small" id="adsImpression" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> YTD</div></div></div>
        <div class="stat-card sm" style="--accent:#0ea5e9"><div class="stat-card-icon"><i class="fa-solid fa-arrow-pointer"></i></div><div class="stat-card-body"><div class="stat-label">Traffic (Click)</div><div class="stat-value small" id="adsTraffic" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> YTD</div></div></div>
        <div class="stat-card sm" style="--accent:#10b981"><div class="stat-card-icon"><i class="fa-solid fa-user-plus"></i></div><div class="stat-card-body"><div class="stat-label">Leads</div><div class="stat-value small" id="adsLeads" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> YTD</div></div></div>
        <div class="stat-card sm" style="--accent:#f59e0b"><div class="stat-card-icon"><i class="fa-solid fa-user-check"></i></div><div class="stat-card-body"><div class="stat-label">Valid Leads</div><div class="stat-value small" id="adsValid" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> YTD</div></div></div>
        <div class="stat-card sm" style="--accent:#ec4899"><div class="stat-card-icon"><i class="fa-solid fa-shield-check"></i></div><div class="stat-card-body"><div class="stat-label">Verified Leads</div><div class="stat-value small" id="adsVerified" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> YTD</div></div></div>
        <div class="stat-card sm" style="--accent:#8b5cf6"><div class="stat-card-icon"><i class="fa-solid fa-handshake"></i></div><div class="stat-card-body"><div class="stat-label">Agree</div><div class="stat-value small" id="adsAgree" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> YTD</div></div></div>
        <div class="stat-card sm" style="--accent:#ef4444"><div class="stat-card-icon"><i class="fa-solid fa-sack-dollar"></i></div><div class="stat-card-body"><div class="stat-label">Sales (PS)</div><div class="stat-value small" id="adsSales" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> YTD</div></div></div>
        <div class="stat-card sm" style="--accent:#14b8a6"><div class="stat-card-icon"><i class="fa-solid fa-wallet"></i></div><div class="stat-card-body"><div class="stat-label">Total Spend</div><div class="stat-value small" id="adsSpend" data-target="0" data-prefix="Rp">0</div><div class="stat-change down"><i class="fa-solid fa-arrow-trend-down"></i> YTD</div></div></div>
      </div>

      <!-- KPI Formula Cards -->
      <div class="formula-row">
        <div class="formula-card">
          <div class="formula-icon" style="background:#6366f115;color:#6366f1"><i class="fa-solid fa-computer-mouse"></i></div>
          <div class="formula-body"><div class="formula-label">CPC</div><div class="formula-value" id="fCPC">Rp 0</div><div class="formula-desc">Spent ÷ Traffic</div></div>
        </div>
        <div class="formula-card">
          <div class="formula-icon" style="background:#10b98115;color:#10b981"><i class="fa-solid fa-user-tag"></i></div>
          <div class="formula-body"><div class="formula-label">CPL</div><div class="formula-value" id="fCPL">Rp 0</div><div class="formula-desc">Spent ÷ Leads</div></div>
        </div>
        <div class="formula-card">
          <div class="formula-icon" style="background:#f59e0b15;color:#f59e0b"><i class="fa-solid fa-chart-line"></i></div>
          <div class="formula-body"><div class="formula-label">CPS</div><div class="formula-value" id="fCPS">Rp 0</div><div class="formula-desc">Spent ÷ Sales</div></div>
        </div>
        <div class="formula-card">
          <div class="formula-icon" style="background:#ec489915;color:#ec4899"><i class="fa-solid fa-percent"></i></div>
          <div class="formula-body"><div class="formula-label">CTR</div><div class="formula-value" id="fCTR">0%</div><div class="formula-desc">Traffic ÷ Impression</div></div>
        </div>
        <div class="formula-card">
          <div class="formula-icon" style="background:#0ea5e915;color:#0ea5e9"><i class="fa-solid fa-arrow-right-to-bracket"></i></div>
          <div class="formula-body"><div class="formula-label">Lead Rate</div><div class="formula-value" id="fLeadRate">0%</div><div class="formula-desc">Leads ÷ Traffic</div></div>
        </div>
        <div class="formula-card">
          <div class="formula-icon" style="background:#8b5cf615;color:#8b5cf6"><i class="fa-solid fa-trophy"></i></div>
          <div class="formula-body"><div class="formula-label">Close Rate</div><div class="formula-value" id="fCloseRate">0%</div><div class="formula-desc">Sales ÷ Leads</div></div>
        </div>
      </div>

      <div class="charts-row">
        <div class="chart-card">
          <div class="chart-card-header"><div><h3>Spend vs Sales</h3><p id="adsSpendSub">Bulanan</p></div></div>
          <div class="chart-wrap"><canvas id="spendSalesChart"></canvas></div>
        </div>
        <div class="chart-card">
          <div class="chart-card-header"><div><h3>Leads &amp; Sales Trend</h3><p id="adsLeadsSub">Bulanan</p></div></div>
          <div class="chart-wrap"><canvas id="leadsSalesChart"></canvas></div>
        </div>
      </div>

      <div class="charts-row">
        <div class="chart-card">
          <div class="chart-card-header"><div><h3>Funnel Conversion Rate</h3><p>Persentase konversi tiap tahap</p></div></div>
          <div class="chart-wrap"><canvas id="conversionChart"></canvas></div>
        </div>
        <div class="chart-card">
          <div class="chart-card-header"><div><h3>CPC / CPL / CPS Trend</h3><p>Efisiensi biaya per bulan</p></div></div>
          <div class="chart-wrap"><canvas id="cpcChart"></canvas></div>
        </div>
      </div>
    </div>

    <!-- ====== SOCIAL MEDIA PAGE ====== -->
    <div id="page-social-media" class="page">
      <div class="page-header">
        <h1>Social Media Dashboard <span class="data-badge"><i class="fa-solid fa-circle-check"></i> Data Excel</span></h1>
        <div class="header-actions">
          <select class="filter-select year-switch" id="yearSwitchSM"><option value="all" selected>Semua Tahun</option><option value="2030">2030</option><option value="2029">2029</option><option value="2028">2028</option><option value="2027">2027</option><option value="2026">2026</option><option value="2025">2025</option><option value="2024">2024</option><option value="2023">2023</option><option value="2022">2022</option><option value="2021">2021</option><option value="2020">2020</option></select>
          <select class="filter-select" id="smMonthFilter"><option value="all">Semua Bulan</option><option value="Q1">Q1 (Jan-Mar)</option><option value="Q2">Q2 (Apr-Jun)</option><option value="Q3">Q3 (Jul-Sep)</option><option value="Q4">Q4 (Okt-Des)</option><option disabled>──────────</option><option value="0">Januari</option><option value="1">Februari</option><option value="2">Maret</option><option value="3">April</option><option value="4">Mei</option><option value="5">Juni</option><option value="6">Juli</option><option value="7">Agustus</option><option value="8">September</option><option value="9">Oktober</option><option value="10">November</option><option value="11">Desember</option></select>
          <button class="btn-danger btn-sm" id="btnResetSmData" title="Hapus semua input sosmed manual & target KPI"><i class="fa-solid fa-trash"></i> Reset Data</button>
        </div>
      </div>

      <!-- AREA SEGMENT: All Area = Area 1 + Area 2 -->
      <div class="seg-tabs" id="smSegTabs">
        <button class="seg-tab active" data-seg="all"><i class="fa-solid fa-layer-group"></i> Semua Area</button>
        <button class="seg-tab" data-seg="1"><i class="fa-solid fa-1"></i> Area 1</button>
        <button class="seg-tab" data-seg="2"><i class="fa-solid fa-2"></i> Area 2</button>
      </div>

      <!-- PLATFORM REPORTING TABS -->
      <div class="platform-tabs" id="smPlatformTabs">
        <button class="ptab active" data-plat="Ringkasan"><i class="fa-solid fa-grip"></i> Ringkasan</button>
        <button class="ptab" data-plat="Instagram" style="--pc:#e1306c"><i class="fa-brands fa-instagram"></i> Instagram</button>
        <button class="ptab" data-plat="Facebook" style="--pc:#1877f2"><i class="fa-brands fa-facebook"></i> Facebook</button>
        <button class="ptab" data-plat="TikTok" style="--pc:#111"><i class="fa-brands fa-tiktok"></i> TikTok</button>
        <button class="ptab" data-plat="Youtube" style="--pc:#ff0000"><i class="fa-brands fa-youtube"></i> YouTube</button>
        <button class="ptab" data-plat="Twitter" style="--pc:#1da1f2"><i class="fa-brands fa-x-twitter"></i> Twitter/X</button>
        <button class="ptab" data-plat="Linkedin" style="--pc:#0077b5"><i class="fa-brands fa-linkedin"></i> LinkedIn</button>
      </div>

      <div class="scope-note" id="smScopeNote"></div>

      <!-- DYNAMIC STAT CARDS (4 metrics for current scope) -->
      <div class="cards-grid four-col" id="smStatCards"></div>


      <div class="insight-bar" id="smInsight"></div>

      <div class="charts-row">
        <div class="chart-card">
          <div class="chart-card-header"><div><h3 id="smChart1Title">Followers Growth</h3><p id="smChart1Sub">Per bulan</p></div></div>
          <div class="chart-wrap"><canvas id="followersChart"></canvas></div>
        </div>
        <div class="chart-card">
          <div class="chart-card-header"><div><h3 id="smChart2Title">Engagement Trend</h3><p id="smChart2Sub">Per bulan</p></div></div>
          <div class="chart-wrap"><canvas id="engagementChart"></canvas></div>
        </div>
      </div>

      <div class="charts-row">
        <div class="chart-card">
          <div class="chart-card-header"><div><h3 id="smChart3Title">Impression</h3><p id="smChart3Sub">Per bulan</p></div></div>
          <div class="chart-wrap"><canvas id="impSmChart"></canvas></div>
        </div>
        <div class="chart-card">
          <div class="chart-card-header"><div><h3 id="smChart4Title">Total Post</h3><p id="smChart4Sub">Per bulan</p></div></div>
          <div class="chart-wrap"><canvas id="postSmChart"></canvas></div>
        </div>
      </div>

      <div class="charts-row" id="smShareRow">
        <div class="chart-card">
          <div class="chart-card-header"><div><h3 id="smShareTitle">Platform Share</h3><p>Engagement per platform</p></div></div>
          <div class="chart-wrap"><canvas id="platformShareChart"></canvas></div>
        </div>
      </div>

      <div class="table-card">
        <div class="table-header">
          <h3 id="smTableTitle">Data Sosmed (Input)</h3>
          <button class="btn-export" data-export="smTable"><i class="fa-solid fa-download"></i> Export CSV</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Periode</th><th>Area</th><th>Platform</th><th>Followers</th><th>Post</th><th>Impression</th><th>Engagement</th><th>Aksi</th></tr>
            </thead>
            <tbody id="smTableBody"></tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ====== AREA COMPARISON PAGE ====== -->
    <div id="page-area-comparison" class="page">
      <div class="page-header">
        <h1>Area Comparison <span class="data-badge"><i class="fa-solid fa-circle-check"></i> Data Excel</span></h1>
        <div class="header-actions">
          <select class="filter-select year-switch" id="yearSwitchArea"><option value="all" selected>Semua Tahun</option><option value="2030">2030</option><option value="2029">2029</option><option value="2028">2028</option><option value="2027">2027</option><option value="2026">2026</option><option value="2025">2025</option><option value="2024">2024</option><option value="2023">2023</option><option value="2022">2022</option><option value="2021">2021</option><option value="2020">2020</option></select>
        </div>
      </div>

      <div class="area-hero">
        <div class="area-hero-card area1">
          <div class="area-hero-label">Area 1 – Jateng DIY</div>
          <div class="area-hero-stats">
            <div class="ah-stat"><span>Followers</span><strong id="a1Foll">0</strong></div>
            <div class="ah-stat"><span>Engagement</span><strong id="a1Eng">0</strong></div>
            <div class="ah-stat"><span>Impression</span><strong id="a1Imp">0</strong></div>
            <div class="ah-stat"><span>Total Post</span><strong id="a1Post">0</strong></div>
          </div>
        </div>
        <div class="vs-badge">VS</div>
        <div class="area-hero-card area2">
          <div class="area-hero-label">Area 2 – JBN</div>
          <div class="area-hero-stats">
            <div class="ah-stat"><span>Followers</span><strong id="a2Foll">0</strong></div>
            <div class="ah-stat"><span>Engagement</span><strong id="a2Eng">0</strong></div>
            <div class="ah-stat"><span>Impression</span><strong id="a2Imp">0</strong></div>
            <div class="ah-stat"><span>Total Post</span><strong id="a2Post">0</strong></div>
          </div>
        </div>
      </div>

      <div class="charts-row">
        <div class="chart-card">
          <div class="chart-card-header"><div><h3>Engagement Comparison</h3><p>Area 1 vs Area 2</p></div></div>
          <div class="chart-wrap"><canvas id="engAreaChart"></canvas></div>
        </div>
        <div class="chart-card">
          <div class="chart-card-header"><div><h3>Followers Growth</h3><p>Area 1 vs Area 2</p></div></div>
          <div class="chart-wrap"><canvas id="follAreaChart"></canvas></div>
        </div>
      </div>

      <div class="charts-row">
        <div class="chart-card">
          <div class="chart-card-header"><div><h3>Impression Comparison</h3><p>Area 1 vs Area 2</p></div></div>
          <div class="chart-wrap"><canvas id="impAreaChart"></canvas></div>
        </div>
        <div class="chart-card">
          <div class="chart-card-header"><div><h3>Total Post Comparison</h3><p>Area 1 vs Area 2</p></div></div>
          <div class="chart-wrap"><canvas id="postAreaChart"></canvas></div>
        </div>
      </div>
    </div>

    <!-- ====== KPI MONITORING PAGE ====== -->
    <div id="page-kpi" class="page">
      <div class="page-header">
        <h1>KPI Monitoring <span class="data-badge"><i class="fa-solid fa-circle-check"></i> Data Excel</span></h1>
        <div class="header-actions">
          <select class="filter-select year-switch" id="yearSwitchKpi"><option value="all" selected>Semua Tahun</option><option value="2030">2030</option><option value="2029">2029</option><option value="2028">2028</option><option value="2027">2027</option><option value="2026">2026</option><option value="2025">2025</option><option value="2024">2024</option><option value="2023">2023</option><option value="2022">2022</option><option value="2021">2021</option><option value="2020">2020</option></select>
        </div>
      </div>
      <div class="section-note"><i class="fa-solid fa-circle-info"></i> Actual diambil otomatis dari data Excel (YTD). Target dapat diubah di Settings.</div>
      <div class="kpi-sections" id="kpiSections"></div>
    </div>

    <!-- ====== REPORTS PAGE ====== -->
    <div id="page-reports" class="page">
      <div class="page-header">
        <h1>Reports</h1>
        <div class="header-actions">
          <select class="filter-select year-switch" id="yearSwitchRep"><option value="all" selected>Semua Tahun</option><option value="2030">2030</option><option value="2029">2029</option><option value="2028">2028</option><option value="2027">2027</option><option value="2026">2026</option><option value="2025">2025</option><option value="2024">2024</option><option value="2023">2023</option><option value="2022">2022</option><option value="2021">2021</option><option value="2020">2020</option></select>
        </div>
      </div>

      <div class="report-tabs">
        <button class="report-tab active" data-report="monthly">Monthly Report</button>
        <button class="report-tab" data-report="quarterly">Quarterly Report</button>
        <button class="report-tab" data-report="ytd">YTD Report</button>
      </div>

      <div class="report-content" id="report-monthly">
        <div class="report-header-bar">
          <h3 id="reportTitle">Performance Report – Ads Pilar</h3>
          <div class="export-btns">
            <button class="btn-export pdf" onclick="window.print()"><i class="fa-solid fa-file-pdf"></i> Print / PDF</button>
            <button class="btn-export excel" data-export="reportTable"><i class="fa-solid fa-file-excel"></i> Export CSV</button>
          </div>
        </div>
        <div class="table-card">
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr id="reportHead"></tr></thead>
              <tbody id="reportBody"></tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- ====== BRAND ACTIVATION OVERVIEW ====== -->
    <div id="page-brand-activation" class="page">
      <div class="page-header">
        <h1>Brand Activation Management <span class="data-badge"><i class="fa-solid fa-circle-check"></i> Data Excel 2026</span></h1>
      </div>
      <div class="cards-grid four-col">
        <div class="stat-card sm" style="--accent:#6366f1"><div class="stat-card-icon"><i class="fa-solid fa-star"></i></div><div class="stat-card-body"><div class="stat-label">Total KOL YTD</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Konten KOL</div></div></div>
        <div class="stat-card sm" style="--accent:#0ea5e9"><div class="stat-card-icon"><i class="fa-solid fa-calendar-check"></i></div><div class="stat-card-body"><div class="stat-label">Event YTD</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Aktivasi event</div></div></div>
        <div class="stat-card sm" style="--accent:#10b981"><div class="stat-card-icon"><i class="fa-solid fa-store"></i></div><div class="stat-card-body"><div class="stat-label">Sobiz Registrasi</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> YTD</div></div></div>
        <div class="stat-card sm" style="--accent:#f59e0b"><div class="stat-card-icon"><i class="fa-solid fa-heart-pulse"></i></div><div class="stat-card-body"><div class="stat-label">Brand Mention</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> YTD</div></div></div>
      </div>
      <div class="ba-welcome-card">
        <div class="ba-welcome-icon"><i class="fa-solid fa-rocket"></i></div>
        <div class="ba-welcome-content">
          <h2>Brand Activation Management</h2>
          <p>Kelola seluruh aktivitas brand activation — dari KOL, event, Sobiz, webinar, media engagement, hingga sentimen brand — dalam satu dashboard terintegrasi. Setiap menu memiliki form input dan tabel manajemen data tersimpan otomatis di browser.</p>
          <div class="ba-menu-pills">
            <span class="ba-pill" data-goto="ba-kol"><i class="fa-solid fa-star"></i> KOL Performance</span>
            <span class="ba-pill" data-goto="ba-event"><i class="fa-solid fa-calendar-check"></i> Event Activation</span>
            <span class="ba-pill" data-goto="ba-sobiz"><i class="fa-solid fa-store"></i> Sobiz Performance</span>
            <span class="ba-pill" data-goto="ba-webinar"><i class="fa-solid fa-video"></i> Webinar Online</span>
            <span class="ba-pill" data-goto="ba-media"><i class="fa-solid fa-newspaper"></i> Media Engagement</span>
            <span class="ba-pill" data-goto="ba-sentiment"><i class="fa-solid fa-heart-pulse"></i> Brand Sentiment</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ====== BA - KOL Performance ====== -->
    <div id="page-ba-kol" class="page">
      <div class="page-header"><h1>KOL Performance</h1></div>
      <div class="cards-grid four-col">
        <div class="stat-card sm" style="--accent:#6366f1"><div class="stat-card-icon"><i class="fa-solid fa-star"></i></div><div class="stat-card-body"><div class="stat-label">Total Konten KOL (YTD)</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#0ea5e9"><div class="stat-card-icon"><i class="fa-solid fa-eye"></i></div><div class="stat-card-body"><div class="stat-label">Total Impression</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#10b981"><div class="stat-card-icon"><i class="fa-solid fa-heart"></i></div><div class="stat-card-body"><div class="stat-label">Total Engagement</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#f59e0b"><div class="stat-card-icon"><i class="fa-solid fa-thumbs-up"></i></div><div class="stat-card-body"><div class="stat-label">Total Like</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
      </div>
      <div class="charts-row"><div class="chart-card" style="grid-column:1 / -1"><div class="chart-card-header"><div><h3>KOL Trend Bulanan 2026</h3><p>Impression, Engagement &amp; Like</p></div></div><div class="chart-wrap"><canvas id="kolChart"></canvas></div></div></div>

      <div class="ba-page-bar">
        <div class="kpi-section-title" style="margin:0"><i class="fa-solid fa-database"></i> Manajemen Data KOL (Tersimpan)</div>
        <div class="ba-input-actions">
          <input type="text" id="kolSearch" class="search-input" placeholder="Cari data...">
          <button class="btn-primary sm" id="btnInputKol"><i class="fa-solid fa-plus"></i> Input KOL</button>
          <button class="btn-secondary sm" data-ba-import="kol"><i class="fa-solid fa-file-excel"></i> Import Excel</button>
          <button class="btn-danger btn-sm" id="kolDeleteAll"><i class="fa-solid fa-trash"></i> Hapus Semua</button>
        </div>
      </div>
      <div class="ba-analytics-grid">
        <div class="ba-stat-card"><div class="ba-stat-label">Total Campaign</div><div class="ba-stat-value" id="kolTotalCampaign">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Total Impression</div><div class="ba-stat-value" id="kolTotalImpression">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Total Engagement</div><div class="ba-stat-value" id="kolTotalEngagement">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Avg Eng Rate</div><div class="ba-stat-value" id="kolAvgEngRate">0%</div></div>
      </div>
      <div class="table-card"><div class="table-wrap"><table class="data-table">
        <thead><tr><th>Campaign</th><th>KOL</th><th>Platform</th><th>Impression</th><th>Engagement</th><th>Like</th><th>ER%</th><th>Area</th><th>Bulan</th><th>Aksi</th></tr></thead>
        <tbody id="kolTableBody"></tbody>
      </table></div></div>
    </div>

    <!-- ====== BA - Event Activation ====== -->
    <div id="page-ba-event" class="page">
      <div class="page-header"><h1>Event Activation</h1></div>
      <div class="cards-grid four-col">
        <div class="stat-card sm" style="--accent:#0ea5e9"><div class="stat-card-icon"><i class="fa-solid fa-calendar-check"></i></div><div class="stat-card-body"><div class="stat-label">Total Event (YTD)</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#6366f1"><div class="stat-card-icon"><i class="fa-solid fa-users"></i></div><div class="stat-card-body"><div class="stat-label">Total Peserta</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#10b981"><div class="stat-card-icon"><i class="fa-solid fa-hand-point-up"></i></div><div class="stat-card-body"><div class="stat-label">LOP (Leads)</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#f59e0b"><div class="stat-card-icon"><i class="fa-solid fa-sack-dollar"></i></div><div class="stat-card-body"><div class="stat-label">Sales (PS)</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
      </div>
      <div class="charts-row"><div class="chart-card" style="grid-column:1 / -1"><div class="chart-card-header"><div><h3>Event Funnel Bulanan 2026</h3><p>Approach → Event → Peserta → LOP → Agree → PS</p></div></div><div class="chart-wrap"><canvas id="eventChart"></canvas></div></div></div>

      <div class="ba-page-bar">
        <div class="kpi-section-title" style="margin:0"><i class="fa-solid fa-database"></i> Manajemen Data Event (Tersimpan)</div>
        <div class="ba-input-actions">
          <input type="text" id="eventSearch" class="search-input" placeholder="Cari data...">
          <button class="btn-primary sm" id="btnInputEvent"><i class="fa-solid fa-plus"></i> Input Event</button>
          <button class="btn-secondary sm" data-ba-import="event"><i class="fa-solid fa-file-excel"></i> Import Excel</button>
          <button class="btn-danger btn-sm" id="eventDeleteAll"><i class="fa-solid fa-trash"></i> Hapus Semua</button>
        </div>
      </div>
      <div class="ba-analytics-grid">
        <div class="ba-stat-card"><div class="ba-stat-label">Total Event</div><div class="ba-stat-value" id="eventTotalCount">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Total Peserta</div><div class="ba-stat-value" id="eventTotalPeserta">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Total PS</div><div class="ba-stat-value" id="eventTotalPS">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Avg Close Rate</div><div class="ba-stat-value" id="eventAvgCloseRate">0%</div></div>
      </div>
      <div class="table-card"><div class="table-wrap"><table class="data-table">
        <thead><tr><th>Nama Event</th><th>Approach</th><th>Event</th><th>Peserta</th><th>LOP</th><th>Agree</th><th>PS</th><th>Close%</th><th>Area</th><th>Bulan</th><th>Aksi</th></tr></thead>
        <tbody id="eventTableBody"></tbody>
      </table></div></div>
    </div>

    <!-- ====== BA - Sobiz Performance ====== -->
    <div id="page-ba-sobiz" class="page">
      <div class="page-header"><h1>Sobiz Performance</h1></div>
      <div class="cards-grid four-col">
        <div class="stat-card sm" style="--accent:#10b981"><div class="stat-card-icon"><i class="fa-solid fa-store"></i></div><div class="stat-card-body"><div class="stat-label">Total Registrasi (YTD)</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#6366f1"><div class="stat-card-icon"><i class="fa-solid fa-handshake"></i></div><div class="stat-card-body"><div class="stat-label">Total Leads</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#f59e0b"><div class="stat-card-icon"><i class="fa-solid fa-thumbs-up"></i></div><div class="stat-card-body"><div class="stat-label">Total Agree</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#0ea5e9"><div class="stat-card-icon"><i class="fa-solid fa-sack-dollar"></i></div><div class="stat-card-body"><div class="stat-label">Total Sales (PS)</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
      </div>
      <div class="charts-row"><div class="chart-card" style="grid-column:1 / -1"><div class="chart-card-header"><div><h3>Sobiz Trend Bulanan 2026</h3><p>Registrasi, Leads, Agree &amp; PS</p></div></div><div class="chart-wrap"><canvas id="sobizChart"></canvas></div></div></div>

      <div class="ba-page-bar">
        <div class="kpi-section-title" style="margin:0"><i class="fa-solid fa-database"></i> Manajemen Data Sobiz (Tersimpan)</div>
        <div class="ba-input-actions">
          <input type="text" id="sobizSearch" class="search-input" placeholder="Cari data...">
          <button class="btn-primary sm" id="btnInputSobiz"><i class="fa-solid fa-plus"></i> Input Sobiz</button>
          <button class="btn-secondary sm" data-ba-import="sobiz"><i class="fa-solid fa-file-excel"></i> Import Excel</button>
          <button class="btn-danger btn-sm" id="sobizDeleteAll"><i class="fa-solid fa-trash"></i> Hapus Semua</button>
        </div>
      </div>
      <div class="ba-analytics-grid">
        <div class="ba-stat-card"><div class="ba-stat-label">Total Registrasi</div><div class="ba-stat-value" id="sobizTotalReg">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Total Leads</div><div class="ba-stat-value" id="sobizTotalLeads">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Total PS</div><div class="ba-stat-value" id="sobizTotalPS">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Avg Close Rate</div><div class="ba-stat-value" id="sobizAvgCloseRate">0%</div></div>
      </div>
      <div class="table-card"><div class="table-wrap"><table class="data-table">
        <thead><tr><th>Registrasi</th><th>Leads</th><th>Lead%</th><th>Agree</th><th>Agree%</th><th>PS</th><th>Close%</th><th>Bulan</th><th>Aksi</th></tr></thead>
        <tbody id="sobizTableBody"></tbody>
      </table></div></div>
    </div>

    <!-- ====== BA - Webinar Online ====== -->
    <div id="page-ba-webinar" class="page">
      <div class="page-header"><h1>Webinar Online</h1></div>
      <div class="cards-grid four-col">
        <div class="stat-card sm" style="--accent:#8b5cf6"><div class="stat-card-icon"><i class="fa-solid fa-video"></i></div><div class="stat-card-body"><div class="stat-label">Total Aktivasi (YTD)</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#6366f1"><div class="stat-card-icon"><i class="fa-solid fa-users"></i></div><div class="stat-card-body"><div class="stat-label">Total Peserta</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#0ea5e9"><div class="stat-card-icon"><i class="fa-solid fa-paper-plane"></i></div><div class="stat-card-body"><div class="stat-label">Total Blasting</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#10b981"><div class="stat-card-icon"><i class="fa-solid fa-user-plus"></i></div><div class="stat-card-body"><div class="stat-label">Leads dari Webinar</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
      </div>
      <div class="charts-row"><div class="chart-card" style="grid-column:1 / -1"><div class="chart-card-header"><div><h3>Webinar Trend Bulanan 2026</h3><p>Aktivasi, Peserta, Blasting &amp; Leads</p></div></div><div class="chart-wrap"><canvas id="webinarChart"></canvas></div></div></div>

      <div class="ba-page-bar">
        <div class="kpi-section-title" style="margin:0"><i class="fa-solid fa-database"></i> Manajemen Data Webinar (Tersimpan)</div>
        <div class="ba-input-actions">
          <input type="text" id="webinarSearch" class="search-input" placeholder="Cari data...">
          <button class="btn-primary sm" id="btnInputWebinar"><i class="fa-solid fa-plus"></i> Input Webinar</button>
          <button class="btn-secondary sm" data-ba-import="webinar"><i class="fa-solid fa-file-excel"></i> Import Excel</button>
          <button class="btn-danger btn-sm" id="webinarDeleteAll"><i class="fa-solid fa-trash"></i> Hapus Semua</button>
        </div>
      </div>
      <div class="ba-analytics-grid">
        <div class="ba-stat-card"><div class="ba-stat-label">Total Webinar</div><div class="ba-stat-value" id="webinarTotalCount">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Total Peserta</div><div class="ba-stat-value" id="webinarTotalPeserta">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Total Leads</div><div class="ba-stat-value" id="webinarTotalLeads">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Avg Sales Conv</div><div class="ba-stat-value" id="webinarAvgSalesConv">0%</div></div>
      </div>
      <div class="table-card"><div class="table-wrap"><table class="data-table">
        <thead><tr><th>Webinar</th><th>Aktivasi</th><th>Peserta</th><th>Att%</th><th>Blasting</th><th>Leads</th><th>Conv%</th><th>PS</th><th>Area</th><th>Bulan</th><th>Aksi</th></tr></thead>
        <tbody id="webinarTableBody"></tbody>
      </table></div></div>
    </div>

    <!-- ====== BA - Enterprise Media Engagement ====== -->
    <div id="page-ba-media" class="page">
      <div class="page-header"><h1>Enterprise Media Engagement</h1></div>
      <div class="cards-grid four-col">
        <div class="stat-card sm" style="--accent:#ef4444"><div class="stat-card-icon"><i class="fa-solid fa-newspaper"></i></div><div class="stat-card-body"><div class="stat-label">Total NR (YTD)</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#6366f1"><div class="stat-card-icon"><i class="fa-solid fa-tv"></i></div><div class="stat-card-body"><div class="stat-label">Portal Telerelease</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#0ea5e9"><div class="stat-card-icon"><i class="fa-solid fa-layer-group"></i></div><div class="stat-card-body"><div class="stat-label">Total Coverage</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#10b981"><div class="stat-card-icon"><i class="fa-solid fa-chart-simple"></i></div><div class="stat-card-body"><div class="stat-label">Rata-rata / Bulan</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Coverage</div></div></div>
      </div>
      <div class="charts-row"><div class="chart-card" style="grid-column:1 / -1"><div class="chart-card-header"><div><h3>Media Coverage Bulanan 2026</h3><p>NR &amp; Portal Telerelease</p></div></div><div class="chart-wrap"><canvas id="mediaChart"></canvas></div></div></div>

      <div class="ba-page-bar">
        <div class="kpi-section-title" style="margin:0"><i class="fa-solid fa-database"></i> Manajemen Data Media (Tersimpan)</div>
        <div class="ba-input-actions">
          <input type="text" id="mediaSearch" class="search-input" placeholder="Cari data...">
          <button class="btn-primary sm" id="btnInputMedia"><i class="fa-solid fa-plus"></i> Input Media</button>
          <button class="btn-secondary sm" data-ba-import="media"><i class="fa-solid fa-file-excel"></i> Import Excel</button>
          <button class="btn-danger btn-sm" id="mediaDeleteAll"><i class="fa-solid fa-trash"></i> Hapus Semua</button>
        </div>
      </div>
      <div class="ba-analytics-grid">
        <div class="ba-stat-card"><div class="ba-stat-label">Total NR</div><div class="ba-stat-value" id="mediaTotalNR">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Total Portal</div><div class="ba-stat-value" id="mediaTotalPortal">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Total Reach</div><div class="ba-stat-value" id="mediaTotalReach">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Avg Reach</div><div class="ba-stat-value" id="mediaAvgReach">0</div></div>
      </div>
      <div class="table-card"><div class="table-wrap"><table class="data-table">
        <thead><tr><th>NR</th><th>Portal</th><th>Reach</th><th>Area</th><th>Bulan</th><th>Aksi</th></tr></thead>
        <tbody id="mediaTableBody"></tbody>
      </table></div></div>
    </div>

    <!-- ====== BA - Brand Sentiment ====== -->
    <div id="page-ba-sentiment" class="page">
      <div class="page-header"><h1>Brand Sentiment</h1></div>
      <div class="cards-grid four-col">
        <div class="stat-card sm" style="--accent:#10b981"><div class="stat-card-icon"><i class="fa-solid fa-face-smile"></i></div><div class="stat-card-body"><div class="stat-label">Positif (YTD)</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#64748b"><div class="stat-card-icon"><i class="fa-solid fa-face-meh"></i></div><div class="stat-card-body"><div class="stat-label">Netral (YTD)</div><div class="stat-value small" data-target="0">0</div><div class="stat-change"><i class="fa-solid fa-minus"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#ef4444"><div class="stat-card-icon"><i class="fa-solid fa-face-frown"></i></div><div class="stat-card-body"><div class="stat-label">Negatif (YTD)</div><div class="stat-value small" data-target="0">0</div><div class="stat-change down"><i class="fa-solid fa-arrow-trend-down"></i> Excel 2026</div></div></div>
        <div class="stat-card sm" style="--accent:#6366f1"><div class="stat-card-icon"><i class="fa-solid fa-comments"></i></div><div class="stat-card-body"><div class="stat-label">Total Mention</div><div class="stat-value small" data-target="0">0</div><div class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> Excel 2026</div></div></div>
      </div>
      <div class="charts-row">
        <div class="chart-card"><div class="chart-card-header"><div><h3>Sentiment Share</h3><p>Positif / Netral / Negatif</p></div></div><div class="chart-wrap"><canvas id="sentimentPieChart"></canvas></div></div>
        <div class="chart-card"><div class="chart-card-header"><div><h3>Mention Trend Bulanan 2026</h3><p>Volume mention</p></div></div><div class="chart-wrap"><canvas id="sentimentChart"></canvas></div></div>
      </div>

      <div class="ba-page-bar">
        <div class="kpi-section-title" style="margin:0"><i class="fa-solid fa-database"></i> Manajemen Data Sentiment (Tersimpan)</div>
        <div class="ba-input-actions">
          <input type="text" id="sentimentSearch" class="search-input" placeholder="Cari data...">
          <button class="btn-primary sm" id="btnInputSentiment"><i class="fa-solid fa-plus"></i> Input Sentiment</button>
          <button class="btn-secondary sm" data-ba-import="sentiment"><i class="fa-solid fa-file-excel"></i> Import Excel</button>
          <button class="btn-danger btn-sm" id="sentimentDeleteAll"><i class="fa-solid fa-trash"></i> Hapus Semua</button>
        </div>
      </div>
      <div class="ba-analytics-grid">
        <div class="ba-stat-card"><div class="ba-stat-label">Total Mention</div><div class="ba-stat-value" id="sentimentTotalMention">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Positif %</div><div class="ba-stat-value" id="sentimentPositivePct">0%</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Netral %</div><div class="ba-stat-value" id="sentimentNeutralPct">0%</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Negatif %</div><div class="ba-stat-value" id="sentimentNegativePct">0%</div></div>
      </div>
      <div class="table-card"><div class="table-wrap"><table class="data-table">
        <thead><tr><th>Mention</th><th>Positif</th><th>Pos%</th><th>Netral</th><th>Net%</th><th>Negatif</th><th>Neg%</th><th>Area</th><th>Bulan</th><th>Aksi</th></tr></thead>
        <tbody id="sentimentTableBody"></tbody>
      </table></div></div>
    </div>

    <!-- ====== BA - Data Base Join ====== -->
    <div id="page-ba-joinx" class="page">
      <div class="page-header"><h1>Data Base Join</h1></div>
      <div class="ba-analytics-grid">
        <div class="ba-stat-card"><div class="ba-stat-label">Total Kegiatan</div><div class="ba-stat-value" id="joinxTotalCount">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Total Peserta</div><div class="ba-stat-value" id="joinxTotalPeserta">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Sudah Dipublikasikan</div><div class="ba-stat-value" id="joinxTotalPublished">0</div></div>
        <div class="ba-stat-card"><div class="ba-stat-label">Dalam Proses</div><div class="ba-stat-value" id="joinxTotalProses">0</div></div>
      </div>

      <div class="ba-page-bar">
        <div class="kpi-section-title" style="margin:0"><i class="fa-solid fa-database"></i> Manajemen Data Base Join (Tersimpan)</div>
        <div class="ba-input-actions">
          <input type="text" id="joinxSearch" class="search-input" placeholder="Cari data...">
          <button class="btn-primary sm" id="btnInputJoinx"><i class="fa-solid fa-plus"></i> Input Kegiatan</button>
          <button class="btn-secondary sm" data-ba-import="joinx"><i class="fa-solid fa-file-excel"></i> Import Excel</button>
          <button class="btn-danger btn-sm" id="joinxDeleteAll"><i class="fa-solid fa-trash"></i> Hapus Semua</button>
        </div>
      </div>

      <div class="table-card"><div class="table-wrap"><table class="data-table">
        <thead><tr>
          <th>Tanggal</th><th>Regional/Witel</th><th>Join</th><th>Sosmed</th><th>Tema</th>
          <th>Island</th><th>Produk Layanan</th><th>Index</th><th>Unit</th><th>Raw/Aset</th>
          <th>Status Publikasi</th><th>Tgl Posting</th><th>Peserta</th><th>Evident</th><th>Aksi</th>
        </tr></thead>
        <tbody id="joinxTableBody"></tbody>
      </table></div></div>
    </div>

    <!-- ====== DATA INPUT PAGE ====== -->
    <div id="page-data-input" class="page">
      <div class="page-header"><h1>Data Input</h1></div>
      <div class="input-tabs">
        <button class="input-tab active" data-input="excel">Upload Excel</button>
        <button class="input-tab" data-input="sosmed">Input Sosmed</button>
        <button class="input-tab" data-input="ads">Input Ads</button>
      </div>

      <div class="input-form-card" id="input-excel">
        <h3><i class="fa-solid fa-file-excel"></i> Upload &amp; Baca File Excel</h3>
        <div class="section-note"><i class="fa-solid fa-circle-info"></i> Upload file .xlsx Anda (mis. <strong>YTD SOSMED</strong> atau <strong>Data Pilar</strong>). File akan dibaca langsung di browser — semua sheet bisa dilihat tanpa upload ke server.</div>
        <div class="upload-zone" id="uploadZone">
          <i class="fa-solid fa-cloud-arrow-up"></i>
          <p>Drag &amp; Drop file Excel di sini</p>
          <span>atau klik untuk memilih file</span>
          <small>Mendukung: .xlsx, .xls, .csv</small>
          <input type="file" id="excelFileInput" accept=".xlsx,.xls,.csv" hidden>
        </div>
        <div id="excelPreviewArea"></div>
      </div>

      <div class="input-form-card hidden" id="input-sosmed">
        <h3><i class="fa-solid fa-share-nodes"></i> Input Data Social Media</h3>
        <div class="form-grid">
          <div class="form-group"><label>Tahun</label><select class="form-control" id="inSmYear"><option>2030</option><option>2029</option><option>2028</option><option>2027</option><option selected>2026</option><option>2025</option><option>2024</option><option>2023</option><option>2022</option><option>2021</option><option>2020</option></select></div>
          <div class="form-group"><label>Bulan</label><select class="form-control" id="inSmMonth"><option>Januari</option><option>Februari</option><option>Maret</option><option>April</option><option>Mei</option><option>Juni</option><option>Juli</option><option>Agustus</option><option>September</option><option>Oktober</option><option>November</option><option>Desember</option></select></div>
          <div class="form-group"><label>Area</label><select class="form-control" id="inSmArea"><option>Area 1</option><option>Area 2</option></select></div>
          <div class="form-group"><label>Platform</label><select class="form-control" id="inSmPlatform"><option>Instagram</option><option>Facebook</option><option>TikTok</option><option>Youtube</option><option>Twitter</option><option>Linkedin</option></select></div>
          <div class="form-group"><label>Followers</label><input type="number" class="form-control" id="inSmFoll" placeholder="12500"></div>
          <div class="form-group"><label>Total Post</label><input type="number" class="form-control" id="inSmPost" placeholder="48"></div>
          <div class="form-group"><label>Impression</label><input type="number" class="form-control" id="inSmImp" placeholder="284100"></div>
          <div class="form-group"><label>Engagement</label><input type="number" class="form-control" id="inSmEng" placeholder="4230"></div>
        </div>
        <button class="btn-primary" id="btnSaveSosmed"><i class="fa-solid fa-save"></i> Simpan Data</button>
        <div class="ba-page-bar" style="margin-top:24px">
          <div class="kpi-section-title" style="margin:0"><i class="fa-solid fa-database"></i> Data Sosmed Manual Tersimpan</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <select id="smFilterArea" class="filter-select" style="font-size:12px;padding:4px 8px"><option value="all">Semua Area</option><option>Area 1</option><option>Area 2</option></select>
          <select id="smFilterMonth" class="filter-select" style="font-size:12px;padding:4px 8px"><option value="all">Semua Bulan</option><option>Jan</option><option>Feb</option><option>Mar</option><option>Apr</option><option>Mei</option><option>Jun</option><option>Jul</option><option>Agu</option><option>Sep</option><option>Okt</option><option>Nov</option><option>Des</option></select>
          <input id="smFilterSearch" class="search-input" placeholder="Cari..." style="font-size:12px;padding:4px 8px;max-width:160px">
        </div>
          <button class="btn-danger btn-sm" id="smManualDeleteAll"><i class="fa-solid fa-trash"></i> Hapus Semua</button>
        </div>
        <div class="table-card"><div class="table-wrap"><table class="data-table">
          <thead><tr><th>Periode</th><th>Area</th><th>Platform</th><th>Followers</th><th>Post</th><th>Impression</th><th>Engagement</th><th>Aksi</th></tr></thead>
          <tbody id="smManualBody"></tbody>
        </table></div></div>
      </div>

      <div class="input-form-card hidden" id="input-ads">
        <h3><i class="fa-solid fa-rectangle-ad"></i> Input Data Ads</h3>
        <div class="form-grid">
          <div class="form-group"><label>Tahun</label><select class="form-control" id="inAdsYear"><option>2030</option><option>2029</option><option>2028</option><option>2027</option><option selected>2026</option><option>2025</option><option>2024</option><option>2023</option><option>2022</option><option>2021</option><option>2020</option></select></div>
          <div class="form-group"><label>Bulan</label><select class="form-control" id="inAdsMonth"><option>Januari</option><option>Februari</option><option>Maret</option><option>April</option><option>Mei</option><option>Juni</option><option>Juli</option><option>Agustus</option><option>September</option><option>Oktober</option><option>November</option><option>Desember</option></select></div>
          <div class="form-group"><label>Area</label><select class="form-control" id="inAdsArea"><option value="Area 1">Area 1</option><option value="Area 2">Area 2</option></select></div>
          <div class="form-group"><label>Impression</label><input type="number" class="form-control" id="inAdsImp" placeholder="2015763"></div>

          <div class="form-group"><label>Traffic (Click)</label><input type="number" class="form-control" id="inAdsTraffic" placeholder="24368"></div>
          <div class="form-group"><label>Leads</label><input type="number" class="form-control" id="inAdsLeads" placeholder="148"></div>
          <div class="form-group"><label>Valid Leads</label><input type="number" class="form-control" id="inAdsValid" placeholder="95"></div>
          <div class="form-group"><label>Verified Leads</label><input type="number" class="form-control" id="inAdsVerified" placeholder="47"></div>
          <div class="form-group"><label>Agree</label><input type="number" class="form-control" id="inAdsAgree" placeholder="45"></div>
          <div class="form-group"><label>Sales (PS)</label><input type="number" class="form-control" id="inAdsPS" placeholder="31"></div>
          <div class="form-group"><label>Total Spend (Rp)</label><input type="number" class="form-control" id="inAdsSpend" placeholder="11502373"></div>
        </div>
        <button class="btn-primary" id="btnSaveAds"><i class="fa-solid fa-save"></i> Simpan Data</button>
        <div class="ba-page-bar" style="margin-top:24px">
          <div class="kpi-section-title" style="margin:0"><i class="fa-solid fa-database"></i> Data Ads Manual Tersimpan</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <select id="adsFilterArea" class="filter-select" style="font-size:12px;padding:4px 8px"><option value="all">Semua Area</option><option>Area 1</option><option>Area 2</option></select>
          <select id="adsFilterMonth" class="filter-select" style="font-size:12px;padding:4px 8px"><option value="all">Semua Bulan</option><option>Jan</option><option>Feb</option><option>Mar</option><option>Apr</option><option>Mei</option><option>Jun</option><option>Jul</option><option>Agu</option><option>Sep</option><option>Okt</option><option>Nov</option><option>Des</option></select>
          <input id="adsFilterSearch" class="search-input" placeholder="Cari..." style="font-size:12px;padding:4px 8px;max-width:160px">
        </div>
          <button class="btn-danger btn-sm" id="adsManualDeleteAll"><i class="fa-solid fa-trash"></i> Hapus Semua</button>
        </div>
        <div class="table-card"><div class="table-wrap"><table class="data-table">
          <thead><tr><th>Periode</th><th>Area</th><th>Impression</th><th>Traffic</th><th>Leads</th><th>Valid</th><th>Agree</th><th>PS</th><th>Spend</th><th>Aksi</th></tr></thead>
          <tbody id="adsManualBody"></tbody>
        </table></div></div>
      </div>
    </div>

    <!-- ====== SETTINGS PAGE ====== -->
    <div id="page-settings" class="page">
      <div class="page-header"><h1>Settings</h1></div>
      <div class="settings-grid">
        <div class="settings-card">
          <div class="settings-icon"><i class="fa-solid fa-users-gear"></i></div>
          <h3>User Management</h3>
          <p>Kelola akses pengguna dan permission role.</p>
          <div class="settings-list">
            <div class="settings-item"><span><i class="fa-solid fa-circle-user"></i> Admin DMO</span><span class="badge-role admin">Super Admin</span></div>
            <div class="settings-item"><span><i class="fa-solid fa-circle-user"></i> Tim Area 1</span><span class="badge-role editor">Editor</span></div>
            <div class="settings-item"><span><i class="fa-solid fa-circle-user"></i> Tim Area 2</span><span class="badge-role viewer">Editor</span></div>
          </div>
          <button class="btn-primary sm" onclick="DMO.toast('Fitur User Management','info')"><i class="fa-solid fa-plus"></i> Add User</button>
        </div>
        <div class="settings-card">
          <div class="settings-icon"><i class="fa-solid fa-map-location-dot"></i></div>
          <h3>Area Management</h3>
          <p>Kelola area dan wilayah monitoring TREG 3.</p>
          <div class="settings-list">
            <div class="settings-item"><span><i class="fa-solid fa-location-dot"></i> Area 1 – Jateng DIY</span><span class="status-dot green"></span></div>
            <div class="settings-item"><span><i class="fa-solid fa-location-dot"></i> Area 2 – JBN</span><span class="status-dot green"></span></div>
          </div>
          <button class="btn-primary sm" onclick="DMO.toast('Fitur Add Area','info')"><i class="fa-solid fa-plus"></i> Add Area</button>
        </div>
        <div class="settings-card">
          <div class="settings-icon"><i class="fa-solid fa-bullseye"></i></div>
          <h3>Target KPI</h3>
          <p>Ubah target KPI yang dipakai di halaman KPI Monitoring.</p>
          <div class="settings-list">
            <div class="settings-item"><span><i class="fa-solid fa-user-plus"></i> Target Leads (YTD)</span><input type="number" class="form-control" style="width:110px" id="tgtLeads" value="3000"></div>
            <div class="settings-item"><span><i class="fa-solid fa-sack-dollar"></i> Target Sales (YTD)</span><input type="number" class="form-control" style="width:110px" id="tgtSales" value="250"></div>
            <div class="settings-item"><span><i class="fa-solid fa-users"></i> Target Followers</span><input type="number" class="form-control" style="width:110px" id="tgtFollowers" value="50000"></div>
            <div class="settings-item"><span><i class="fa-solid fa-heart"></i> Target Engagement</span><input type="number" class="form-control" style="width:110px" id="tgtEngagement" value="200000"></div>
          </div>
          <button class="btn-primary sm" id="btnSaveTargets"><i class="fa-solid fa-save"></i> Simpan Target</button>
        </div>
        <div class="settings-card">
          <div class="settings-icon"><i class="fa-solid fa-share-nodes"></i></div>
          <h3>Platform Management</h3>
          <p>Kelola platform social media yang dimonitor.</p>
          <div class="settings-list">
            <div class="settings-item"><span><i class="fa-brands fa-instagram" style="color:#e1306c"></i> Instagram</span><label class="toggle-switch"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
            <div class="settings-item"><span><i class="fa-brands fa-facebook" style="color:#1877f2"></i> Facebook</span><label class="toggle-switch"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
            <div class="settings-item"><span><i class="fa-brands fa-tiktok"></i> TikTok</span><label class="toggle-switch"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
            <div class="settings-item"><span><i class="fa-brands fa-youtube" style="color:#ff0000"></i> YouTube</span><label class="toggle-switch"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
            <div class="settings-item"><span><i class="fa-brands fa-x-twitter"></i> Twitter / X</span><label class="toggle-switch"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
            <div class="settings-item"><span><i class="fa-brands fa-linkedin" style="color:#0077b5"></i> LinkedIn</span><label class="toggle-switch"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
          </div>
        </div>
        <div class="settings-card">
          <div class="settings-icon"><i class="fa-solid fa-database"></i></div>
          <h3>Manajemen Data Tersimpan</h3>
          <p>Reset seluruh data input manual (KOL, Event, Sobiz, dll) yang tersimpan di browser ini.</p>
          <div class="settings-list">
            <div class="settings-item"><span><i class="fa-solid fa-floppy-disk"></i> Penyimpanan lokal</span><span class="badge-role editor" id="storageStat">0 record</span></div>
          </div>
          <button class="btn-danger btn-sm" id="btnResetAll"><i class="fa-solid fa-trash"></i> Reset Semua Data Manual</button>
        </div>
      </div>
    </div>

  </main>
</div>

<!-- ============ BRAND ACTIVATION INPUT MODALS ============ -->

<!-- KOL Modal -->
<div class="modal" id="modalKolInput">
  <div class="modal-content">
    <div class="modal-header">
      <h2><i class="fa-solid fa-bullhorn"></i> Input Data KOL / Influencer</h2>
      <button type="button" class="modal-close"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <form class="modal-form" id="formKolInput">
      <div class="form-group-row">
        <div class="form-group"><label>Nama Campaign</label><input type="text" id="kolCampaignName" required placeholder="cth: Campaign Ramadhan"></div>
        <div class="form-group"><label>Nama KOL</label><input type="text" id="kolName" required placeholder="cth: @influencer"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Platform</label><select id="kolPlatform"><option>Instagram</option><option>TikTok</option><option>Youtube</option><option>Facebook</option><option>Twitter/X</option></select></div>
        <div class="form-group"><label>Impression</label><input type="number" id="kolImpression" required min="0" placeholder="0"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Engagement</label><input type="number" id="kolEngagement" required min="0" placeholder="0"></div>
        <div class="form-group"><label>Like</label><input type="number" id="kolLikes" required min="0" placeholder="0"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Area</label><select id="kolArea"><option>Area 1 (Jateng DIY)</option><option>Area 2 (JBN)</option></select></div>
        <div class="form-group"><label>Bulan</label><select id="kolMonth"><option>Jan</option><option>Feb</option><option>Mar</option><option>Apr</option><option>Mei</option><option>Jun</option><option>Jul</option><option>Agu</option><option>Sep</option><option>Okt</option><option>Nov</option><option>Des</option></select></div>
        <div class="form-group"><label>Tahun</label><select id="kolYear"><option>2030</option><option>2029</option><option>2028</option><option>2027</option><option selected>2026</option><option>2025</option><option>2024</option><option>2023</option><option>2022</option><option>2021</option><option>2020</option></select></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn-secondary modal-close-btn">Batal</button>
        <button type="submit" class="btn-primary"><i class="fa-solid fa-save"></i> Simpan Data</button>
      </div>
    </form>
  </div>
</div>

<!-- Event Modal -->
<div class="modal" id="modalEventInput">
  <div class="modal-content">
    <div class="modal-header">
      <h2><i class="fa-solid fa-calendar-star"></i> Input Data Event</h2>
      <button type="button" class="modal-close"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <form class="modal-form" id="formEventInput">
      <div class="form-group-row full">
        <div class="form-group"><label>Nama Event</label><input type="text" id="eventName" required placeholder="cth: Gathering Pelanggan"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Approach</label><input type="number" id="eventApproach" required min="1" placeholder="0"></div>
        <div class="form-group"><label>Jumlah Event</label><input type="number" id="eventCount" required min="1" placeholder="0"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Peserta</label><input type="number" id="eventPeserta" required min="1" placeholder="0"></div>
        <div class="form-group"><label>LOP</label><input type="number" id="eventLOP" required min="1" placeholder="0"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Agree</label><input type="number" id="eventAgree" required min="1" placeholder="0"></div>
        <div class="form-group"><label>PS</label><input type="number" id="eventPS" required min="0" placeholder="0"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Area</label><select id="eventArea"><option>Area 1 (Jateng DIY)</option><option>Area 2 (JBN)</option></select></div>
        <div class="form-group"><label>Bulan</label><select id="eventMonth"><option>Jan</option><option>Feb</option><option>Mar</option><option>Apr</option><option>Mei</option><option>Jun</option><option>Jul</option><option>Agu</option><option>Sep</option><option>Okt</option><option>Nov</option><option>Des</option></select></div>
        <div class="form-group"><label>Tahun</label><select id="eventYear"><option>2030</option><option>2029</option><option>2028</option><option>2027</option><option selected>2026</option><option>2025</option><option>2024</option><option>2023</option><option>2022</option><option>2021</option><option>2020</option></select></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn-secondary modal-close-btn">Batal</button>
        <button type="submit" class="btn-primary"><i class="fa-solid fa-save"></i> Simpan Data</button>
      </div>
    </form>
  </div>
</div>

<!-- Sobiz Modal -->
<div class="modal" id="modalSobizInput">
  <div class="modal-content">
    <div class="modal-header">
      <h2><i class="fa-solid fa-store"></i> Input Data Sobiz</h2>
      <button type="button" class="modal-close"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <form class="modal-form" id="formSobizInput">
      <div class="form-group-row">
        <div class="form-group"><label>Registrasi</label><input type="number" id="sobizReg" required min="1" placeholder="0"></div>
        <div class="form-group"><label>Leads</label><input type="number" id="sobizLeads" required min="1" placeholder="0"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Agree</label><input type="number" id="sobizAgree" required min="1" placeholder="0"></div>
        <div class="form-group"><label>PS</label><input type="number" id="sobizPS" required min="0" placeholder="0"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Bulan</label><select id="sobizMonth"><option>Jan</option><option>Feb</option><option>Mar</option><option>Apr</option><option>Mei</option><option>Jun</option><option>Jul</option><option>Agu</option><option>Sep</option><option>Okt</option><option>Nov</option><option>Des</option></select></div>
        <div class="form-group"><label>Tahun</label><select id="sobizYear"><option>2030</option><option>2029</option><option>2028</option><option>2027</option><option selected>2026</option><option>2025</option><option>2024</option><option>2023</option><option>2022</option><option>2021</option><option>2020</option></select></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn-secondary modal-close-btn">Batal</button>
        <button type="submit" class="btn-primary"><i class="fa-solid fa-save"></i> Simpan Data</button>
      </div>
    </form>
  </div>
</div>

<!-- Webinar Modal -->
<div class="modal" id="modalWebinarInput">
  <div class="modal-content">
    <div class="modal-header">
      <h2><i class="fa-solid fa-video"></i> Input Data Webinar</h2>
      <button type="button" class="modal-close"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <form class="modal-form" id="formWebinarInput">
      <div class="form-group-row full">
        <div class="form-group"><label>Nama Webinar</label><input type="text" id="webinarName" required placeholder="cth: Webinar Digital Marketing"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Aktivasi</label><input type="number" id="webinarAktivasi" required min="1" placeholder="0"></div>
        <div class="form-group"><label>Peserta</label><input type="number" id="webinarPeserta" required min="1" placeholder="0"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Blasting</label><input type="number" id="webinarBlasting" required min="0" placeholder="0"></div>
        <div class="form-group"><label>Leads</label><input type="number" id="webinarLeads" required min="1" placeholder="0"></div>
      </div>
      <div class="form-group-row full">
        <div class="form-group"><label>PS</label><input type="number" id="webinarPS" required min="0" placeholder="0"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Area</label><select id="webinarArea"><option>Area 1 (Jateng DIY)</option><option>Area 2 (JBN)</option></select></div>
        <div class="form-group"><label>Bulan</label><select id="webinarMonth"><option>Jan</option><option>Feb</option><option>Mar</option><option>Apr</option><option>Mei</option><option>Jun</option><option>Jul</option><option>Agu</option><option>Sep</option><option>Okt</option><option>Nov</option><option>Des</option></select></div>
        <div class="form-group"><label>Tahun</label><select id="webinarYear"><option>2030</option><option>2029</option><option>2028</option><option>2027</option><option selected>2026</option><option>2025</option><option>2024</option><option>2023</option><option>2022</option><option>2021</option><option>2020</option></select></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn-secondary modal-close-btn">Batal</button>
        <button type="submit" class="btn-primary"><i class="fa-solid fa-save"></i> Simpan Data</button>
      </div>
    </form>
  </div>
</div>

<!-- Media Modal -->
<div class="modal" id="modalMediaInput">
  <div class="modal-content">
    <div class="modal-header">
      <h2><i class="fa-solid fa-newspaper"></i> Input Data Media / Enterprise</h2>
      <button type="button" class="modal-close"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <form class="modal-form" id="formMediaInput">
      <div class="form-group-row">
        <div class="form-group"><label>News Release (NR)</label><input type="number" id="mediaNR" required min="0" placeholder="0"></div>
        <div class="form-group"><label>Portal</label><input type="number" id="mediaPortal" required min="0" placeholder="0"></div>
      </div>
      <div class="form-group-row full">
        <div class="form-group"><label>Reach</label><input type="number" id="mediaReach" required min="0" placeholder="0"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Area</label><select id="mediaArea"><option>Area 1 (Jateng DIY)</option><option>Area 2 (JBN)</option></select></div>
        <div class="form-group"><label>Bulan</label><select id="mediaMonth"><option>Jan</option><option>Feb</option><option>Mar</option><option>Apr</option><option>Mei</option><option>Jun</option><option>Jul</option><option>Agu</option><option>Sep</option><option>Okt</option><option>Nov</option><option>Des</option></select></div>
        <div class="form-group"><label>Tahun</label><select id="mediaYear"><option>2030</option><option>2029</option><option>2028</option><option>2027</option><option selected>2026</option><option>2025</option><option>2024</option><option>2023</option><option>2022</option><option>2021</option><option>2020</option></select></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn-secondary modal-close-btn">Batal</button>
        <button type="submit" class="btn-primary"><i class="fa-solid fa-save"></i> Simpan Data</button>
      </div>
    </form>
  </div>
</div>

<!-- Sentiment Modal -->
<div class="modal" id="modalSentimentInput">
  <div class="modal-content">
    <div class="modal-header">
      <h2><i class="fa-solid fa-face-smile"></i> Input Data Sentiment</h2>
      <button type="button" class="modal-close"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <form class="modal-form" id="formSentimentInput">
      <div class="form-group-row">
        <div class="form-group"><label>Total Mention</label><input type="number" id="sentimentMention" required min="1" placeholder="0"></div>
        <div class="form-group"><label>Positif</label><input type="number" id="sentimentPositive" required min="0" placeholder="0"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Negatif</label><input type="number" id="sentimentNegative" required min="0" placeholder="0"></div>
        <div class="form-group"><label>Netral</label><input type="number" id="sentimentNeutral" required min="0" placeholder="0"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Area</label><select id="sentimentArea"><option>Area 1 (Jateng DIY)</option><option>Area 2 (JBN)</option></select></div>
        <div class="form-group"><label>Bulan</label><select id="sentimentMonth"><option>Jan</option><option>Feb</option><option>Mar</option><option>Apr</option><option>Mei</option><option>Jun</option><option>Jul</option><option>Agu</option><option>Sep</option><option>Okt</option><option>Nov</option><option>Des</option></select></div>
        <div class="form-group"><label>Tahun</label><select id="sentimentYear"><option>2030</option><option>2029</option><option>2028</option><option>2027</option><option selected>2026</option><option>2025</option><option>2024</option><option>2023</option><option>2022</option><option>2021</option><option>2020</option></select></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn-secondary modal-close-btn">Batal</button>
        <button type="submit" class="btn-primary"><i class="fa-solid fa-save"></i> Simpan Data</button>
      </div>
    </form>
  </div>
</div>

<!-- Joinx Modal -->
<div class="modal" id="modalJoinxInput">
  <div class="modal-content">
    <div class="modal-header">
      <h2><i class="fa-solid fa-database"></i> Input Data Base Join</h2>
      <button type="button" class="modal-close"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <form class="modal-form" id="formJoinxInput">
      <div class="form-group-row">
        <div class="form-group"><label>Tanggal</label><input type="date" id="joinxTanggal" required></div>
        <div class="form-group"><label>Regional / Witel</label><select id="joinxWitel">
          <option value="">— Pilih —</option>
          <option>Indibiz JBN</option><option>Indibiz Suramadu</option><option>Indibiz Jatim Barat</option>
          <option>Indibiz Jatim Timur</option><option>Indibiz Bali</option><option>Indibiz Nusra</option>
          <option>Indibiz Jateng DIY</option>
        </select></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Join</label><select id="joinxJoin">
          <option value="">— Pilih —</option>
          <option>Join Yuk</option><option>Join Insight</option><option>Join Onthespot</option>
          <option>Join Talk/Jejak Kreatif</option><option>Media Engagement</option><option>Collaboration Community</option>
          <option>Tips Insight Ramadhan</option><option>Recap Event</option><option>Media External</option>
          <option>Official Account/Media Partner</option>
        </select></div>
        <div class="form-group"><label>Sosial Media</label><select id="joinxSosmed">
          <option value="">— Pilih —</option>
          <option>Instagram</option><option>Twitter</option><option>Youtube</option><option>TikTok</option>
          <option>Semua</option><option>Portal Berita</option><option>Instagram &amp; Youtube</option>
          <option>Official Account</option><option>Instagram &amp; Twitter</option>
        </select></div>
      </div>
      <div class="form-group-row full">
        <div class="form-group"><label>Tema</label><input type="text" id="joinxTema" placeholder="cth: Promo Ramadhan UMKM"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Island</label><select id="joinxIsland">
          <option value="">— Pilih —</option>
          <option>Indibiz Sekolah</option><option>Indibiz Ruko</option><option>Indibiz Hotel</option>
          <option>Indibiz Multifinance</option><option>Indibiz Health</option><option>Indibiz Ekspedisi</option>
          <option>Indibiz Energi</option><option>Indibiz Agri</option><option>Indibiz Property</option>
          <option>Indibiz Manufaktur</option><option>Indibiz Media &amp; Komunikasi</option>
        </select></div>
        <div class="form-group"><label>Produk Layanan</label><select id="joinxProduk">
          <option value="">— Pilih —</option>
          <option>HSI B2B</option><option>WMS</option><option>ASTINET</option><option>METRO E</option>
          <option>PRODIGI</option><option>DATA CENTER</option><option>IP TRANSIT</option><option>COLOCATION</option>
        </select></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Index</label><select id="joinxIndex">
          <option value="">— Pilih —</option>
          <option>REMAC</option><option>REACH</option><option>RECAP</option><option>REACT</option>
        </select></div>
        <div class="form-group"><label>Unit</label><select id="joinxUnit">
          <option value="">— Pilih —</option>
          <option>BS</option><option>GOV</option><option>Enterprise</option>
        </select></div>
      </div>
      <div class="form-group-row full">
        <div class="form-group"><label>Raw / Aset <span style="font-weight:400;color:#94a3b8;font-size:11px">(link/keterangan)</span></label><input type="text" id="joinxRaw" placeholder="cth: link Google Drive aset mentah"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Status Publikasi</label><select id="joinxStatus">
          <option>Baru</option><option>Dalam Proses</option><option>Dalam Peninjauan</option>
          <option>Dipublikasikan</option><option>Ditangguhkan</option><option>Dijeda</option>
        </select></div>
        <div class="form-group"><label>Tanggal Posting</label><input type="date" id="joinxTglPosting"></div>
      </div>
      <div class="form-group-row">
        <div class="form-group"><label>Jumlah Peserta</label><input type="number" id="joinxPeserta" min="0" placeholder="0"></div>
        <div class="form-group"><label>Evident <span style="font-weight:400;color:#94a3b8;font-size:11px">(link bukti)</span></label><input type="text" id="joinxEvident" placeholder="cth: link postingan / dokumentasi"></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn-secondary modal-close-btn">Batal</button>
        <button type="submit" class="btn-primary"><i class="fa-solid fa-save"></i> Simpan Data</button>
      </div>
    </form>
  </div>
</div>

<!-- Import Excel Modal (shared oleh semua sub-menu Brand Activation) -->
<div class="modal" id="modalBaExcelImport">
  <div class="modal-content" style="max-width:820px">
    <div class="modal-header">
      <h2><i class="fa-solid fa-file-excel"></i> Import Excel — <span id="baExcelImportTitle"></span></h2>
      <button type="button" class="modal-close"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div style="padding:0 24px 8px">
      <div class="section-note"><i class="fa-solid fa-circle-info"></i> Baris pertama file harus berisi nama kolom (header). Kolom boleh urutan bebas — sistem mencocokkan otomatis dari nama headernya. Belum punya file? Klik Download Template dulu.</div>
      <div style="display:flex;gap:8px;margin:12px 0;flex-wrap:wrap">
        <button type="button" class="btn-secondary sm" id="baExcelDownloadTemplate"><i class="fa-solid fa-download"></i> Download Template</button>
        <button type="button" class="btn-secondary sm" id="baExcelPickFile"><i class="fa-solid fa-upload"></i> Pilih File Excel</button>
        <input type="file" id="baExcelFileInput" accept=".xlsx,.xls,.csv" hidden>
      </div>
      <div id="baExcelImportPreview"></div>
    </div>
    <div class="form-actions">
      <button type="button" class="btn-secondary modal-close-btn">Batal</button>
      <button type="button" class="btn-primary" id="baExcelImportConfirm" disabled><i class="fa-solid fa-check"></i> Import <span id="baExcelImportCount">0</span> Data</button>
    </div>
  </div>
</div>

<!-- Overlays -->
<div class="modal-overlay" id="modalOverlay"></div>
<div class="sidebar-overlay" id="sidebarOverlay"></div>

<!-- Scripts -->
<script>
// Data analitik Sosmed DMO — DIKOSONGKAN (template).
// Semua angka (ads, sosmed, brand activation) akan tampil 0 sampai diisi.
// Data brand activation & KPI lainnya tersimpan di localStorage saat kamu input lewat aplikasi.
window.DMO_DATA = {};

<\/script>
<script>
/* ========================================
   NEXUS - Digital Marketing Dashboard
   JavaScript
======================================== */

/* ---- DOM Ready ---- */
document.addEventListener('DOMContentLoaded', () => { try {
  initLoader();
  initClock();
  initSidebar();
  initNavigation();
  initDarkMode();
  initCounters();
  initReportTabs();
  initInputTabs();
  initBrandActivationInput();
  
  // Charts init after page loads
  setTimeout(() => { try {
    initOverviewCharts();
    initSocialMediaCharts();
    initAdsCharts();
    initAreaCharts();
    initSparklines();
  } catch(e){ console.error('[sosmed] chart init:',e); } }, 200);
} catch(e) { console.error('[sosmed] init error:',e); var l=document.getElementById('loader'); if(l)l.remove(); } });

/* ---- Loader ---- */
function initLoader() {
  const loader = document.getElementById('loader');
  if(!loader) return;
  setTimeout(() => {
    loader.classList.add('hide');
    setTimeout(() => loader.remove(), 600);
  }, 2200);
}

/* ---- Clock ---- */
function initClock() {
  const el = document.getElementById('headerClock');
  const update = () => {
    const now = new Date();
    el.textContent = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };
  update();
  setInterval(update, 1000);
}

/* ---- Sidebar ---- */
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const mainWrapper = document.getElementById('mainWrapper');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const mobileSidebarToggle = document.getElementById('mobileSidebarToggle');
  const overlay = document.getElementById('sidebarOverlay');

  // Desktop collapse
  sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    mainWrapper.classList.toggle('collapsed');
  });

  // Mobile open
  mobileSidebarToggle.addEventListener('click', () => {
    sidebar.classList.add('mobile-open');
    overlay.classList.add('show');
  });

  // Close on overlay
  overlay.addEventListener('click', () => {
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('show');
  });

  // Collapsible nav groups
  document.querySelectorAll('.nav-parent').forEach(parent => {
    parent.addEventListener('click', (e) => {
      e.preventDefault();
      const group = parent.closest('.nav-group');
      const wasOpen = group.classList.contains('open');
      document.querySelectorAll('.nav-group').forEach(g => g.classList.remove('open'));
      if (!wasOpen) group.classList.add('open');
    });
  });
}

/* ---- Navigation ---- */
const pageTitles = {
  'overview': 'Overview',
  'social-media': 'Social Media',
  'sm-kpi': 'KPI Social Media',
  'ads': 'Ads / Pilar',
  'brand-activation': 'Brand Activation Management',
  'ba-kol': 'KOL Performance',
  'ba-event': 'Event Activation',
  'ba-sobiz': 'Sobiz Performance',
  'ba-webinar': 'Webinar Online',
  'ba-media': 'Enterprise Media Engagement',
  'ba-sentiment': 'Brand Sentiment',
  'ba-joinx': 'Data Base Join',
  'ba-input-kol': 'Input KOL Performance',
  'ba-input-event': 'Input Event Activation',
  'ba-input-sobiz': 'Input Sobiz Performance',
  'ba-input-webinar': 'Input Webinar Online',
  'ba-input-media': 'Input Media Engagement',
  'ba-input-sentiment': 'Input Brand Sentiment',
  'area-comparison': 'Area Comparison',
  'kpi': 'KPI Monitoring',
  'reports': 'Reports',
  'data-input': 'Data Input',
  'settings': 'Settings',
};

// Pages that map to actual HTML pages
const pageMap = {
  'social-media': 'social-media',
  'sm-kpi': 'kpi',
  'ads': 'ads',
  'brand-activation': 'brand-activation',
  'ba-kol': 'ba-kol',
  'ba-event': 'ba-event',
  'ba-sobiz': 'ba-sobiz',
  'ba-webinar': 'ba-webinar',
  'ba-media': 'ba-media',
  'ba-sentiment': 'ba-sentiment',
  'ba-joinx': 'ba-joinx',
  'ba-input-kol': 'ba-input-kol',
  'ba-input-event': 'ba-input-event',
  'ba-input-sobiz': 'ba-input-sobiz',
  'ba-input-webinar': 'ba-input-webinar',
  'ba-input-media': 'ba-input-media',
  'ba-input-sentiment': 'ba-input-sentiment',
};

function initNavigation() {
  const allNavItems = document.querySelectorAll('[data-page]');
  const pageTitle = document.getElementById('pageTitle');
  
  allNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
      if (item.classList.contains('nav-parent')) return; // handled separately
      e.preventDefault();

      const targetPage = item.getAttribute('data-page');
      const actualPage = pageMap[targetPage] || targetPage;

      // Hide all pages
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      // Show target
      const el = document.getElementById(\`page-\${actualPage}\`);
      if (el) el.classList.add('active');

      // Update title
      pageTitle.textContent = pageTitles[targetPage] || targetPage;

      // Update active nav
      document.querySelectorAll('.nav-item, .nav-child').forEach(n => n.classList.remove('active'));
      item.classList.add('active');

      // Auto-open parent group
      const parent = item.closest('.nav-group');
      if (parent) {
        document.querySelectorAll('.nav-group').forEach(g => g.classList.remove('open'));
        parent.classList.add('open');
      }

      // Animate counters in new page
      animateCounters(el);

      // Mobile: close sidebar
      document.getElementById('sidebar').classList.remove('mobile-open');
      document.getElementById('sidebarOverlay').classList.remove('show');

      // Re-render data-driven page so charts/cards are up to date
      if (window.DMO && typeof window.DMO.renderPage === 'function') {
        window.DMO.renderPage(actualPage);
      }

      // Re-render charts if needed
      window.dispatchEvent(new Event('resize'));
    });
  });
}

/* ---- Dark Mode ---- */
function initDarkMode() {
  const btn = document.getElementById('darkModeToggle');
  const icon = btn.querySelector('i');
  
  const saved = localStorage.getItem('nexus-theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    icon.className = 'fa-solid fa-sun';
  }

  btn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      icon.className = 'fa-solid fa-moon';
      localStorage.setItem('nexus-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      icon.className = 'fa-solid fa-sun';
      localStorage.setItem('nexus-theme', 'dark');
    }
    // Refresh charts with new colors
    setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
  });
}

/* ---- Animated Counters ---- */
function initCounters() {
  const page = document.getElementById('page-overview');
  animateCounters(page);
}

function animateCounters(container) {
  if (!container) return;
  // No animation: show the final value immediately.
  container.querySelectorAll('.stat-value[data-target]').forEach(el => {
    const target = parseInt(el.getAttribute('data-target')) || 0;
    const prefix = el.getAttribute('data-prefix') || '';
    el.textContent = prefix + (prefix ? ' ' : '') + target.toLocaleString('id-ID');
  });
}

/* ---- Chart Helpers ---- */
function getCSS(varName) {
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
}

function isDark() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function gridColor() { return isDark() ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.05)'; }
function textColor() { return isDark() ? '#64748b' : '#94a3b8'; }

const baseChartOptions = () => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: isDark() ? '#1e293b' : '#fff',
      titleColor: isDark() ? '#e2e8f0' : '#0f172a',
      bodyColor: isDark() ? '#94a3b8' : '#475569',
      borderColor: isDark() ? '#334155' : '#e2e8f0',
      borderWidth: 1,
      padding: 10,
      cornerRadius: 8,
    }
  },
  scales: {
    x: {
      grid: { color: gridColor(), drawBorder: false },
      ticks: { color: textColor(), font: { family: 'DM Sans', size: 11 } }
    },
    y: {
      grid: { color: gridColor(), drawBorder: false },
      ticks: { color: textColor(), font: { family: 'DM Sans', size: 11 } }
    }
  }
});

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const months6 = months.slice(0, 6);

let chartsInstances = {}; window.chartsInstances = chartsInstances;

function safeChart(id, config) {
  const canvas = document.getElementById(id);
  if (!canvas) return null;
  if (chartsInstances[id]) { chartsInstances[id].destroy(); }
  chartsInstances[id] = new Chart(canvas, config);
  return chartsInstances[id];
}

/* ---- Overview Charts ----
   NOTE: These only create empty/placeholder Chart.js instances so the
   canvases have something to attach to before real data is ready.
   No fake/hardcoded business numbers are used here — every value is 0
   and gets fully overwritten by renderOverview()/renderAds()/
   renderSocialMedia()/renderArea() with real data right after init(). */
function initOverviewCharts() {
  // Monthly Trend
  safeChart('trendChart', {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        {
          label: 'Impression (K)',
          data: new Array(12).fill(0),
          borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.08)',
          tension: 0.4, fill: true, pointRadius: 3, pointBackgroundColor: '#6366f1'
        },
        {
          label: 'Leads',
          data: new Array(12).fill(0),
          borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.08)',
          tension: 0.4, fill: true, pointRadius: 3, pointBackgroundColor: '#10b981'
        },
        {
          label: 'Sales',
          data: new Array(12).fill(0),
          borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.08)',
          tension: 0.4, fill: true, pointRadius: 3, pointBackgroundColor: '#f59e0b'
        }
      ]
    },
    options: { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: { display: true, position: 'top', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true, pointStyleWidth: 8 } } } }
  });

  // Platform Pie
  safeChart('platformChart', {
    type: 'doughnut',
    data: {
      labels: ['Instagram', 'Facebook', 'TikTok', 'YouTube', 'LinkedIn'],
      datasets: [{
        data: [0, 0, 0, 0, 0],
        backgroundColor: ['#e1306c', '#1877f2', '#010101', '#ff0000', '#0077b5'],
        borderWidth: 0, hoverOffset: 6
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: { position: 'right', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true } },
        tooltip: baseChartOptions().plugins.tooltip
      }
    }
  });

  // Area Bar
  safeChart('areaChart', {
    type: 'bar',
    data: {
      labels: ['Area 1 (Jateng DIY)', 'Area 2 (JBN)'],
      datasets: [
        { label: 'Engagement YTD', data: [0, 0], backgroundColor: ['#6366f1', '#f59e0b'], borderRadius: 8, barThickness: 60 }
      ]
    },
    options: { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: { display: false } } }
  });

  // Efficiency
  safeChart('efficiencyChart', {
    type: 'line',
    data: {
      labels: months6,
      datasets: [
        { label: 'CPL (Rp)', data: new Array(6).fill(0), borderColor: '#10b981', tension: 0.4, pointRadius: 3, pointBackgroundColor: '#10b981', fill: false },
        { label: 'CPS (Rp)', data: new Array(6).fill(0), borderColor: '#f59e0b', tension: 0.4, pointRadius: 3, pointBackgroundColor: '#f59e0b', fill: false }
      ]
    },
    options: { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: { display: true, position: 'top', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true } } } }
  });
}

/* ---- Social Media Charts ---- */
function initSocialMediaCharts() {
  safeChart('followersChart', {
    type: 'line',
    data: {
      labels: months6,
      datasets: [
        { label: 'Instagram', data: new Array(6).fill(0), borderColor: '#e1306c', tension: 0.4, fill: false, pointRadius: 3 },
        { label: 'Facebook', data: new Array(6).fill(0), borderColor: '#1877f2', tension: 0.4, fill: false, pointRadius: 3 },
        { label: 'TikTok', data: new Array(6).fill(0), borderColor: '#ec4899', tension: 0.4, fill: false, pointRadius: 3 },
        { label: 'YouTube', data: new Array(6).fill(0), borderColor: '#ff0000', tension: 0.4, fill: false, pointRadius: 3 }
      ]
    },
    options: { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: { display: true, position: 'top', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true } } } }
  });

  safeChart('engagementChart', {
    type: 'bar',
    data: {
      labels: months6,
      datasets: [
        { label: 'Instagram', data: new Array(6).fill(0), backgroundColor: '#e1306c', borderRadius: 4 },
        { label: 'Facebook', data: new Array(6).fill(0), backgroundColor: '#1877f2', borderRadius: 4 },
        { label: 'TikTok', data: new Array(6).fill(0), backgroundColor: '#ec4899', borderRadius: 4 }
      ]
    },
    options: { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: { display: true, position: 'top', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true } } } }
  });
}

/* ---- Ads Charts ---- */
function initAdsCharts() {
  safeChart('spendSalesChart', {
    type: 'bar',
    data: {
      labels: months,
      datasets: [
        { label: 'Spend (Jt)', data: new Array(12).fill(0), backgroundColor: 'rgba(239,68,68,0.7)', borderRadius: 4, yAxisID: 'y' },
        { label: 'Sales', data: new Array(12).fill(0), type: 'line', borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.08)', tension: 0.4, pointRadius: 4, fill: true, yAxisID: 'y1' }
      ]
    },
    options: {
      ...baseChartOptions(),
      plugins: { ...baseChartOptions().plugins, legend: { display: true, position: 'top', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true } } },
      scales: {
        x: { grid: { color: gridColor() }, ticks: { color: textColor() } },
        y: { grid: { color: gridColor() }, ticks: { color: textColor() }, title: { display: true, text: 'Spend (Jt)', color: textColor() } },
        y1: { position: 'right', grid: { drawOnChartArea: false }, ticks: { color: textColor() }, title: { display: true, text: 'Sales', color: textColor() } }
      }
    }
  });

  safeChart('leadsSalesChart', {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        { label: 'Leads', data: new Array(12).fill(0), borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.08)', tension: 0.4, fill: true, pointRadius: 3 },
        { label: 'Valid Leads', data: new Array(12).fill(0), borderColor: '#0ea5e9', backgroundColor: 'rgba(14,165,233,0.08)', tension: 0.4, fill: true, pointRadius: 3 },
        { label: 'Sales', data: new Array(12).fill(0), borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.08)', tension: 0.4, fill: true, pointRadius: 3 }
      ]
    },
    options: { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: { display: true, position: 'top', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true } } } }
  });

  safeChart('conversionChart', {
    type: 'bar',
    data: {
      labels: ['Impression', 'Traffic', 'Leads', 'Valid', 'Verified', 'Agree', 'PS'],
      datasets: [{
        label: 'Funnel',
        data: new Array(7).fill(0),
        backgroundColor: ['#6366f1', '#0ea5e9', '#06b6d4', '#10b981', '#ec4899', '#f59e0b', '#f43f5e'],
        borderRadius: 8
      }]
    },
    options: { ...baseChartOptions(), indexAxis: 'y' }
  });

  safeChart('cpcChart', {
    type: 'line',
    data: {
      labels: months6,
      datasets: [
        { label: 'CPC (Rp)', data: new Array(6).fill(0), borderColor: '#8b5cf6', tension: 0.4, pointRadius: 4, pointBackgroundColor: '#8b5cf6', fill: false },
        { label: 'CPL (Rp)', data: new Array(6).fill(0), borderColor: '#f59e0b', tension: 0.4, pointRadius: 4, pointBackgroundColor: '#f59e0b', fill: false },
        { label: 'CPS (Rp)', data: new Array(6).fill(0), borderColor: '#f43f5e', tension: 0.4, pointRadius: 4, pointBackgroundColor: '#f43f5e', fill: false }
      ]
    },
    options: { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: { display: true, position: 'top', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true } } } }
  });
}

/* ---- Area Charts ---- */
function initAreaCharts() {
  safeChart('engAreaChart', {
    type: 'line',
    data: {
      labels: months6,
      datasets: [
        { label: 'Area 1', data: new Array(6).fill(0), borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.10)', tension: 0.4, fill: true, pointRadius: 3 },
        { label: 'Area 2', data: new Array(6).fill(0), borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.10)', tension: 0.4, fill: true, pointRadius: 3 }
      ]
    },
    options: { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: { display: true, position: 'top', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true } } } }
  });

  safeChart('leadsAreaChart', {
    type: 'bar',
    data: {
      labels: ['Leads', 'Valid Leads', 'Verified', 'Agree', 'Sales'],
      datasets: [
        { label: 'Area 1', data: new Array(5).fill(0), backgroundColor: '#6366f1', borderRadius: 6 },
        { label: 'Area 2', data: new Array(5).fill(0), backgroundColor: '#0ea5e9', borderRadius: 6 }
      ]
    },
    options: { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: { display: true, position: 'top', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true } } } }
  });

  safeChart('impAreaChart', {
    type: 'line',
    data: {
      labels: months6,
      datasets: [
        { label: 'Area 1', data: new Array(6).fill(0), borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.08)', tension: 0.4, fill: true, pointRadius: 3 },
        { label: 'Area 2', data: new Array(6).fill(0), borderColor: '#0ea5e9', backgroundColor: 'rgba(14,165,233,0.08)', tension: 0.4, fill: true, pointRadius: 3 }
      ]
    },
    options: { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: { display: true, position: 'top', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true } } } }
  });

  safeChart('follAreaChart', {
    type: 'line',
    data: {
      labels: months6,
      datasets: [
        { label: 'Area 1', data: new Array(6).fill(0), borderColor: '#6366f1', tension: 0.4, fill: false, pointRadius: 3 },
        { label: 'Area 2', data: new Array(6).fill(0), borderColor: '#0ea5e9', tension: 0.4, fill: false, pointRadius: 3 }
      ]
    },
    options: { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: { display: true, position: 'top', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true } } } }
  });
}

/* ---- Sparklines ---- */
function initSparklines() {
  const sparks = [
    { id: 'spark1', color: '#6366f1' },
    { id: 'spark2', color: '#0ea5e9' },
    { id: 'spark3', color: '#10b981' },
    { id: 'spark4', color: '#f59e0b' },
    { id: 'spark5', color: '#ec4899' },
    { id: 'spark6', color: '#8b5cf6' },
    { id: 'spark7', color: '#ef4444' },
    { id: 'spark8', color: '#14b8a6' },
  ];

  sparks.forEach(s => {
    const data = new Array(8).fill(0);
    safeChart(s.id, {
      type: 'line',
      data: {
        labels: data.map(() => ''),
        datasets: [{ data: data, borderColor: s.color, borderWidth: 2, pointRadius: 0, tension: 0.4, fill: true, backgroundColor: s.color + '15' }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } }
      }
    });
  });
}

/* ---- Report Tabs ---- */
function initReportTabs() {
  const tabs = document.querySelectorAll('.report-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
}

/* ---- Input Tabs ---- */
function initInputTabs() {
  const tabs = document.querySelectorAll('.input-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.getAttribute('data-input');
      document.querySelectorAll('.input-form-card').forEach(c => c.classList.add('hidden'));
      const el = document.getElementById(\`input-\${target}\`);
      if (el) el.classList.remove('hidden');
    });
  });
}

/* ========================================
   BRAND ACTIVATION INPUT SYSTEM
======================================== */

// Storage keys
const STORAGE_KEYS = {
  kol: 'ba_kol_data',
  event: 'ba_event_data',
  sobiz: 'ba_sobiz_data',
  webinar: 'ba_webinar_data',
  media: 'ba_media_data',
  sentiment: 'ba_sentiment_data',
  joinx: 'ba_joinx_data'
};

/* ========================================
   IMPORT EXCEL — Brand Activation
   Satu importer per sub-menu (KOL/Event/Sobiz/Webinar/Media/Sentiment/Joinx).
   Baris pertama file = header kolom (nama bebas urutan, dicocokkan lewat alias).
======================================== */
var BA_EXCEL_SCHEMA = {
  kol: {
    label: 'KOL / Influencer',
    columns: [
      { key: 'campaignName', header: 'Nama Campaign', aliases: ['campaign', 'nama campaign', 'campaign name'] },
      { key: 'name', header: 'Nama KOL', aliases: ['kol', 'nama kol', 'influencer', 'name'] },
      { key: 'platform', header: 'Platform', aliases: ['platform'] },
      { key: 'impression', header: 'Impression', aliases: ['impression', 'impresi'], numeric: true },
      { key: 'engagement', header: 'Engagement', aliases: ['engagement'], numeric: true },
      { key: 'likes', header: 'Like', aliases: ['like', 'likes'], numeric: true },
      { key: 'area', header: 'Area', aliases: ['area'] },
      { key: 'month', header: 'Bulan', aliases: ['bulan', 'month'] },
      { key: 'year', header: 'Tahun', aliases: ['tahun', 'year'] }
    ],
    sample: ['Campaign Ramadhan', '@influencer', 'Instagram', 50000, 3200, 2100, 'Area 1 (Jateng DIY)', 'Jan', 2026],
    compute: function (r) {
      r.engRate = r.impression ? ((r.engagement / r.impression) * 100).toFixed(2) : '0.00';
    }
  },
  event: {
    label: 'Event Activation',
    columns: [
      { key: 'name', header: 'Nama Event', aliases: ['event', 'nama event', 'name'] },
      { key: 'approach', header: 'Approach', aliases: ['approach'], numeric: true },
      { key: 'event', header: 'Jumlah Event', aliases: ['jumlah event', 'event count'], numeric: true },
      { key: 'peserta', header: 'Peserta', aliases: ['peserta'], numeric: true },
      { key: 'lop', header: 'LOP', aliases: ['lop'], numeric: true },
      { key: 'agree', header: 'Agree', aliases: ['agree'], numeric: true },
      { key: 'ps', header: 'PS', aliases: ['ps'], numeric: true },
      { key: 'area', header: 'Area', aliases: ['area'] },
      { key: 'month', header: 'Bulan', aliases: ['bulan', 'month'] },
      { key: 'year', header: 'Tahun', aliases: ['tahun', 'year'] }
    ],
    sample: ['Gathering Pelanggan', 100, 4, 80, 30, 12, 5, 'Area 1 (Jateng DIY)', 'Jan', 2026],
    compute: function (r) {
      r.approachToEvent = r.approach ? ((r.event / r.approach) * 100).toFixed(2) : '0.00';
      r.eventToPeserta = r.event ? ((r.peserta / r.event) * 100).toFixed(2) : '0.00';
      r.pesertaToLOP = r.peserta ? ((r.lop / r.peserta) * 100).toFixed(2) : '0.00';
      r.lopToAgree = r.lop ? ((r.agree / r.lop) * 100).toFixed(2) : '0.00';
      r.agreeToPS = r.agree ? ((r.ps / r.agree) * 100).toFixed(2) : '0.00';
      r.closeRate = r.approach ? ((r.ps / r.approach) * 100).toFixed(2) : '0.00';
    }
  },
  sobiz: {
    label: 'Sobiz Performance',
    columns: [
      { key: 'registrasi', header: 'Registrasi', aliases: ['registrasi', 'reg'], numeric: true },
      { key: 'leads', header: 'Leads', aliases: ['leads', 'lead'], numeric: true },
      { key: 'agree', header: 'Agree', aliases: ['agree'], numeric: true },
      { key: 'ps', header: 'PS', aliases: ['ps'], numeric: true },
      { key: 'month', header: 'Bulan', aliases: ['bulan', 'month'] },
      { key: 'year', header: 'Tahun', aliases: ['tahun', 'year'] }
    ],
    sample: [200, 60, 20, 8, 'Jan', 2026],
    compute: function (r) {
      r.leadRate = r.registrasi ? ((r.leads / r.registrasi) * 100).toFixed(2) : '0.00';
      r.agreeRate = r.leads ? ((r.agree / r.leads) * 100).toFixed(2) : '0.00';
      r.closeRate = r.agree ? ((r.ps / r.agree) * 100).toFixed(2) : '0.00';
    }
  },
  webinar: {
    label: 'Webinar Online',
    columns: [
      { key: 'name', header: 'Nama Webinar', aliases: ['webinar', 'nama webinar', 'name'] },
      { key: 'aktivasi', header: 'Aktivasi', aliases: ['aktivasi'], numeric: true },
      { key: 'peserta', header: 'Peserta', aliases: ['peserta'], numeric: true },
      { key: 'blasting', header: 'Blasting', aliases: ['blasting'], numeric: true },
      { key: 'leads', header: 'Leads', aliases: ['leads', 'lead'], numeric: true },
      { key: 'ps', header: 'PS', aliases: ['ps'], numeric: true },
      { key: 'area', header: 'Area', aliases: ['area'] },
      { key: 'month', header: 'Bulan', aliases: ['bulan', 'month'] },
      { key: 'year', header: 'Tahun', aliases: ['tahun', 'year'] }
    ],
    sample: ['Webinar Digital Marketing', 1, 120, 5000, 40, 6, 'Area 1 (Jateng DIY)', 'Jan', 2026],
    compute: function (r) {
      r.attendance = r.aktivasi ? ((r.peserta / r.aktivasi) * 100).toFixed(2) : '0.00';
      r.leadConv = r.peserta ? ((r.leads / r.peserta) * 100).toFixed(2) : '0.00';
      r.salesConv = r.leads ? ((r.ps / r.leads) * 100).toFixed(2) : '0.00';
    }
  },
  media: {
    label: 'Enterprise Media Engagement',
    columns: [
      { key: 'nr', header: 'News Release', aliases: ['news release', 'nr'], numeric: true },
      { key: 'portal', header: 'Publikasi Portal', aliases: ['portal', 'publikasi portal'], numeric: true },
      { key: 'reach', header: 'Reach', aliases: ['reach'], numeric: true },
      { key: 'area', header: 'Area', aliases: ['area'] },
      { key: 'month', header: 'Bulan', aliases: ['bulan', 'month'] },
      { key: 'year', header: 'Tahun', aliases: ['tahun', 'year'] }
    ],
    sample: [5, 8, 150000, 'Area 1 (Jateng DIY)', 'Jan', 2026],
    compute: function () {}
  },
  sentiment: {
    label: 'Brand Sentiment',
    columns: [
      { key: 'mention', header: 'Mention', aliases: ['mention'], numeric: true },
      { key: 'positive', header: 'Positif', aliases: ['positif', 'positive'], numeric: true },
      { key: 'negative', header: 'Negatif', aliases: ['negatif', 'negative'], numeric: true },
      { key: 'neutral', header: 'Netral', aliases: ['netral', 'neutral'], numeric: true },
      { key: 'area', header: 'Area', aliases: ['area'] },
      { key: 'month', header: 'Bulan', aliases: ['bulan', 'month'] },
      { key: 'year', header: 'Tahun', aliases: ['tahun', 'year'] }
    ],
    sample: [500, 380, 40, 80, 'Area 1 (Jateng DIY)', 'Jan', 2026],
    compute: function (r) {
      r.positivePct = r.mention ? ((r.positive / r.mention) * 100).toFixed(2) : '0.00';
      r.negativePct = r.mention ? ((r.negative / r.mention) * 100).toFixed(2) : '0.00';
      r.neutralPct = r.mention ? ((r.neutral / r.mention) * 100).toFixed(2) : '0.00';
    }
  },
  joinx: {
    label: 'Data Base Join',
    columns: [
      { key: 'tanggal', header: 'Tanggal', aliases: ['tanggal', 'date'] },
      { key: 'witel', header: 'Regional/Witel', aliases: ['witel', 'regional', 'regional/witel'] },
      { key: 'join', header: 'Join', aliases: ['join'] },
      { key: 'sosmed', header: 'Sosmed', aliases: ['sosmed', 'sosial media'] },
      { key: 'tema', header: 'Tema', aliases: ['tema'] },
      { key: 'island', header: 'Island', aliases: ['island'] },
      { key: 'produk', header: 'Produk Layanan', aliases: ['produk', 'produk layanan'] },
      { key: 'index', header: 'Index', aliases: ['index'] },
      { key: 'unit', header: 'Unit', aliases: ['unit'] },
      { key: 'raw', header: 'Raw/Aset', aliases: ['raw', 'raw/aset', 'aset'] },
      { key: 'status', header: 'Status Publikasi', aliases: ['status', 'status publikasi'] },
      { key: 'tglPosting', header: 'Tgl Posting', aliases: ['tgl posting', 'tanggal posting'] },
      { key: 'peserta', header: 'Peserta', aliases: ['peserta'], numeric: true },
      { key: 'evident', header: 'Evident', aliases: ['evident'] }
    ],
    sample: ['2026-01-15', 'Indibiz Jateng DIY', 'Join Yuk', 'Instagram', 'Promo Ramadhan UMKM', 'Indibiz Sekolah', 'HSI B2B', 'REMAC', 'BS', 'link drive', 'Baru', '2026-01-20', 50, 'link evident'],
    compute: function () {}
  }
};

function baNum(v) {
  if (typeof v === 'number') return isNaN(v) ? 0 : Math.round(v);
  if (v == null || v === '') return 0;
  var s = String(v).replace(/[^\d.,-]/g, '').replace(/\./g, '').replace(',', '.');
  var n = parseFloat(s);
  return isNaN(n) ? 0 : Math.round(n);
}
function baNormArea(v) {
  var s = String(v || '').toLowerCase();
  if (s.indexOf('area 2') >= 0 || s.indexOf('jbn') >= 0 || s.indexOf('jawa barat') >= 0) return 'Area 2 (JBN)';
  if (s.indexOf('area 1') >= 0 || s.indexOf('jateng') >= 0 || s.indexOf('diy') >= 0) return 'Area 1 (Jateng DIY)';
  return String(v || '').trim();
}
function baNormMonth(v) {
  if (v == null || v === '') return '';
  var MS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  var MMAP = { januari: 0, februari: 1, maret: 2, april: 3, mei: 4, juni: 5, juli: 6, agustus: 7, september: 8, oktober: 9, november: 10, desember: 11,
    jan: 0, feb: 1, mar: 2, apr: 3, jun: 5, jul: 6, agu: 7, agt: 7, aug: 7, sep: 8, sept: 8, okt: 9, nov: 10, des: 11,
    january: 0, february: 1, march: 2, may: 4, june: 5, july: 6, august: 7, october: 9, december: 11 };
  var s = String(v).trim().toLowerCase().replace(/\s+/g, '');
  if (MMAP[s] != null) return MS[MMAP[s]];
  var n = parseInt(s, 10);
  if (n >= 1 && n <= 12) return MS[n - 1];
  return String(v).trim();
}
function baNormYear(v) {
  var n = parseInt(String(v || '').replace(/[^\d]/g, ''), 10);
  if (n >= 0 && n <= 99) n += 2000;
  if (n >= 2020 && n <= 2035) return String(n);
  return String(new Date().getFullYear());
}

function baMapRow(type, rawRow, idx) {
  var schema = BA_EXCEL_SCHEMA[type];
  var aliasMap = {};
  schema.columns.forEach(function (c) {
    aliasMap[c.key.toLowerCase()] = c.key;
    aliasMap[c.header.toLowerCase().trim()] = c.key;
    (c.aliases || []).forEach(function (a) { aliasMap[a.toLowerCase().trim()] = c.key; });
  });
  var rec = { id: Date.now() + idx };
  Object.keys(rawRow).forEach(function (h) {
    var norm = String(h).toLowerCase().trim();
    var fieldKey = aliasMap[norm];
    if (!fieldKey) return;
    var colDef = schema.columns.filter(function (c) { return c.key === fieldKey; })[0];
    rec[fieldKey] = colDef.numeric ? baNum(rawRow[h]) : String(rawRow[h] == null ? '' : rawRow[h]).trim();
  });
  if ('area' in rec) rec.area = baNormArea(rec.area);
  if ('month' in rec) rec.month = baNormMonth(rec.month);
  if ('year' in rec) rec.year = baNormYear(rec.year);
  schema.compute(rec);
  return rec;
}

// Toast lokal — fungsi toast() asli ada di dalam IIFE lain yang tidak
// terjangkau dari sini, jadi kita pakai elemen #toastWrap yang sama secara
// langsung supaya tampilannya tetap konsisten.
function baToast(msg, type) {
  var wrap = document.getElementById('toastWrap');
  if (!wrap) return;
  var icon = type === 'success' ? 'circle-check' : type === 'error' ? 'circle-exclamation' : 'circle-info';
  var t = document.createElement('div');
  t.className = 'toast ' + (type || 'info');
  t.innerHTML = '<i class="fa-solid fa-' + icon + '"></i><span>' + msg + '</span>';
  wrap.appendChild(t);
  setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 300); }, 3200);
}

var _baImportType = null, _baImportRows = [];

function openBaExcelImport(type) {
  if (!BA_EXCEL_SCHEMA[type]) return;
  _baImportType = type;
  _baImportRows = [];
  var titleEl = document.getElementById('baExcelImportTitle');
  if (titleEl) titleEl.textContent = BA_EXCEL_SCHEMA[type].label;
  var prevEl = document.getElementById('baExcelImportPreview');
  if (prevEl) prevEl.innerHTML = '';
  var cntEl = document.getElementById('baExcelImportCount');
  if (cntEl) cntEl.textContent = '0';
  var btnEl = document.getElementById('baExcelImportConfirm');
  if (btnEl) btnEl.disabled = true;
  var fi = document.getElementById('baExcelFileInput');
  if (fi) fi.value = '';
  openSosmedModal('modalBaExcelImport');
}

function baExcelLoadFile(file) {
  if (typeof XLSX === 'undefined') { baToast('Library Excel belum termuat', 'error'); return; }
  var reader = new FileReader();
  reader.onload = function (ev) {
    try {
      var wb = XLSX.read(new Uint8Array(ev.target.result), { type: 'array' });
      var ws = wb.Sheets[wb.SheetNames[0]];
      var raw = XLSX.utils.sheet_to_json(ws, { defval: '' });
      if (!raw.length) { baToast('Sheet kosong / tidak ada baris data.', 'error'); return; }
      _baImportRows = raw.map(function (r, i) { return baMapRow(_baImportType, r, i); });
      baExcelRenderPreview();
      baToast(file.name + ' dimuat — ' + _baImportRows.length + ' baris', 'success');
    } catch (e) { baToast('Gagal membaca file: ' + e.message, 'error'); }
  };
  reader.readAsArrayBuffer(file);
}

function baExcelRenderPreview() {
  var schema = BA_EXCEL_SCHEMA[_baImportType];
  var el = document.getElementById('baExcelImportPreview');
  var rows = _baImportRows;
  var cntEl = document.getElementById('baExcelImportCount');
  if (cntEl) cntEl.textContent = String(rows.length);
  var btnEl = document.getElementById('baExcelImportConfirm');
  if (btnEl) btnEl.disabled = rows.length === 0;
  if (!el) return;
  if (!rows.length) { el.innerHTML = '<p style="color:var(--text-secondary)">Tidak ada baris terbaca — cek nama kolom di file kamu.</p>'; return; }
  var cols = schema.columns;
  var head = '<tr>' + cols.map(function (c) { return '<th>' + c.header + '</th>'; }).join('') + '</tr>';
  var body = rows.slice(0, 50).map(function (r) {
    return '<tr>' + cols.map(function (c) {
      var v = r[c.key];
      if (typeof v === 'number') v = v.toLocaleString('id-ID');
      return '<td>' + (v == null || v === '' ? '—' : v) + '</td>';
    }).join('') + '</tr>';
  }).join('');
  var html = '<div class="table-card"><div class="table-wrap" style="max-height:320px"><table class="data-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div></div>';
  if (rows.length > 50) html += '<p style="font-size:12px;color:var(--text-secondary);margin-top:6px">Menampilkan 50 dari ' + rows.length + ' baris — semua tetap akan diimpor.</p>';
  el.innerHTML = html;
}

function baExcelConfirmImport() {
  if (!_baImportRows.length || !_baImportType) return;
  var n = _baImportRows.length;
  saveDataBulk(_baImportType, _baImportRows);
  baToast(n + ' data berhasil diimpor', 'success');
  closeAllSosmedModals();
  loadAndDisplayAllData();
  _baImportRows = [];
  _baImportType = null;
}

function baExcelDownloadTemplate() {
  if (!_baImportType || typeof XLSX === 'undefined') return;
  var schema = BA_EXCEL_SCHEMA[_baImportType];
  var headers = schema.columns.map(function (c) { return c.header; });
  var aoa = [headers];
  if (schema.sample && schema.sample.length) aoa.push(schema.sample);
  var ws = XLSX.utils.aoa_to_sheet(aoa);
  var wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Template');
  XLSX.writeFile(wb, 'Template_' + _baImportType.toUpperCase() + '_BrandActivation.xlsx');
}

function initBaExcelImport() {
  document.querySelectorAll('[data-ba-import]').forEach(function (btn) {
    btn.addEventListener('click', function () { openBaExcelImport(btn.getAttribute('data-ba-import')); });
  });
  var pickBtn = document.getElementById('baExcelPickFile');
  var fileInput = document.getElementById('baExcelFileInput');
  if (pickBtn && fileInput) pickBtn.addEventListener('click', function () { fileInput.click(); });
  if (fileInput) fileInput.addEventListener('change', function (e) { if (e.target.files.length) baExcelLoadFile(e.target.files[0]); });
  var tplBtn = document.getElementById('baExcelDownloadTemplate');
  if (tplBtn) tplBtn.addEventListener('click', baExcelDownloadTemplate);
  var confirmBtn = document.getElementById('baExcelImportConfirm');
  if (confirmBtn) confirmBtn.addEventListener('click', baExcelConfirmImport);
}

function initBrandActivationInput() {
  // Modal controls
  setupModals();
  
  // Form handlers
  setupFormHandlers();

  // Import Excel (KOL/Event/Sobiz/Webinar/Media/Sentiment/Joinx)
  initBaExcelImport();
  
  // Load and display data
  loadAndDisplayAllData();
}

// ===== MODAL SETUP =====
function setupModals() {
  const modalOverlay = document.getElementById('modalOverlay');
  const modals = document.querySelectorAll('.modal');
  
  // Open modal buttons (mode "tambah baru" -> pastikan form kosong & bukan mode edit)
  document.getElementById('btnInputKol')?.addEventListener('click', () => openModalForAdd('formKolInput', 'modalKolInput'));
  document.getElementById('btnInputEvent')?.addEventListener('click', () => openModalForAdd('formEventInput', 'modalEventInput'));
  document.getElementById('btnInputSobiz')?.addEventListener('click', () => openModalForAdd('formSobizInput', 'modalSobizInput'));
  document.getElementById('btnInputWebinar')?.addEventListener('click', () => openModalForAdd('formWebinarInput', 'modalWebinarInput'));
  document.getElementById('btnInputMedia')?.addEventListener('click', () => openModalForAdd('formMediaInput', 'modalMediaInput'));
  document.getElementById('btnInputSentiment')?.addEventListener('click', () => openModalForAdd('formSentimentInput', 'modalSentimentInput'));
  document.getElementById('btnInputJoinx')?.addEventListener('click', () => openModalForAdd('formJoinxInput', 'modalJoinxInput'));
  
  // Close buttons
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => closeAllSosmedModals());
  });
  
  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => closeAllSosmedModals());
  });
  
  modalOverlay?.addEventListener('click', closeAllSosmedModals);
  
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllSosmedModals();
    });
  });
}

function openSosmedModal(modalId) {
  // Hanya sembunyikan modal lain, JANGAN reset form di sini —
  // kalau modal ini sedang dibuka untuk mode EDIT, field sudah
  // diisi oleh editXxxData() sebelum openSosmedModal() dipanggil.
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
  const modal = document.getElementById(modalId);
  const overlay = document.getElementById('modalOverlay');
  if (modal && overlay) {
    modal.classList.add('active');
    overlay.classList.add('active');
  }
}

// Dipakai oleh tombol "Input ..." (tambah data baru): pastikan form benar-benar
// kosong dan tidak "nyangkut" dalam mode edit dari sesi sebelumnya.
function openModalForAdd(formId, modalId) {
  const form = document.getElementById(formId);
  if (form) { form.reset(); delete form.dataset.editId; }
  openSosmedModal(modalId);
}

function closeAllSosmedModals() {
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
  document.getElementById('modalOverlay')?.classList.remove('active');
  document.querySelectorAll('form').forEach(f => { f.reset(); delete f.dataset.editId; });
}

// ===== FORM HANDLERS =====
function setupFormHandlers() {
  document.getElementById('formKolInput')?.addEventListener('submit', handleKolSubmit);
  document.getElementById('formEventInput')?.addEventListener('submit', handleEventSubmit);
  document.getElementById('formSobizInput')?.addEventListener('submit', handleSobizSubmit);
  document.getElementById('formWebinarInput')?.addEventListener('submit', handleWebinarSubmit);
  document.getElementById('formMediaInput')?.addEventListener('submit', handleMediaSubmit);
  document.getElementById('formSentimentInput')?.addEventListener('submit', handleSentimentSubmit);
  document.getElementById('formJoinxInput')?.addEventListener('submit', handleJoinxSubmit);
  
  // Delete all buttons
  document.getElementById('kolDeleteAll')?.addEventListener('click', () => deleteAllData('kol'));
  document.getElementById('eventDeleteAll')?.addEventListener('click', () => deleteAllData('event'));
  document.getElementById('sobizDeleteAll')?.addEventListener('click', () => deleteAllData('sobiz'));
  document.getElementById('webinarDeleteAll')?.addEventListener('click', () => deleteAllData('webinar'));
  document.getElementById('mediaDeleteAll')?.addEventListener('click', () => deleteAllData('media'));
  document.getElementById('sentimentDeleteAll')?.addEventListener('click', () => deleteAllData('sentiment'));
  document.getElementById('joinxDeleteAll')?.addEventListener('click', () => deleteAllData('joinx'));
  
  // Search inputs
  // Real-time search: langsung panggil display function dengan filter text
  document.getElementById('kolSearch')?.addEventListener('input', (e) => displayKolTable(e.target.value));
  document.getElementById('eventSearch')?.addEventListener('input', (e) => displayEventTable(e.target.value));
  document.getElementById('sobizSearch')?.addEventListener('input', (e) => displaySobizTable(e.target.value));
  document.getElementById('webinarSearch')?.addEventListener('input', (e) => displayWebinarTable(e.target.value));
  document.getElementById('mediaSearch')?.addEventListener('input', (e) => displayMediaTable(e.target.value));
  document.getElementById('sentimentSearch')?.addEventListener('input', (e) => displaySentimentTable(e.target.value));
  document.getElementById('webinarSearch')?.addEventListener('keyup', (e) => searchTable('webinar', e.target.value));
  document.getElementById('mediaSearch')?.addEventListener('keyup', (e) => searchTable('media', e.target.value));
  document.getElementById('sentimentSearch')?.addEventListener('keyup', (e) => searchTable('sentiment', e.target.value));
  document.getElementById('joinxSearch')?.addEventListener('input', (e) => displayJoinxTable(e.target.value));
}

// ===== KOL HANDLER =====
function handleKolSubmit(e) {
  e.preventDefault();
  const data = {
    id: Date.now(),
    campaignName: document.getElementById('kolCampaignName').value,
    name: document.getElementById('kolName').value,
    platform: document.getElementById('kolPlatform').value,
    impression: parseInt(document.getElementById('kolImpression').value),
    engagement: parseInt(document.getElementById('kolEngagement').value),
    likes: parseInt(document.getElementById('kolLikes').value),
    engRate: ((parseInt(document.getElementById('kolEngagement').value) / parseInt(document.getElementById('kolImpression').value)) * 100).toFixed(2),
    area: document.getElementById('kolArea').value,
    month: document.getElementById('kolMonth').value,
    year: document.getElementById('kolYear').value,
  };
  
  finalizeSave('kol', e.target, data);
  closeAllSosmedModals();
  loadAndDisplayAllData();
}

// ===== EVENT HANDLER =====
function handleEventSubmit(e) {
  e.preventDefault();
  const approach = parseInt(document.getElementById('eventApproach').value);
  const eventCount = parseInt(document.getElementById('eventCount').value);
  const peserta = parseInt(document.getElementById('eventPeserta').value);
  const lop = parseInt(document.getElementById('eventLOP').value);
  const agree = parseInt(document.getElementById('eventAgree').value);
  const ps = parseInt(document.getElementById('eventPS').value);
  
  const data = {
    id: Date.now(),
    name: document.getElementById('eventName').value,
    approach: approach,
    event: eventCount,
    peserta: peserta,
    lop: lop,
    agree: agree,
    ps: ps,
    approachToEvent: ((eventCount / approach) * 100).toFixed(2),
    eventToPeserta: ((peserta / eventCount) * 100).toFixed(2),
    pesertaToLOP: ((lop / peserta) * 100).toFixed(2),
    lopToAgree: ((agree / lop) * 100).toFixed(2),
    agreeToPS: ((ps / agree) * 100).toFixed(2),
    closeRate: ((ps / approach) * 100).toFixed(2),
    area: document.getElementById('eventArea').value,
    month: document.getElementById('eventMonth').value,
    year: document.getElementById('eventYear').value,
  };
  
  finalizeSave('event', e.target, data);
  closeAllSosmedModals();
  loadAndDisplayAllData();
}

// ===== SOBIZ HANDLER =====
function handleSobizSubmit(e) {
  e.preventDefault();
  const reg = parseInt(document.getElementById('sobizReg').value);
  const leads = parseInt(document.getElementById('sobizLeads').value);
  const agree = parseInt(document.getElementById('sobizAgree').value);
  const ps = parseInt(document.getElementById('sobizPS').value);
  
  const data = {
    id: Date.now(),
    registrasi: reg,
    leads: leads,
    leadRate: ((leads / reg) * 100).toFixed(2),
    agree: agree,
    agreeRate: ((agree / leads) * 100).toFixed(2),
    ps: ps,
    closeRate: ((ps / agree) * 100).toFixed(2),
    month: document.getElementById('sobizMonth').value,
    year: document.getElementById('sobizYear').value,
  };
  
  finalizeSave('sobiz', e.target, data);
  closeAllSosmedModals();
  loadAndDisplayAllData();
}

// ===== WEBINAR HANDLER =====
function handleWebinarSubmit(e) {
  e.preventDefault();
  const aktivasi = parseInt(document.getElementById('webinarAktivasi').value);
  const peserta = parseInt(document.getElementById('webinarPeserta').value);
  const blasting = parseInt(document.getElementById('webinarBlasting').value);
  const leads = parseInt(document.getElementById('webinarLeads').value);
  const ps = parseInt(document.getElementById('webinarPS').value);
  
  const data = {
    id: Date.now(),
    name: document.getElementById('webinarName').value,
    aktivasi: aktivasi,
    peserta: peserta,
    attendance: ((peserta / aktivasi) * 100).toFixed(2),
    blasting: blasting,
    leads: leads,
    leadConv: ((leads / peserta) * 100).toFixed(2),
    ps: ps,
    salesConv: ((ps / leads) * 100).toFixed(2),
    area: document.getElementById('webinarArea').value,
    month: document.getElementById('webinarMonth').value,
    year: document.getElementById('webinarYear').value,
  };
  
  finalizeSave('webinar', e.target, data);
  closeAllSosmedModals();
  loadAndDisplayAllData();
}

// ===== MEDIA HANDLER =====
function handleMediaSubmit(e) {
  e.preventDefault();
  const data = {
    id: Date.now(),
    nr: parseInt(document.getElementById('mediaNR').value),
    portal: parseInt(document.getElementById('mediaPortal').value),
    reach: parseInt(document.getElementById('mediaReach').value),
    area: document.getElementById('mediaArea').value,
    month: document.getElementById('mediaMonth').value,
    year: document.getElementById('mediaYear').value,
  };
  
  finalizeSave('media', e.target, data);
  closeAllSosmedModals();
  loadAndDisplayAllData();
}

// ===== SENTIMENT HANDLER =====
function handleSentimentSubmit(e) {
  e.preventDefault();
  const mention = parseInt(document.getElementById('sentimentMention').value);
  const positive = parseInt(document.getElementById('sentimentPositive').value);
  const negative = parseInt(document.getElementById('sentimentNegative').value);
  const neutral = parseInt(document.getElementById('sentimentNeutral').value);
  
  const data = {
    id: Date.now(),
    mention: mention,
    positive: positive,
    positivePct: ((positive / mention) * 100).toFixed(2),
    negative: negative,
    negativePct: ((negative / mention) * 100).toFixed(2),
    neutral: neutral,
    neutralPct: ((neutral / mention) * 100).toFixed(2),
    area: document.getElementById('sentimentArea').value,
    month: document.getElementById('sentimentMonth').value,
    year: document.getElementById('sentimentYear').value,
  };
  
  finalizeSave('sentiment', e.target, data);
  closeAllSosmedModals();
  loadAndDisplayAllData();
}

// ===== DATA BASE JOINX HANDLER =====
function joinxEscape(v) {
  return String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function joinxStatusBadge(status) {
  const map = {
    'Baru': '#6366f1', 'Dalam Proses': '#f59e0b', 'Dalam Peninjauan': '#0ea5e9',
    'Dipublikasikan': '#10b981', 'Ditangguhkan': '#ef4444', 'Dijeda': '#64748b'
  };
  const c = map[status] || '#64748b';
  return \`<span class="badge" style="background:\${c}1a;color:\${c};border:1px solid \${c}40">\${joinxEscape(status||'-')}</span>\`;
}
function joinxLink(val, label) {
  const v = (val || '').trim();
  if (!v) return '-';
  if (/^https?:\\/\\//i.test(v)) return \`<a href="\${joinxEscape(v)}" target="_blank" rel="noopener" style="color:#6366f1"><i class="fa-solid fa-link"></i> \${label}</a>\`;
  return joinxEscape(v);
}

function handleJoinxSubmit(e) {
  e.preventDefault();
  const data = {
    id: Date.now(),
    tanggal:    document.getElementById('joinxTanggal').value,
    witel:      document.getElementById('joinxWitel').value,
    join:       document.getElementById('joinxJoin').value,
    sosmed:     document.getElementById('joinxSosmed').value,
    tema:       document.getElementById('joinxTema').value,
    island:     document.getElementById('joinxIsland').value,
    produk:     document.getElementById('joinxProduk').value,
    index:      document.getElementById('joinxIndex').value,
    unit:       document.getElementById('joinxUnit').value,
    raw:        document.getElementById('joinxRaw').value,
    status:     document.getElementById('joinxStatus').value,
    tglPosting: document.getElementById('joinxTglPosting').value,
    peserta:    parseInt(document.getElementById('joinxPeserta').value) || 0,
    evident:    document.getElementById('joinxEvident').value,
  };
  finalizeSave('joinx', e.target, data);
  closeAllSosmedModals();
  loadAndDisplayAllData();
}

// ===== DATA BASE JOINX TABLE =====
function displayJoinxTable(filter) {
  var _rawJ = loadData('joinx');
  _rawJ.sort(function(a,b){ return (b.id||0)-(a.id||0); });
  let data = _rawJ;
  const tbody = document.getElementById('joinxTableBody');
  if (!tbody) return;

  const q = (filter || '').toLowerCase();
  const shown = q ? data.filter(d => Object.values(d).join(' ').toLowerCase().includes(q)) : data;

  if (!shown.length) {
    tbody.innerHTML = \`<tr><td colspan="15" style="text-align:center;color:#94a3b8;padding:24px">\${q ? 'Tidak ada hasil pencarian.' : 'Belum ada data. Klik "Input Kegiatan" untuk menambah.'}</td></tr>\`;
  } else {
    tbody.innerHTML = shown.map(d => \`
      <tr>
        <td>\${joinxEscape(d.tanggal)}</td>
        <td>\${joinxEscape(d.witel)}</td>
        <td>\${joinxEscape(d.join)}</td>
        <td>\${joinxEscape(d.sosmed)}</td>
        <td>\${joinxEscape(d.tema)}</td>
        <td>\${joinxEscape(d.island)}</td>
        <td>\${joinxEscape(d.produk)}</td>
        <td>\${d.index ? \`<span class="badge">\${joinxEscape(d.index)}</span>\` : '-'}</td>
        <td>\${joinxEscape(d.unit)}</td>
        <td>\${joinxLink(d.raw, 'Aset')}</td>
        <td>\${joinxStatusBadge(d.status)}</td>
        <td>\${joinxEscape(d.tglPosting)}</td>
        <td>\${(d.peserta || 0).toLocaleString('id-ID')}</td>
        <td>\${joinxLink(d.evident, 'Bukti')}</td>
        <td>
          <div class="action-buttons">
            <button class="btn-edit" onclick="editJoinxData(\${d.id})"><i class="fa-solid fa-pen"></i></button>
            <button class="btn-delete" onclick="deleteJoinx(\${d.id})"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      </tr>
    \`).join('');
  }

  updateJoinxAnalytics(data);
}

function deleteJoinx(id) {
  if (confirm('Hapus data ini?')) {
    deleteDataItem('joinx', id);
    loadAndDisplayAllData();
  }
}

function editJoinxData(id) {
  const d = loadData('joinx').find(x => x.id === id);
  if (!d) return;
  document.getElementById('joinxTanggal').value    = d.tanggal || '';
  document.getElementById('joinxWitel').value      = d.witel || '';
  document.getElementById('joinxJoin').value       = d.join || '';
  document.getElementById('joinxSosmed').value     = d.sosmed || '';
  document.getElementById('joinxTema').value       = d.tema || '';
  document.getElementById('joinxIsland').value     = d.island || '';
  document.getElementById('joinxProduk').value     = d.produk || '';
  document.getElementById('joinxIndex').value      = d.index || '';
  document.getElementById('joinxUnit').value       = d.unit || '';
  document.getElementById('joinxRaw').value        = d.raw || '';
  document.getElementById('joinxStatus').value     = d.status || 'Baru';
  document.getElementById('joinxTglPosting').value = d.tglPosting || '';
  document.getElementById('joinxPeserta').value    = d.peserta || '';
  document.getElementById('joinxEvident').value    = d.evident || '';
  document.getElementById('formJoinxInput').dataset.editId = id;
  openSosmedModal('modalJoinxInput');
}

function updateJoinxAnalytics(data) {
  const total = data.length;
  const totalPeserta = data.reduce((s, d) => s + (parseInt(d.peserta) || 0), 0);
  const published = data.filter(d => d.status === 'Dipublikasikan').length;
  const proses = data.filter(d => d.status === 'Dalam Proses').length;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('joinxTotalCount', total);
  set('joinxTotalPeserta', totalPeserta.toLocaleString('id-ID'));
  set('joinxTotalPublished', published);
  set('joinxTotalProses', proses);
}

// ===== STORAGE FUNCTIONS =====
function saveData(type, data) {
  let allData = JSON.parse(localStorage.getItem(STORAGE_KEYS[type]) || '[]');
  allData.push(data);
  localStorage.setItem(STORAGE_KEYS[type], JSON.stringify(allData));
}

// Simpan banyak baris sekaligus (dipakai import Excel) — 1x write, bukan N kali push.
function saveDataBulk(type, records) {
  let allData = JSON.parse(localStorage.getItem(STORAGE_KEYS[type]) || '[]');
  allData = allData.concat(records);
  localStorage.setItem(STORAGE_KEYS[type], JSON.stringify(allData));
}

function loadData(type) {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS[type]) || '[]');
}

function deleteDataItem(type, id) {
  let allData = loadData(type);
  allData = allData.filter(d => d.id !== id);
  localStorage.setItem(STORAGE_KEYS[type], JSON.stringify(allData));
}

// Simpan hasil submit form: kalau form sedang dalam mode edit (form.dataset.editId
// terisi oleh editXxxData), hapus data lama dulu baru simpan data baru sebagai
// penggantinya. Kalau bukan mode edit, ini murni tambah data baru.
function finalizeSave(type, form, data) {
  const editId = form?.dataset?.editId;
  if (editId) {
    deleteDataItem(type, Number(editId));
    delete form.dataset.editId;
  }
  saveData(type, data);
}

function deleteAllData(type) {
  if (confirm('Apakah Anda yakin ingin menghapus semua data?')) {
    localStorage.removeItem(STORAGE_KEYS[type]);
    loadAndDisplayAllData();
  }
}

// ===== DISPLAY & UPDATE =====
function loadAndDisplayAllData() {
  displayKolTable();
  displayEventTable();
  displaySobizTable();
  displayWebinarTable();
  displayMediaTable();
  displaySentimentTable();
  displayJoinxTable();
  updateAllAnalytics();
}

// ===== KOL TABLE =====
function displayKolTable(filterText) {
  var _raw = loadData('kol');
  // Sort descending: newest first
  _raw.sort(function(a,b){ return (b.id||0)-(a.id||0); });
  // Filter by search text
  var data = filterText ? _raw.filter(function(d){ return Object.values(d).join(' ').toLowerCase().indexOf(filterText.toLowerCase())>=0; }) : _raw;
  const tbody = document.getElementById('kolTableBody');
  if (!tbody) return;
  if (!data.length) { tbody.innerHTML = '<tr><td colspan="99" style="text-align:center;padding:40px;color:var(--text-secondary)"><i class="fa-solid fa-inbox" style="font-size:24px;margin-bottom:8px;display:block"></i>'+(filterText?'Tidak ada data yang cocok dengan pencarian':'Belum ada data')+'</td></tr>'; updateKolAnalytics([]); return; }
  tbody.innerHTML = data.map(d => \`
    <tr>
      <td>\${d.campaignName}</td>
      <td>\${d.name}</td>
      <td>\${d.platform}</td>
      <td>\${(d.impression||0).toLocaleString('id-ID')}</td>
      <td>\${(d.engagement||0).toLocaleString('id-ID')}</td>
      <td>\${(d.likes||0).toLocaleString('id-ID')}</td>
      <td><span class="badge">\${d.engRate}%</span></td>
      <td>\${d.area}</td>
      <td>\${d.month}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editKolData(\${d.id})"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-delete" onclick="deleteKol(\${d.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  \`).join('');
  
  updateKolAnalytics(data);
}

function deleteKol(id) {
  if (confirm('Hapus data ini?')) {
    deleteDataItem('kol', id);
    loadAndDisplayAllData();
  }
}

function editKolData(id) {
  const data = loadData('kol').find(d => d.id === id);
  if (data) {
    document.getElementById('kolCampaignName').value = data.campaignName;
    document.getElementById('kolName').value = data.name;
    document.getElementById('kolPlatform').value = data.platform;
    document.getElementById('kolImpression').value = data.impression;
    document.getElementById('kolEngagement').value = data.engagement;
    document.getElementById('kolLikes').value = data.likes;
    document.getElementById('kolArea').value = data.area;
    document.getElementById('kolMonth').value = data.month;
    document.getElementById('kolYear').value = data.year;
    document.getElementById('formKolInput').dataset.editId = id;
    openSosmedModal('modalKolInput');
  }
}

function updateKolAnalytics(data) {
  const total = data.length;
  const totalImp = data.reduce((sum, d) => sum + d.impression, 0);
  const totalEng = data.reduce((sum, d) => sum + d.engagement, 0);
  const avgRate = total > 0 ? (totalEng / totalImp * 100).toFixed(2) : 0;
  
  document.getElementById('kolTotalCampaign').textContent = total;
  document.getElementById('kolTotalImpression').textContent = totalImp.toLocaleString('id-ID');
  document.getElementById('kolTotalEngagement').textContent = totalEng.toLocaleString('id-ID');
  document.getElementById('kolAvgEngRate').textContent = avgRate + '%';
}

// ===== EVENT TABLE =====
function displayEventTable(filterText) {
  var _raw = loadData('event');
  // Sort descending: newest first
  _raw.sort(function(a,b){ return (b.id||0)-(a.id||0); });
  // Filter by search text
  var data = filterText ? _raw.filter(function(d){ return Object.values(d).join(' ').toLowerCase().indexOf(filterText.toLowerCase())>=0; }) : _raw;
  const tbody = document.getElementById('eventTableBody');
  if (!tbody) return;
  if (!data.length) { tbody.innerHTML = '<tr><td colspan="99" style="text-align:center;padding:40px;color:var(--text-secondary)"><i class="fa-solid fa-inbox" style="font-size:24px;margin-bottom:8px;display:block"></i>'+(filterText?'Tidak ada data yang cocok dengan pencarian':'Belum ada data')+'</td></tr>'; updateEventAnalytics([]); return; }
  tbody.innerHTML = data.map(d => \`
    <tr>
      <td>\${d.name}</td>
      <td>\${d.approach}</td>
      <td>\${d.event}</td>
      <td>\${d.peserta}</td>
      <td>\${d.lop}</td>
      <td>\${d.agree}</td>
      <td>\${d.ps}</td>
      <td><span class="badge">\${d.closeRate}%</span></td>
      <td>\${d.area}</td>
      <td>\${d.month}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editEventData(\${d.id})"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-delete" onclick="deleteEvent(\${d.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  \`).join('');
  
  updateEventAnalytics(data);
}

function deleteEvent(id) {
  if (confirm('Hapus data ini?')) {
    deleteDataItem('event', id);
    loadAndDisplayAllData();
  }
}

function editEventData(id) {
  const d = loadData('event').find(x => x.id === id);
  if (!d) return;
  document.getElementById('eventName').value = d.name || '';
  document.getElementById('eventApproach').value = d.approach || '';
  document.getElementById('eventCount').value = d.event || '';
  document.getElementById('eventPeserta').value = d.peserta || '';
  document.getElementById('eventLOP').value = d.lop || '';
  document.getElementById('eventAgree').value = d.agree || '';
  document.getElementById('eventPS').value = d.ps || '';
  document.getElementById('eventArea').value = d.area || '';
  document.getElementById('eventMonth').value = d.month || '';
  document.getElementById('eventYear').value = d.year || '';
  document.getElementById('formEventInput').dataset.editId = id;
  openSosmedModal('modalEventInput');
}

function updateEventAnalytics(data) {
  const total = data.length;
  const totalPeserta = data.reduce((sum, d) => sum + d.peserta, 0);
  const totalPS = data.reduce((sum, d) => sum + d.ps, 0);
  const avgClose = total > 0 ? (data.reduce((sum, d) => sum + parseFloat(d.closeRate), 0) / total).toFixed(2) : 0;
  
  document.getElementById('eventTotalCount').textContent = total;
  document.getElementById('eventTotalPeserta').textContent = totalPeserta.toLocaleString('id-ID');
  document.getElementById('eventTotalPS').textContent = totalPS.toLocaleString('id-ID');
  document.getElementById('eventAvgCloseRate').textContent = avgClose + '%';
}

// ===== SOBIZ TABLE =====
function displaySobizTable(filterText) {
  var _raw = loadData('sobiz');
  // Sort descending: newest first
  _raw.sort(function(a,b){ return (b.id||0)-(a.id||0); });
  // Filter by search text
  var data = filterText ? _raw.filter(function(d){ return Object.values(d).join(' ').toLowerCase().indexOf(filterText.toLowerCase())>=0; }) : _raw;
  const tbody = document.getElementById('sobizTableBody');
  if (!tbody) return;
  if (!data.length) { tbody.innerHTML = '<tr><td colspan="99" style="text-align:center;padding:40px;color:var(--text-secondary)"><i class="fa-solid fa-inbox" style="font-size:24px;margin-bottom:8px;display:block"></i>'+(filterText?'Tidak ada data yang cocok dengan pencarian':'Belum ada data')+'</td></tr>'; updateSobizAnalytics([]); return; }
  tbody.innerHTML = data.map(d => \`
    <tr>
      <td>\${(d.registrasi||0).toLocaleString('id-ID')}</td>
      <td>\${(d.leads||0).toLocaleString('id-ID')}</td>
      <td><span class="badge">\${d.leadRate}%</span></td>
      <td>\${(d.agree||0).toLocaleString('id-ID')}</td>
      <td><span class="badge">\${d.agreeRate}%</span></td>
      <td>\${(d.ps||0).toLocaleString('id-ID')}</td>
      <td><span class="badge">\${d.closeRate}%</span></td>
      <td>\${d.month}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editSobizData(\${d.id})"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-delete" onclick="deleteSobiz(\${d.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  \`).join('');
  
  updateSobizAnalytics(data);
}

function deleteSobiz(id) {
  if (confirm('Hapus data ini?')) {
    deleteDataItem('sobiz', id);
    loadAndDisplayAllData();
  }
}

function editSobizData(id) {
  const d = loadData('sobiz').find(x => x.id === id);
  if (!d) return;
  document.getElementById('sobizReg').value = d.registrasi || '';
  document.getElementById('sobizLeads').value = d.leads || '';
  document.getElementById('sobizAgree').value = d.agree || '';
  document.getElementById('sobizPS').value = d.ps || '';
  document.getElementById('sobizMonth').value = d.month || '';
  document.getElementById('sobizYear').value = d.year || '';
  document.getElementById('formSobizInput').dataset.editId = id;
  openSosmedModal('modalSobizInput');
}

function updateSobizAnalytics(data) {
  const totalReg = data.reduce((sum, d) => sum + d.registrasi, 0);
  const totalLeads = data.reduce((sum, d) => sum + d.leads, 0);
  const totalPS = data.reduce((sum, d) => sum + d.ps, 0);
  const avgClose = data.length > 0 ? (data.reduce((sum, d) => sum + parseFloat(d.closeRate), 0) / data.length).toFixed(2) : 0;
  
  document.getElementById('sobizTotalReg').textContent = totalReg.toLocaleString('id-ID');
  document.getElementById('sobizTotalLeads').textContent = totalLeads.toLocaleString('id-ID');
  document.getElementById('sobizTotalPS').textContent = totalPS.toLocaleString('id-ID');
  document.getElementById('sobizAvgCloseRate').textContent = avgClose + '%';
}

// ===== WEBINAR TABLE =====
function displayWebinarTable(filterText) {
  var _raw = loadData('webinar');
  // Sort descending: newest first
  _raw.sort(function(a,b){ return (b.id||0)-(a.id||0); });
  // Filter by search text
  var data = filterText ? _raw.filter(function(d){ return Object.values(d).join(' ').toLowerCase().indexOf(filterText.toLowerCase())>=0; }) : _raw;
  const tbody = document.getElementById('webinarTableBody');
  if (!tbody) return;
  if (!data.length) { tbody.innerHTML = '<tr><td colspan="99" style="text-align:center;padding:40px;color:var(--text-secondary)"><i class="fa-solid fa-inbox" style="font-size:24px;margin-bottom:8px;display:block"></i>'+(filterText?'Tidak ada data yang cocok dengan pencarian':'Belum ada data')+'</td></tr>';  return; }
  tbody.innerHTML = data.map(d => \`
    <tr>
      <td>\${d.name}</td>
      <td>\${d.aktivasi}</td>
      <td>\${d.peserta}</td>
      <td><span class="badge">\${d.attendance}%</span></td>
      <td>\${d.blasting}</td>
      <td>\${d.leads}</td>
      <td><span class="badge">\${d.leadConv}%</span></td>
      <td>\${d.ps}</td>
      <td>\${d.area}</td>
      <td>\${d.month}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editWebinarData(\${d.id})"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-delete" onclick="deleteWebinar(\${d.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  \`).join('');
  
  updateWebinarAnalytics(data);
}

function deleteWebinar(id) {
  if (confirm('Hapus data ini?')) {
    deleteDataItem('webinar', id);
    loadAndDisplayAllData();
  }
}

function editWebinarData(id) {
  const d = loadData('webinar').find(x => x.id === id);
  if (!d) return;
  document.getElementById('webinarName').value = d.name || '';
  document.getElementById('webinarAktivasi').value = d.aktivasi || '';
  document.getElementById('webinarPeserta').value = d.peserta || '';
  document.getElementById('webinarBlasting').value = d.blasting || '';
  document.getElementById('webinarLeads').value = d.leads || '';
  document.getElementById('webinarPS').value = d.ps || '';
  document.getElementById('webinarArea').value = d.area || '';
  document.getElementById('webinarMonth').value = d.month || '';
  document.getElementById('webinarYear').value = d.year || '';
  document.getElementById('formWebinarInput').dataset.editId = id;
  openSosmedModal('modalWebinarInput');
}

function updateWebinarAnalytics(data) {
  const total = data.length;
  const totalPeserta = data.reduce((sum, d) => sum + d.peserta, 0);
  const totalLeads = data.reduce((sum, d) => sum + d.leads, 0);
  const avgSalesConv = total > 0 ? (data.reduce((sum, d) => sum + parseFloat(d.salesConv), 0) / total).toFixed(2) : 0;
  
  document.getElementById('webinarTotalCount').textContent = total;
  document.getElementById('webinarTotalPeserta').textContent = totalPeserta.toLocaleString('id-ID');
  document.getElementById('webinarTotalLeads').textContent = totalLeads.toLocaleString('id-ID');
  document.getElementById('webinarAvgSalesConv').textContent = avgSalesConv + '%';
}

// ===== MEDIA TABLE =====
function displayMediaTable(filterText) {
  var _raw = loadData('media');
  // Sort descending: newest first
  _raw.sort(function(a,b){ return (b.id||0)-(a.id||0); });
  // Filter by search text
  var data = filterText ? _raw.filter(function(d){ return Object.values(d).join(' ').toLowerCase().indexOf(filterText.toLowerCase())>=0; }) : _raw;
  const tbody = document.getElementById('mediaTableBody');
  if (!tbody) return;
  if (!data.length) { tbody.innerHTML = '<tr><td colspan="99" style="text-align:center;padding:40px;color:var(--text-secondary)"><i class="fa-solid fa-inbox" style="font-size:24px;margin-bottom:8px;display:block"></i>'+(filterText?'Tidak ada data yang cocok dengan pencarian':'Belum ada data')+'</td></tr>';  return; }
  tbody.innerHTML = data.map(d => \`
    <tr>
      <td>\${d.nr}</td>
      <td>\${d.portal}</td>
      <td>\${(d.reach||0).toLocaleString('id-ID')}</td>
      <td>\${d.area}</td>
      <td>\${d.month}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editMediaData(\${d.id})"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-delete" onclick="deleteMedia(\${d.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  \`).join('');
  
  updateMediaAnalytics(data);
}

function deleteMedia(id) {
  if (confirm('Hapus data ini?')) {
    deleteDataItem('media', id);
    loadAndDisplayAllData();
  }
}

function editMediaData(id) {
  const d = loadData('media').find(x => x.id === id);
  if (!d) return;
  document.getElementById('mediaNR').value = d.nr || '';
  document.getElementById('mediaPortal').value = d.portal || '';
  document.getElementById('mediaReach').value = d.reach || '';
  document.getElementById('mediaArea').value = d.area || '';
  document.getElementById('mediaMonth').value = d.month || '';
  document.getElementById('mediaYear').value = d.year || '';
  document.getElementById('formMediaInput').dataset.editId = id;
  openSosmedModal('modalMediaInput');
}

function updateMediaAnalytics(data) {
  const totalNR = data.reduce((sum, d) => sum + d.nr, 0);
  const totalPortal = data.reduce((sum, d) => sum + d.portal, 0);
  const totalReach = data.reduce((sum, d) => sum + d.reach, 0);
  const avgReach = data.length > 0 ? (totalReach / data.length).toFixed(0) : 0;
  
  document.getElementById('mediaTotalNR').textContent = totalNR;
  document.getElementById('mediaTotalPortal').textContent = totalPortal;
  document.getElementById('mediaTotalReach').textContent = totalReach.toLocaleString('id-ID');
  document.getElementById('mediaAvgReach').textContent = avgReach.toLocaleString('id-ID');
}

// ===== SENTIMENT TABLE =====
function displaySentimentTable(filterText) {
  var _raw = loadData('sentiment');
  // Sort descending: newest first
  _raw.sort(function(a,b){ return (b.id||0)-(a.id||0); });
  // Filter by search text
  var data = filterText ? _raw.filter(function(d){ return Object.values(d).join(' ').toLowerCase().indexOf(filterText.toLowerCase())>=0; }) : _raw;
  const tbody = document.getElementById('sentimentTableBody');
  if (!tbody) return;
  if (!data.length) { tbody.innerHTML = '<tr><td colspan="99" style="text-align:center;padding:40px;color:var(--text-secondary)"><i class="fa-solid fa-inbox" style="font-size:24px;margin-bottom:8px;display:block"></i>'+(filterText?'Tidak ada data yang cocok dengan pencarian':'Belum ada data')+'</td></tr>';  return; }
  tbody.innerHTML = data.map(d => \`
    <tr>
      <td>\${d.mention}</td>
      <td>\${d.positive}</td>
      <td><span class="badge up">\${d.positivePct}%</span></td>
      <td>\${d.neutral}</td>
      <td><span class="badge">\${d.neutralPct}%</span></td>
      <td>\${d.negative}</td>
      <td><span class="badge down">\${d.negativePct}%</span></td>
      <td>\${d.area}</td>
      <td>\${d.month}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editSentimentData(\${d.id})"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-delete" onclick="deleteSentiment(\${d.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  \`).join('');
  
  updateSentimentAnalytics(data);
}

function deleteSentiment(id) {
  if (confirm('Hapus data ini?')) {
    deleteDataItem('sentiment', id);
    loadAndDisplayAllData();
  }
}

function editSentimentData(id) {
  const d = loadData('sentiment').find(x => x.id === id);
  if (!d) return;
  document.getElementById('sentimentMention').value = d.mention || '';
  document.getElementById('sentimentPositive').value = d.positive || '';
  document.getElementById('sentimentNegative').value = d.negative || '';
  document.getElementById('sentimentNeutral').value = d.neutral || '';
  document.getElementById('sentimentArea').value = d.area || '';
  document.getElementById('sentimentMonth').value = d.month || '';
  document.getElementById('sentimentYear').value = d.year || '';
  document.getElementById('formSentimentInput').dataset.editId = id;
  openSosmedModal('modalSentimentInput');
}

function updateSentimentAnalytics(data) {
  const totalMention = data.reduce((sum, d) => sum + d.mention, 0);
  const totalPos = data.reduce((sum, d) => sum + d.positive, 0);
  const totalNeg = data.reduce((sum, d) => sum + d.negative, 0);
  const totalNeu = data.reduce((sum, d) => sum + d.neutral, 0);
  
  const posPct = totalMention > 0 ? ((totalPos / totalMention) * 100).toFixed(2) : 0;
  const negPct = totalMention > 0 ? ((totalNeg / totalMention) * 100).toFixed(2) : 0;
  const neuPct = totalMention > 0 ? ((totalNeu / totalMention) * 100).toFixed(2) : 0;
  
  document.getElementById('sentimentTotalMention').textContent = totalMention;
  document.getElementById('sentimentPositivePct').textContent = posPct + '%';
  document.getElementById('sentimentNegativePct').textContent = negPct + '%';
  document.getElementById('sentimentNeutralPct').textContent = neuPct + '%';
}

// ===== SEARCH & FILTER =====
function searchTable(type, searchText) {
  const data = loadData(type).filter(d => {
    const values = Object.values(d).join(' ').toLowerCase();
    return values.includes(searchText.toLowerCase());
  });
  
  switch(type) {
    case 'kol':
      const tbodyKol = document.getElementById('kolTableBody');
      if (tbodyKol) {
        tbodyKol.innerHTML = data.map(d => \`
          <tr>
            <td>\${d.campaignName}</td>
            <td>\${d.name}</td>
            <td>\${d.platform}</td>
            <td>\${(d.impression||0).toLocaleString('id-ID')}</td>
            <td>\${(d.engagement||0).toLocaleString('id-ID')}</td>
            <td>\${(d.likes||0).toLocaleString('id-ID')}</td>
            <td><span class="badge">\${d.engRate}%</span></td>
            <td>\${d.area}</td>
            <td>\${d.month}</td>
            <td>
              <div class="action-buttons">
                <button class="btn-delete" onclick="deleteKol(\${d.id})"><i class="fa-solid fa-trash"></i></button>
              </div>
            </td>
          </tr>
        \`).join('');
      }
      break;
  }
}

function updateAllAnalytics() {
  updateKolAnalytics(loadData('kol'));
  updateEventAnalytics(loadData('event'));
  updateSobizAnalytics(loadData('sobiz'));
  updateWebinarAnalytics(loadData('webinar'));
  updateMediaAnalytics(loadData('media'));
  updateSentimentAnalytics(loadData('sentiment'));
}


/* =====================================================================
   DMO TREG3 — ENHANCEMENTS
   Real Excel data rendering, year switcher, Excel import, manual input,
   settings & helpers. Appended on top of the original NEXUS engine so
   that ALL original features remain intact.
===================================================================== */
(function () {
  'use strict';

  const D = window.DMO_DATA || {};
  const MID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const SUMKEY = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
  const CHANNELS = ['Instagram', 'Facebook', 'TikTok', 'Youtube', 'Twitter', 'Linkedin'];
  const COLORS = {
    Instagram: '#e1306c', Facebook: '#1877f2', TikTok: '#000000',
    Youtube: '#ff0000', Twitter: '#1da1f2', Linkedin: '#0077b5'
  };
  const C = { indigo: '#6366f1', violet: '#8b5cf6', cyan: '#06b6d4', emerald: '#10b981', amber: '#f59e0b', rose: '#f43f5e', blue: '#0ea5e9', pink: '#ec4899', red: '#ef4444', teal: '#14b8a6', slate: '#64748b' };

  /* ---------- formatting helpers ---------- */
  function fmt(n) { if (n == null || isNaN(n)) return '0'; return Math.round(Number(n)).toLocaleString('id-ID'); }
  function rupiah(n) { return 'Rp ' + fmt(n); }
  function pct(part, whole) { if (!whole) return '0%'; return (part / whole * 100).toFixed(1) + '%'; }
  function num(v) { const n = Number(v); return isNaN(n) ? 0 : n; }
  function alpha(hex, a) { return hex + Math.round(a * 255).toString(16).padStart(2, '0'); }

  /* ---------- toast ---------- */
  function toast(msg, type) {
    const wrap = document.getElementById('toastWrap');
    if (!wrap) return;
    const icon = type === 'success' ? 'circle-check' : type === 'error' ? 'circle-exclamation' : 'circle-info';
    const t = document.createElement('div');
    t.className = 'toast ' + (type || 'info');
    t.innerHTML = '<i class="fa-solid fa-' + icon + '"></i><span>' + msg + '</span>';
    wrap.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 3200);
  }

  /* ---------- data accessors ---------- */
  function adsY(year) {
    if (year === 'all') {
      var merged = {};
      Object.keys(D.ads || {}).forEach(function(yr) {
        var src = D.ads[yr];
        Object.keys(src).forEach(function(key) {
          if (!merged[key]) merged[key] = { ytd: 0, m: new Array(12).fill(0) };
          merged[key].ytd += num(src[key].ytd || 0);
          if (src[key].m) src[key].m.forEach(function(v, i) { merged[key].m[i] += num(v); });
        });
      });
      return merged;
    }
    return (D.ads && D.ads[year]) ? D.ads[year] : {};
  }
  function adsYTD(year, key) { const a = adsY(year); return a[key] ? num(a[key].ytd) : 0; }
  function adsMon(year, key) { const a = adsY(year); return a[key] ? a[key].m.map(num) : new Array(12).fill(0); }

  // sosmed monthly summary per area -> arrays of 12
  function smArea(area, year) {
    if (year === 'all') {
      var c = { foll:new Array(12).fill(0), eng:new Array(12).fill(0), imp:new Array(12).fill(0), post:new Array(12).fill(0) };
      // Followers = stok: ambil dari tahun TERBARU saja. Lainnya = kumulatif.
      var follYear = null;
      var yearKeys = Object.keys((D.sosmed && D.sosmed.summary) || {}).filter(function(k){ return k.indexOf('area' + area + '_') === 0; }).sort();
      yearKeys.forEach(function(k) {
        var obj = D.sosmed.summary[k];
        var yr = k.split('_')[1] || '';
        SUMKEY.forEach(function(sk, i) {
          var m = obj[sk] || {};
          c.eng[i] += num(m.Engagement); c.imp[i] += num(m.Impression); c.post[i] += num(m['Total Post']);
          if (num(m.Followers) > 0) { if (!follYear || yr >= follYear) { follYear = yr; c.foll[i] = num(m.Followers); } }
        });
      });
      return c;
    }
    const obj = (D.sosmed && D.sosmed.summary && D.sosmed.summary['area' + area + '_' + year]) || {};
    const foll = [], eng = [], imp = [], post = [];
    SUMKEY.forEach(k => {
      const m = obj[k] || {};
      foll.push(num(m.Followers)); eng.push(num(m.Engagement));
      imp.push(num(m.Impression)); post.push(num(m['Total Post']));
    });
    return { foll, eng, imp, post };
  }
  // combined both areas
  function smCombined(year) {
    const a1 = smArea(1, year), a2 = smArea(2, year);
    const foll = [], eng = [], imp = [], post = [];
    for (let i = 0; i < 12; i++) {
      foll.push(a1.foll[i] + a2.foll[i]);
      eng.push(a1.eng[i] + a2.eng[i]);
      imp.push(a1.imp[i] + a2.imp[i]);
      post.push(a1.post[i] + a2.post[i]);
    }
    // followers = stock metric. Combined total must be the latest known
    // value of EACH area added together (areas may report in different
    // months), not the last non-zero month of the summed series.
    const lastNZ = (arr) => { for (let i = 11; i >= 0; i--) { if (arr[i] > 0) return arr[i]; } return 0; };
    const totalFollowers = lastNZ(a1.foll) + lastNZ(a2.foll);
    return {
      a1, a2, foll, eng, imp, post,
      totalFollowers,
      totalEng: eng.reduce((s, v) => s + v, 0),
      totalImp: imp.reduce((s, v) => s + v, 0),
      totalPost: post.reduce((s, v) => s + v, 0)
    };
  }
  // platform engagement share for a year (sum both areas, all months, from detail)
  function platformEng(year) {
    const out = {}; CHANNELS.forEach(c => out[c] = 0);
    const years = year === 'all'
      ? Object.keys((D.sosmed && D.sosmed.detail) || {}).map(function(k){ return k.split('_')[1]; }).filter(function(v,i,a){ return v && a.indexOf(v)===i; })
      : [year];
    [1, 2].forEach(area => {
      years.forEach(function(yr) {
        const det = (D.sosmed && D.sosmed.detail && D.sosmed.detail['area' + area + '_' + yr]) || {};
        Object.keys(det).forEach(mk => {
          const m = det[mk] || {};
          CHANNELS.forEach(c => { if (m[c] && m[c].Engagement) out[c] += num(m[c].Engagement); });
        });
      });
    });
    return out;
  }

  /* ---------- chart config helpers ---------- */
  function legendTop() {
    return { display: true, position: 'top', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true, pointStyleWidth: 8 } };
  }
  function lineDS(label, data, color, fill) {
    return { label: label, data: data, borderColor: color, backgroundColor: fill ? alpha(color, 0.10) : color, tension: 0.4, fill: !!fill, pointRadius: 2.5, pointBackgroundColor: color, borderWidth: 2 };
  }
  function lineChart(id, labels, datasets) {
    safeChart(id, { type: 'line', data: { labels, datasets }, options: { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: legendTop() } } });
  }
  function barChart(id, labels, datasets, horizontal) {
    const o = { ...baseChartOptions(), plugins: { ...baseChartOptions().plugins, legend: datasets.length > 1 ? legendTop() : { display: false } } };
    if (horizontal) o.indexAxis = 'y';
    safeChart(id, { type: 'bar', data: { labels, datasets }, options: o });
  }
  function doughnut(id, labels, data, colors) {
    safeChart(id, {
      type: 'doughnut',
      data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 2, borderColor: isDark() ? '#1e293b' : '#fff' }] },
      options: { ...baseChartOptions(), cutout: '62%', scales: {}, plugins: { legend: { display: true, position: 'bottom', labels: { color: textColor(), font: { family: 'DM Sans', size: 11 }, usePointStyle: true, padding: 12 } }, tooltip: baseChartOptions().plugins.tooltip } }
    });
  }

  /* ---------- stat card setter (uses original animateCounters) ---------- */
  function setTarget(id, value, prefix) {
    const el = document.getElementById(id);
    if (!el) return;
    const v = Math.round(num(value));
    el.setAttribute('data-target', v);
    if (prefix) el.setAttribute('data-prefix', prefix);
    // Write the value directly so elements that aren't ".stat-value"
    // (e.g. the Area Comparison <strong> stats) are populated too.
    el.textContent = (prefix ? prefix + ' ' : '') + v.toLocaleString('id-ID');
  }
  function setText(id, text) { const el = document.getElementById(id); if (el) el.textContent = text; }

  /* =================================================================
     OVERVIEW
  ================================================================= */
  function renderOverview(year) {
    var oMF = (document.getElementById('ovrMonthFilter')||{}).value||'all';
    // Ads monthly helper (reuse mi, num, readLS, MAN_ADS from scope)
    function ovrAdsMon(key) {
      var AMAP2={'Impression':'imp','Traffic':'traffic','Leads':'leads','Valid Leads':'valid','Verified Leads':'verified','Agree':'agree','PS':'ps','Spent':'spend'};
      var field=AMAP2[key], arr=new Array(12).fill(0);
      if(year==='all'){
        if(D.ads && Object.keys(D.ads).length){ Object.keys(D.ads).forEach(function(yr){var o=D.ads[yr];if(o&&o[key]&&o[key].m)o[key].m.forEach(function(v,i){arr[i]+=v;});}); return arr; }
        if(typeof readLS==='function'){readLS(MAN_ADS).forEach(function(r){var idx2=mi(r.month);if(idx2<0)return;arr[idx2]+=num(r[field]||0);});}
        return arr;
      }
      if(D.ads&&D.ads[year]&&D.ads[year][key])return D.ads[year][key].m.slice();
      if(typeof readLS==='function'){readLS(MAN_ADS).forEach(function(r){
        if(String(r.year)!==String(year))return;
        var idx=mi(r.month);if(idx<0)return;arr[idx]+=num(r[field]||0);
      });}return arr;
    }
    function ovrAdsSum(key){
      var mon=ovrAdsMon(key);
      if(oMF==='all')return mon.reduce(function(a,b){return a+b;},0);
      if(oMF==='Q1')return mon[0]+mon[1]+mon[2];if(oMF==='Q2')return mon[3]+mon[4]+mon[5];
      if(oMF==='Q3')return mon[6]+mon[7]+mon[8];if(oMF==='Q4')return mon[9]+mon[10]+mon[11];
      var idx=parseInt(oMF);return(idx>=0&&idx<12)?mon[idx]:mon.reduce(function(a,b){return a+b;},0);
    }
    // Sosmed filtered helper
    function ovrSmSum(metricArr) {
      if(oMF==='all')return metricArr.reduce(function(a,b){return a+b;},0);
      if(oMF==='Q1')return metricArr[0]+metricArr[1]+metricArr[2];if(oMF==='Q2')return metricArr[3]+metricArr[4]+metricArr[5];
      if(oMF==='Q3')return metricArr[6]+metricArr[7]+metricArr[8];if(oMF==='Q4')return metricArr[9]+metricArr[10]+metricArr[11];
      var idx=parseInt(oMF);return(idx>=0&&idx<12)?metricArr[idx]:metricArr.reduce(function(a,b){return a+b;},0);
    }
    // Sosmed combined (Area 1 + Area 2)
    var sm;
    var _sm=smCombined(year); sm={totalEng:ovrSmSum(_sm.eng||_sm.a1.eng.map(function(v,i){return v+_sm.a2.eng[i];})), totalFollowers:ovrSmSum(_sm.foll||_sm.a1.foll.map(function(v,i){return v+_sm.a2.foll[i];})), a1:_sm.a1, a2:_sm.a2};
    setTarget('ovrImpression', ovrAdsSum('Impression'));
    setTarget('ovrTraffic', ovrAdsSum('Traffic'));
    setTarget('ovrLeads', ovrAdsSum('Leads'));
    setTarget('ovrSales', ovrAdsSum('PS'));
    setTarget('ovrEngagement', sm.totalEng);
    setTarget('ovrFollowers', sm.totalFollowers);
    setTarget('ovrSpend', ovrAdsSum('Spent'), 'Rp');
    const ps = ovrAdsSum('PS');
    setTarget('ovrCPS', ps ? ovrAdsSum('Spent') / ps : 0, 'Rp');
    animateCounters(document.getElementById('page-overview'));

    setText('ovrImpressionChg', 'YTD ' + year);
    setText('ovrTrendSub', 'Impression (K), Leads & Sales — ' + year);

    // trend chart — dual-axis so Impression (large scale) doesn't flatten Leads & Sales
    safeChart('trendChart', {
      type: 'line',
      data: {
        labels: MID,
        datasets: [
          Object.assign(lineDS('Impression (K)', ovrAdsMon('Impression').map(v => Math.round(v / 1000)), C.indigo, true), { yAxisID: 'y1' }),
          Object.assign(lineDS('Leads', ovrAdsMon('Leads'), C.emerald, true), { yAxisID: 'y' }),
          Object.assign(lineDS('Sales (PS)', ovrAdsMon('PS'), C.amber, true), { yAxisID: 'y' })
        ]
      },
      options: {
        ...baseChartOptions(),
        plugins: { ...baseChartOptions().plugins, legend: legendTop() },
        scales: {
          x: { grid: { color: gridColor() }, ticks: { color: textColor() } },
          y: { position: 'left', grid: { color: gridColor() }, ticks: { color: textColor() }, title: { display: true, text: 'Leads / Sales', color: textColor() } },
          y1: { position: 'right', grid: { drawOnChartArea: false }, ticks: { color: textColor() }, title: { display: true, text: 'Impression (K)', color: textColor() } }
        }
      }
    });

    // platform engagement doughnut
    const pe = platformEng(year);
    const peVals = CHANNELS.map(c => pe[c]);
    const peTotal = peVals.reduce((s, v) => s + v, 0);
    if (peTotal > 0) {
      doughnut('platformChart', CHANNELS, peVals, CHANNELS.map(c => COLORS[c]));
    } else {
      doughnut('platformChart', ['Belum ada data sosmed'], [1], ['#cbd5e1']);
    }

    // area engagement bar (Area1 vs Area2)
    const a1e = sm.a1.eng.reduce((s, v) => s + v, 0);
    const a2e = sm.a2.eng.reduce((s, v) => s + v, 0);
    barChart('areaChart', ['Area 1 (Jateng DIY)', 'Area 2 (JBN)'], [
      { label: 'Engagement YTD', data: [a1e, a2e], backgroundColor: [C.indigo, C.amber], borderRadius: 8, barThickness: 60 }
    ]);

    // efficiency: monthly CPL vs CPS (computed per month from Spend/Leads/PS)
    const effSpend = ovrAdsMon('Spent'), effLeads = ovrAdsMon('Leads'), effPS = ovrAdsMon('PS');
    const effCPL = effSpend.map((v, i) => effLeads[i] ? Math.round(v / effLeads[i]) : 0);
    const effCPS = effSpend.map((v, i) => effPS[i] ? Math.round(v / effPS[i]) : 0);
    lineChart('efficiencyChart', MID, [
      lineDS('CPL (Rp)', effCPL, C.emerald, false),
      lineDS('CPS (Rp)', effCPS, C.amber, false)
    ]);

    // funnel
    buildFunnel('ovrFunnel', year);

    // insight chips
    const leadsTotal = ovrAdsSum('Leads');
    const cpl = leadsTotal ? Math.round(ovrAdsSum('Spent') / leadsTotal) : 0;
    const cps2 = ps ? Math.round(ovrAdsSum('Spent') / ps) : 0;
    const leadRate = pct(ovrAdsSum('Leads'), ovrAdsSum('Traffic'));
    const closeRate = pct(ps, ovrAdsSum('Leads'));
    insight('ovrInsight', [
      ['fa-bullseye', 'Close Rate (Leads→PS)', closeRate],
      ['fa-filter', 'Lead Rate (Traffic→Leads)', leadRate],
      ['fa-user-tag', 'Cost / Lead (CPL)', rupiah(cpl)],
      ['fa-coins', 'Cost / Sale (CPS)', rupiah(cps2)],
      ['fa-users', 'Followers Sosmed', fmt(sm.totalFollowers)]
    ]);
  }

  function buildFunnel(elId, year) {
    const el = document.getElementById(elId);
    if (!el) return;
    const steps = [
      ['Impression', adsYTD(year, 'Impression'), C.indigo],
      ['Traffic', adsYTD(year, 'Traffic'), C.blue],
      ['Leads', adsYTD(year, 'Leads'), C.cyan],
      ['Valid Leads', adsYTD(year, 'Valid Leads'), C.emerald],
      ['Verified Leads', adsYTD(year, 'Verified Leads'), C.pink],
      ['Agree', adsYTD(year, 'Agree'), C.amber],
      ['PS (Sales)', adsYTD(year, 'PS'), C.rose]
    ];
    const max = Math.max(...steps.map(s => s[1]), 1);
    el.innerHTML = steps.map((s, i) => {
      const w = Math.max(28, Math.round(30 + 70 * (s[1] / max)));
      const conv = i === 0 ? '' : ' · ' + pct(s[1], steps[i - 1][1]);
      return '<div class="funnel-step"><div class="funnel-bar" style="--w:' + w + '%;--color:' + s[2] + '">' +
        '<span class="funnel-label">' + s[0] + conv + '</span>' +
        '<span class="funnel-val">' + fmt(s[1]) + '</span></div></div>';
    }).join('');
  }

  function insight(elId, chips) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = chips.map(c =>
      '<div class="insight-chip"><i class="fa-solid ' + c[0] + '"></i> ' + c[1] + ': <strong>' + c[2] + '</strong></div>'
    ).join('');
  }

  /* =================================================================
     ADS / PILAR
  ================================================================= */
  function renderAds(year) {
    // Filter bulan/quartal
    var mf=(document.getElementById('adsMonthFilter')||{}).value||'all';
    // Bangun array bulanan dari raw data
    function adsMonFiltered(year,key){
      var AMAP2={'Impression':'imp','Traffic':'traffic','Leads':'leads','Valid Leads':'valid','Verified Leads':'verified','Agree':'agree','PS':'ps','Spent':'spend'};
      var field=AMAP2[key];
      var arr=new Array(12).fill(0);
      // Dari D.ads (synced)
      if(year==='all'){
        if(D.ads && Object.keys(D.ads).length){ Object.keys(D.ads).forEach(function(yr){var o=D.ads[yr];if(o&&o[key]&&o[key].m)o[key].m.forEach(function(v,i){arr[i]+=v;});}); return arr; }
        if(typeof readLS==='function'){readLS(MAN_ADS).forEach(function(r){var idx3=mi(r.month);if(idx3<0)return;arr[idx3]+=num(r[field]||0);});}
        return arr;
      }
      if(D.ads&&D.ads[year]&&D.ads[year][key])return D.ads[year][key].m.slice();
      if(typeof readLS==='function'){
        readLS(MAN_ADS).forEach(function(r){
          if(year!=='all'&&String(r.year)!==String(year))return;
          var idx=mi(r.month);if(idx<0)return;
          arr[idx]+=num(r[field]||0);
        });
      }
      return arr;
    }
    function adsFiltered(year,key){
      var mon=adsMonFiltered(year,key);
      if(mf==='all')return mon.reduce(function(a,b){return a+b;},0);
      if(mf==='Q1')return mon[0]+mon[1]+mon[2];
      if(mf==='Q2')return mon[3]+mon[4]+mon[5];
      if(mf==='Q3')return mon[6]+mon[7]+mon[8];
      if(mf==='Q4')return mon[9]+mon[10]+mon[11];
      var idx=parseInt(mf);return(idx>=0&&idx<12)?mon[idx]:mon.reduce(function(a,b){return a+b;},0);
    }
    setTarget('adsImpression', adsFiltered(year, 'Impression'));
    setTarget('adsTraffic', adsFiltered(year, 'Traffic'));
    setTarget('adsLeads', adsFiltered(year, 'Leads'));
    setTarget('adsValid', adsFiltered(year, 'Valid Leads'));
    setTarget('adsVerified', adsFiltered(year, 'Verified Leads'));
    setTarget('adsAgree', adsFiltered(year, 'Agree'));
    setTarget('adsSales', adsFiltered(year, 'PS'));
    setTarget('adsSpend', adsFiltered(year, 'Spent'), 'Rp');
    animateCounters(document.getElementById('page-ads'));

    // formula values
    const imp = adsFiltered(year, 'Impression'), tr = adsFiltered(year, 'Traffic'),
      lead = adsFiltered(year, 'Leads'), verified = adsFiltered(year, 'Verified Leads'), agree = adsFiltered(year, 'Agree'),
      ps = adsFiltered(year, 'PS'), spent = adsFiltered(year, 'Spent');
    setText('fCPC', rupiah(tr ? spent / tr : 0));
    setText('fCPL', rupiah(lead ? spent / lead : 0));
    setText('fCPS', rupiah(ps ? spent / ps : 0));
    setText('fCTR', pct(tr, imp));
    setText('fLeadRate', pct(lead, tr));
    setText('fCloseRate', pct(ps, lead));
    setText('adsSpendSub', 'Spend vs Sales bulanan — ' + year);
    setText('adsLeadsSub', 'Leads vs Sales bulanan — ' + year);

    safeChart('spendSalesChart', {
      type: 'bar',
      data: {
        labels: MID,
        datasets: [
          { label: 'Spend (Rp jt)', data: adsMonFiltered(year, 'Spent').map(v => Math.round(v / 1e6)), backgroundColor: alpha(C.red, 0.75), borderRadius: 4, yAxisID: 'y' },
          { label: 'Sales (PS)', data: adsMonFiltered(year, 'PS'), type: 'line', borderColor: C.emerald, backgroundColor: alpha(C.emerald, 0.10), tension: 0.4, pointRadius: 3, pointBackgroundColor: C.emerald, borderWidth: 2, fill: true, yAxisID: 'y1' }
        ]
      },
      options: {
        ...baseChartOptions(),
        plugins: { ...baseChartOptions().plugins, legend: legendTop() },
        scales: {
          x: { grid: { color: gridColor() }, ticks: { color: textColor() } },
          y: { position: 'left', grid: { color: gridColor() }, ticks: { color: textColor() }, title: { display: true, text: 'Spend (Rp jt)', color: textColor() } },
          y1: { position: 'right', grid: { drawOnChartArea: false }, ticks: { color: textColor() }, title: { display: true, text: 'Sales (PS)', color: textColor() } }
        }
      }
    });
    lineChart('leadsSalesChart', MID, [
      lineDS('Leads', adsMonFiltered(year, 'Leads'), C.cyan, true),
      lineDS('Sales (PS)', adsMon(year, 'PS'), C.amber, true)
    ]);
    // conversion funnel (horizontal bar) — includes Verified Leads stage
    barChart('conversionChart',
      ['Impression', 'Traffic', 'Leads', 'Valid', 'Verified', 'Agree', 'PS'],
      [{ label: 'Funnel', data: [imp, tr, lead, adsFiltered(year, 'Valid Leads'), verified, agree, ps], backgroundColor: [C.indigo, C.blue, C.cyan, C.emerald, C.pink, C.amber, C.rose], borderRadius: 6 }],
      true);
    // CPC / CPL / CPS trend — computed per month from Spend ÷ Traffic/Leads/PS
    const cpcSpend = adsMonFiltered(year, 'Spent'), cpcTraffic = adsMonFiltered(year, 'Traffic'),
      cpcLeads = adsMonFiltered(year, 'Leads'), cpcPS = adsMonFiltered(year, 'PS');
    lineChart('cpcChart', MID, [
      lineDS('CPC (Rp)', cpcSpend.map((v, i) => cpcTraffic[i] ? Math.round(v / cpcTraffic[i]) : 0), C.violet, false),
      lineDS('CPL (Rp)', cpcSpend.map((v, i) => cpcLeads[i] ? Math.round(v / cpcLeads[i]) : 0), C.amber, false),
      lineDS('CPS (Rp)', cpcSpend.map((v, i) => cpcPS[i] ? Math.round(v / cpcPS[i]) : 0), C.rose, false)
    ]);
  }

  /* =================================================================
     SOCIAL MEDIA
  ================================================================= */
  /* ----- per-platform reporting helpers ----- */
  const PLAT_LABEL = { Ringkasan: 'Ringkasan', Instagram: 'Instagram', Facebook: 'Facebook', TikTok: 'TikTok', Youtube: 'YouTube', Twitter: 'Twitter/X', Linkedin: 'LinkedIn' };
  const PLAT_ICON = { Ringkasan: 'fa-solid fa-grip', Instagram: 'fa-brands fa-instagram', Facebook: 'fa-brands fa-facebook', TikTok: 'fa-brands fa-tiktok', Youtube: 'fa-brands fa-youtube', Twitter: 'fa-brands fa-x-twitter', Linkedin: 'fa-brands fa-linkedin' };
  const PLAT_COLOR = { Ringkasan: C.indigo, Instagram: '#e1306c', Facebook: '#1877f2', TikTok: '#111111', Youtube: '#ff0000', Twitter: '#1da1f2', Linkedin: '#0077b5' };
  const SEG_LABEL = { all: 'Semua Area', '1': 'Area 1', '2': 'Area 2' };
  const smState = { plat: 'Ringkasan', seg: 'all' };

  // per-channel monthly arrays from DETAIL data (each area has its own accounts)
  function smChannel(platform, area, year) {
    if (year === 'all') {
      // Sama seperti smArea: Followers = stok (ambil tahun terbaru yang ada
      // datanya), metrik lain (Engagement/Impression/Post) dikumulatifkan.
      // Sebelumnya fungsi ini TIDAK menangani year==='all' sama sekali,
      // sehingga tab platform (Instagram/Facebook/TikTok/dst) selalu kosong
      // saat filter "Semua Tahun" dipilih meskipun tab "Ringkasan" (yang
      // memakai smArea) tampil normal.
      var c = { foll:new Array(12).fill(0), eng:new Array(12).fill(0), imp:new Array(12).fill(0), post:new Array(12).fill(0) };
      var follYear = null;
      var yearKeys = Object.keys((D.sosmed && D.sosmed.detail) || {}).filter(function(k){ return k.indexOf('area' + area + '_') === 0; }).sort();
      yearKeys.forEach(function(k) {
        var det = D.sosmed.detail[k] || {};
        var yr = k.split('_')[1] || '';
        SUMKEY.forEach(function(sk, i) {
          var m = (det[sk] && det[sk][platform]) || {};
          c.eng[i] += num(m.Engagement); c.imp[i] += num(m.Impression); c.post[i] += num(m['Total Post']);
          if (num(m.Followers) > 0) { if (!follYear || yr >= follYear) { follYear = yr; c.foll[i] = num(m.Followers); } }
        });
      });
      return c;
    }
    const det = (D.sosmed && D.sosmed.detail && D.sosmed.detail['area' + area + '_' + year]) || {};
    const foll = [], eng = [], imp = [], post = [];
    SUMKEY.forEach(k => {
      const m = (det[k] && det[k][platform]) || {};
      foll.push(num(m.Followers)); eng.push(num(m.Engagement));
      imp.push(num(m.Impression)); post.push(num(m['Total Post']));
    });
    return { foll, eng, imp, post };
  }
  function smScopeArea(platform, area, year) {
    return platform === 'Ringkasan' ? smArea(area, year) : smChannel(platform, area, year);
  }
  function combineAB(a, b) {
    const foll = [], eng = [], imp = [], post = [];
    for (let i = 0; i < 12; i++) { foll.push(a.foll[i] + b.foll[i]); eng.push(a.eng[i] + b.eng[i]); imp.push(a.imp[i] + b.imp[i]); post.push(a.post[i] + b.post[i]); }
    return { foll, eng, imp, post };
  }
  // seg: 'all' = Area 1 + Area 2, '1' = Area 1, '2' = Area 2
  function smScope(platform, seg, year) {
    const a1 = smScopeArea(platform, 1, year), a2 = smScopeArea(platform, 2, year);
    let s; if (seg === '1') s = a1; else if (seg === '2') s = a2; else s = combineAB(a1, a2);
    return { a1, a2, foll: s.foll, eng: s.eng, imp: s.imp, post: s.post };
  }
  function lastVal(arr) { for (let i = 11; i >= 0; i--) if (arr[i] > 0) return arr[i]; return 0; }
  function sumArr(arr) { return arr.reduce((s, v) => s + v, 0); }
  // per-channel engagement for a segment (for the share doughnut)
  function platformEngSeg(seg, year) {
    const out = {}; CHANNELS.forEach(c => out[c] = 0);
    const areas = seg === '1' ? [1] : seg === '2' ? [2] : [1, 2];
    const years = year === 'all'
      ? Object.keys((D.sosmed && D.sosmed.detail) || {}).map(function(k){ return k.split('_')[1]; }).filter(function(v,i,a){ return v && a.indexOf(v)===i; })
      : [year];
    areas.forEach(area => {
      years.forEach(function(yr) {
        const det = (D.sosmed && D.sosmed.detail && D.sosmed.detail['area' + area + '_' + yr]) || {};
        Object.keys(det).forEach(mk => {
          const m = det[mk] || {};
          CHANNELS.forEach(c => { if (m[c] && m[c].Engagement) out[c] += num(m[c].Engagement); });
        });
      });
    });
    return out;
  }

  /* ----- editable sosmed KPI (per platform|segment) ----- */
  function smKpiKey() { return smState.plat + '|' + smState.seg; }
  function getSmKpiAll() { try { return JSON.parse(localStorage.getItem('dmo_sosmed_kpi') || '{}'); } catch (e) { return {}; } }
  function getSmKpi() { return getSmKpiAll()[smKpiKey()] || {}; }
  function saveSmKpiVals(v) { const all = getSmKpiAll(); all[smKpiKey()] = v; localStorage.setItem('dmo_sosmed_kpi', JSON.stringify(all)); }
  function clearSmKpi() { const all = getSmKpiAll(); delete all[smKpiKey()]; localStorage.setItem('dmo_sosmed_kpi', JSON.stringify(all)); }
  // status: Kurang (<95%), Pas (95-105%), Lebih (>105%)
  function kpiStatus(actual, target) {
    if (!target || target <= 0) return { label: 'Belum di-set', cls: 'none', icon: 'fa-minus' };
    const r = actual / target;
    if (r < 0.95) return { label: 'Kurang', cls: 'kurang', icon: 'fa-arrow-down' };
    if (r <= 1.05) return { label: 'Pas', cls: 'pas', icon: 'fa-check' };
    return { label: 'Lebih', cls: 'lebih', icon: 'fa-arrow-up' };
  }

  function renderSocialMedia(year) {
    const plat = smState.plat, seg = smState.seg;
    // Month/quartal filter (sama seperti Overview & Ads)
    var smMF = (document.getElementById('smMonthFilter')||{}).value||'all';
    function smFilterSum(arr) {
      if(smMF==='all') return sumArr(arr);
      if(smMF==='Q1') return arr[0]+arr[1]+arr[2];
      if(smMF==='Q2') return arr[3]+arr[4]+arr[5];
      if(smMF==='Q3') return arr[6]+arr[7]+arr[8];
      if(smMF==='Q4') return arr[9]+arr[10]+arr[11];
      var idx=parseInt(smMF); return (idx>=0&&idx<12)?arr[idx]:sumArr(arr);
    }
    function smFilterLast(arr) {
      if(smMF==='all') return lastVal(arr);
      if(smMF.charAt(0)==='Q') { var q=parseInt(smMF.charAt(1)),s=(q-1)*3; for(var i=s+2;i>=s;i--) if(arr[i]) return arr[i]; return 0; }
      var idx=parseInt(smMF); return (idx>=0&&idx<12)?arr[idx]:lastVal(arr);
    }
    const sc = smScope(plat, seg, year);
    const pcolor = PLAT_COLOR[plat] || C.indigo;

    // Followers is a stock metric. For "Semua Area" the correct total is the
    // latest known followers of Area 1 + Area 2 (each area separately), not the
    // last non-zero month of the combined series (which would equal Area 2 alone
    // whenever Area 1 has no value in that final month).
    // Followers = stock metric: ambil dari tahun TERBARU yang ada datanya
    var followers;
    if (year === 'all') {
      // Cari tahun terbaru yang punya data followers, tapi tetap hormati
      // filter bulan/kuartal (smMF) supaya followers ikut ter-update saat
      // difilter, bukan selalu menampilkan angka terakhir tanpa syarat.
      //
      // PENTING: sebelumnya baris ini SELALU memanggil smArea() (data
      // Ringkasan/gabungan semua platform), berapa pun platform (plat) yang
      // sedang aktif. Akibatnya saat filter "Semua Tahun" dipilih, klik ke
      // tab platform apa pun (Instagram/TikTok/dst) followers-nya tetap
      // menampilkan angka Ringkasan, tidak per-platform — termasuk TikTok,
      // yang datanya seolah "tidak terintegrasi" karena angkanya sama
      // seperti Ringkasan alih-alih followers TikTok itu sendiri.
      // Perbaikan: gunakan smScopeArea(plat, area, year) yang otomatis
      // memilih smArea (utk Ringkasan) atau smChannel (utk platform
      // spesifik), dan cari followers TERBARU tiap area SECARA independen
      // (konsisten dengan pola smCombined di atas), bukan mensyaratkan
      // kedua area punya data di tahun yang sama persis.
      function _latestFollForArea(ar) {
        for (var _fy = 2030; _fy >= 2020; _fy--) {
          var _sa = smScopeArea(plat, ar, String(_fy));
          var _f = smFilterLast(_sa.foll);
          if (_f > 0) return _f;
        }
        return 0;
      }
      var _f1 = _latestFollForArea(1), _f2 = _latestFollForArea(2);
      followers = (seg === 'all') ? _f1 + _f2 : (seg === '1' ? _f1 : _f2);
    } else {
      followers = (seg === 'all') ? smFilterLast(sc.a1.foll) + smFilterLast(sc.a2.foll) : smFilterLast(sc.foll);
    }          // stock -> latest month
    const totalEng = smFilterSum(sc.eng), totalImp = smFilterSum(sc.imp), totalPost = smFilterSum(sc.post);
    const er = totalImp ? (totalEng / totalImp * 100) : 0;

    setText('smScopeNote', '');
    const note = document.getElementById('smScopeNote');
    if (note) note.innerHTML = '<i class="' + PLAT_ICON[plat] + '"></i> Reporting <b>' + PLAT_LABEL[plat] + '</b> &middot; ' + SEG_LABEL[seg] + ' &middot; Tahun ' + year +
      (seg === 'all' ? ' <span class="scope-sub">(Area 1 + Area 2)</span>' : '');
    setText('smKpiScope', SEG_LABEL[seg] + ' • ' + PLAT_LABEL[plat]);

    /* stat cards (dynamic for the 4 metrics) */
    const cards = [
      ['Followers', followers, 'fa-solid fa-users', pcolor, 'Posisi terakhir'],
      ['Total Post', totalPost, 'fa-solid fa-paper-plane', C.violet, 'Total YTD ' + year],
      ['Impression', totalImp, 'fa-solid fa-eye', C.cyan, 'Total YTD ' + year],
      ['Engagement', totalEng, 'fa-solid fa-heart', C.rose, 'ER ' + er.toFixed(2) + '%']
    ];
    const sct = document.getElementById('smStatCards');
    if (sct) sct.innerHTML = cards.map(c =>
      '<div class="stat-card sm" style="--accent:' + c[3] + '">' +
      '<div class="stat-card-icon"><i class="' + c[2] + '"></i></div>' +
      '<div class="stat-card-body"><div class="stat-label">' + c[0] + '</div>' +
      '<div class="stat-value small">' + fmt(c[1]) + '</div>' +
      '<div class="stat-change up"><i class="fa-solid fa-circle-info"></i> ' + c[4] + '</div></div></div>'
    ).join('');

    /* KPI panel removed — ada di sub-sidebar KPI */
    insight('smInsight', [
      ['fa-users', 'Followers', fmt(followers)],
      ['fa-heart', 'Engagement', fmt(totalEng)],
      ['fa-eye', 'Impression', fmt(totalImp)],
      ['fa-paper-plane', 'Total Post', fmt(totalPost)]
    ]);

    /* charts */
    if (seg === 'all') {
      setText('smChart1Sub', 'Area 1 vs Area 2'); setText('smChart2Sub', 'Area 1 vs Area 2');
      setText('smChart3Sub', 'Area 1 vs Area 2'); setText('smChart4Sub', 'Area 1 vs Area 2');
      lineChart('followersChart', MID, [lineDS('Area 1', sc.a1.foll, C.indigo, false), lineDS('Area 2', sc.a2.foll, C.amber, false)]);
      lineChart('engagementChart', MID, [lineDS('Area 1', sc.a1.eng, C.cyan, true), lineDS('Area 2', sc.a2.eng, C.emerald, true)]);
      lineChart('impSmChart', MID, [lineDS('Area 1', sc.a1.imp, C.amber, true), lineDS('Area 2', sc.a2.imp, C.rose, true)]);
      barChart('postSmChart', MID, [
        { label: 'Area 1', data: sc.a1.post, backgroundColor: C.indigo, borderRadius: 4 },
        { label: 'Area 2', data: sc.a2.post, backgroundColor: C.amber, borderRadius: 4 }
      ]);
    } else {
      const sub = SEG_LABEL[seg];
      setText('smChart1Sub', sub); setText('smChart2Sub', sub); setText('smChart3Sub', sub); setText('smChart4Sub', sub);
      lineChart('followersChart', MID, [lineDS(sub, sc.foll, pcolor, false)]);
      lineChart('engagementChart', MID, [lineDS(sub, sc.eng, C.cyan, true)]);
      lineChart('impSmChart', MID, [lineDS(sub, sc.imp, C.amber, true)]);
      barChart('postSmChart', MID, [{ label: sub, data: sc.post, backgroundColor: pcolor, borderRadius: 4 }]);
    }

    /* platform share doughnut (engagement) for the area segment */
    const peScope = platformEngSeg(seg, year);
    doughnut('platformShareChart', CHANNELS.map(c => PLAT_LABEL[c] || c), CHANNELS.map(c => peScope[c]), CHANNELS.map(c => COLORS[c]));
    setText('smShareTitle', 'Platform Share — Engagement (' + SEG_LABEL[seg] + ')');

    /* tabel data sosmed: ambil langsung dari data input (MAN_SM), kolom
       disamakan dgn tabel "Manajemen Data" -> Periode, Area, Platform,
       Followers, Post, Impression, Engagement, Aksi */
    const tb = document.getElementById('smTableBody');
    if (tb) {
      var srcArr = readLS(MAN_SM).slice().sort(function(a,b){return (b.id||0)-(a.id||0);});
      // filter platform (tab aktif), kecuali saat "Ringkasan" (semua platform) dipilih
      if (plat && plat !== 'all' && plat !== 'Ringkasan') srcArr = srcArr.filter(function(d){ return (d.platform||'').toLowerCase() === plat.toLowerCase(); });
      // filter area/segmen
      if (seg && seg !== 'all') srcArr = srcArr.filter(function(d){ return d.area && d.area.indexOf(seg) >= 0; });
      // filter tahun
      if (year && year !== 'all') srcArr = srcArr.filter(function(d){ return String(d.year) === String(year); });
      // filter bulan/kuartal (mengikuti filter Overview/Ads/SM)
      if (smMF && smMF !== 'all') {
        srcArr = srcArr.filter(function(d){
          var idx = MID.indexOf(d.month);
          if (smMF.charAt(0) === 'Q') { var q = parseInt(smMF.charAt(1)), s = (q - 1) * 3; return idx >= s && idx < s + 3; }
          var fi = parseInt(smMF); return idx === fi;
        });
      }
      tb.innerHTML = srcArr.length ? srcArr.map(function(d) {
        return '<tr><td>' + (d.month || '') + ' ' + (d.year || '') + '</td><td>' + (d.area || '-') + '</td><td>' + (d.platform || '-') +
          '</td><td>' + fmt(d.foll) + '</td><td>' + fmt(d.post) + '</td><td>' + fmt(d.imp) + '</td><td>' + fmt(d.eng) +
          '</td><td><button class="btn-delete" data-del-smtable="' + d.id + '"><i class="fa-solid fa-trash"></i></button></td></tr>';
      }).join('') : emptyRow(8, 'Belum ada data ' + PLAT_LABEL[plat] + ' (' + SEG_LABEL[seg] + ') untuk ' + year);
      tb.querySelectorAll('[data-del-smtable]').forEach(function(b) {
        b.addEventListener('click', function() {
          writeLS(MAN_SM, readLS(MAN_SM).filter(function(x){ return x.id != b.getAttribute('data-del-smtable'); }));
          renderAllForCurrentYears();
          if (typeof renderSmManual === 'function') renderSmManual();
          toast('Data sosmed dihapus', 'info');
        });
      });
    }
    setText('smTableTitle', 'Data Sosmed — ' + PLAT_LABEL[plat] + ' · ' + SEG_LABEL[seg]);
  }

  function initSosmedUI() {
    const segTabs = document.querySelectorAll('#smSegTabs .seg-tab');
    segTabs.forEach(b => b.addEventListener('click', () => {
      segTabs.forEach(x => x.classList.remove('active')); b.classList.add('active');
      smState.seg = b.getAttribute('data-seg');
      renderSocialMedia(currentYear('yearSwitchSM'));
    }));
    const pTabs = document.querySelectorAll('#smPlatformTabs .ptab');
    pTabs.forEach(b => b.addEventListener('click', () => {
      pTabs.forEach(x => x.classList.remove('active')); b.classList.add('active');
      smState.plat = b.getAttribute('data-plat');
      renderSocialMedia(currentYear('yearSwitchSM'));
    }));
    // KPI save/reset removed
  }

  /* =================================================================
     AREA COMPARISON
  ================================================================= */
  function renderArea(year) {
    const a1 = smArea(1, year), a2 = smArea(2, year);
    const last = (arr) => { for (let i = 11; i >= 0; i--) if (arr[i] > 0) return arr[i]; return 0; };
    const sum = (arr) => arr.reduce((s, v) => s + v, 0);
    setTarget('a1Foll', last(a1.foll)); setTarget('a1Eng', sum(a1.eng)); setTarget('a1Imp', sum(a1.imp)); setTarget('a1Post', sum(a1.post));
    setTarget('a2Foll', last(a2.foll)); setTarget('a2Eng', sum(a2.eng)); setTarget('a2Imp', sum(a2.imp)); setTarget('a2Post', sum(a2.post));
    animateCounters(document.getElementById('page-area-comparison'));

    lineChart('engAreaChart', MID, [lineDS('Area 1', a1.eng, C.indigo, true), lineDS('Area 2', a2.eng, C.amber, true)]);
    lineChart('follAreaChart', MID, [lineDS('Area 1', a1.foll, C.cyan, false), lineDS('Area 2', a2.foll, C.emerald, false)]);
    lineChart('impAreaChart', MID, [lineDS('Area 1', a1.imp, C.amber, true), lineDS('Area 2', a2.imp, C.rose, true)]);
    const pid = document.getElementById('postAreaChart');
    if (pid) barChart('postAreaChart', MID, [
      { label: 'Area 1', data: a1.post, backgroundColor: C.indigo, borderRadius: 4 },
      { label: 'Area 2', data: a2.post, backgroundColor: C.amber, borderRadius: 4 }
    ]);
  }

  /* =================================================================
     KPI MONITORING
  ================================================================= */
  function getTargets() {
    let t = {};
    try { t = JSON.parse(localStorage.getItem('dmo_targets') || '{}'); } catch (e) { }
    return {
      leads: num(t.leads) || 3000,
      sales: num(t.sales) || 250,
      followers: num(t.followers) || 50000,
      engagement: num(t.engagement) || 200000
    };
  }
  // ===== KPI Monitoring — hanya Target yang bisa diubah, Actual otomatis dari data =====
  function kpiOverrides() {
    try { return JSON.parse(localStorage.getItem('dmo_kpi_overrides') || '{}'); } catch (e) { return {}; }
  }
  function setKpiOverrides(o) { localStorage.setItem('dmo_kpi_overrides', JSON.stringify(o)); }
  function kpiSlug(name) { return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }

  function kpiCard(name, area, actual, target, color) {
    const key = kpiSlug(name);
    const ov = kpiOverrides()[key] || {};
    const aVal = num(actual);                                   // Actual selalu otomatis dari data
    const tVal = ov.target != null ? num(ov.target) : num(target);
    const ach = tVal ? Math.min(100, Math.round(aVal / tVal * 100)) : 0;
    const cls = ach >= 100 ? 'good' : ach >= 70 ? 'warn' : 'bad';
    return '<div class="kpi-card" data-kpikey="' + key + '" data-actual="' + aVal + '">' +
      '<div class="kpi-card-header"><span>' + name + '</span><span class="kpi-area">' + area + '</span></div>' +
      '<div class="kpi-edit-grid">' +
        '<label>Target</label><input type="number" class="kpi-inp kpi-target" value="' + tVal + '">' +
        '<label>Actual</label><div class="kpi-actual-val" title="Otomatis dari data">' + fmt(aVal) + '</div>' +
      '</div>' +
      '<div class="progress-bar-wrap"><div class="progress-bar-track">' +
      '<div class="progress-bar-fill ' + cls + '" style="width:' + ach + '%;background:' + color + '"></div></div>' +
      '<span class="progress-pct">' + ach + '%</span></div></div>';
  }

  function wireKpiEditing(cont) {
    // live update progress saat angka diketik (delegasi, dipasang sekali)
    if (!cont._kpiInputWired) {
      cont._kpiInputWired = true;
      cont.addEventListener('input', function (e) {
        if (!e.target.classList || !e.target.classList.contains('kpi-inp')) return;
        const card = e.target.closest('.kpi-card');
        if (!card) return;
        const tv = num(card.querySelector('.kpi-target').value);
        const av = num(card.getAttribute('data-actual'));
        const ach = tv ? Math.min(100, Math.round(av / tv * 100)) : 0;
        const cls = ach >= 100 ? 'good' : ach >= 70 ? 'warn' : 'bad';
        const fill = card.querySelector('.progress-bar-fill');
        const pct = card.querySelector('.progress-pct');
        if (fill) { fill.style.width = ach + '%'; fill.className = 'progress-bar-fill ' + cls; }
        if (pct) pct.textContent = ach + '%';
      });
    }
    // tombol Simpan & Reset (elemen baru tiap render → pasang ulang)
    const saveBtn = cont.querySelector('#btnSaveKpiAll');
    const resetBtn = cont.querySelector('#btnResetKpiAll');
    if (saveBtn) saveBtn.onclick = function () {
      const ov = {};
      cont.querySelectorAll('.kpi-card').forEach(function (card) {
        const key = card.getAttribute('data-kpikey');
        ov[key] = {
          target: num(card.querySelector('.kpi-target').value)
        };
      });
      setKpiOverrides(ov);
      if (typeof toast === 'function') toast('KPI berhasil disimpan!');
    };
    if (resetBtn) resetBtn.onclick = function () {
      if (!confirm('Reset semua KPI ke nilai default/otomatis?')) return;
      localStorage.removeItem('dmo_kpi_overrides');
      renderKPI(currentYear('yearSwitchKpi'));
      if (typeof toast === 'function') toast('KPI direset ke default.');
    };
  }

  function renderKPI(year) {
    const cont = document.getElementById('kpiSections');
    if (!cont) return;
    const t = getTargets();
    const sm = smCombined(year);
    const g = (grp, key) => (D[grp] && D[grp][key] ? D[grp][key].ytd : 0);
    const sections = [
      ['fa-bullhorn', 'Pilar — Iklan / Ads (YTD ' + year + ')', [
        kpiCard('Total Leads', 'Ads', adsYTD(year, 'Leads'), t.leads, C.cyan),
        kpiCard('Total Sales / PS', 'Ads', adsYTD(year, 'PS'), t.sales, C.amber),
        kpiCard('Valid Leads', 'Ads', adsYTD(year, 'Valid Leads'), Math.round(t.leads * 0.25), C.emerald),
        kpiCard('Agree', 'Ads', adsYTD(year, 'Agree'), Math.round(t.sales * 1.6), C.indigo)
      ]],
      ['fa-share-nodes', 'Social Media', [
        kpiCard('Total Followers', 'Semua Platform', sm.totalFollowers, t.followers, C.violet),
        kpiCard('Total Engagement', 'Semua Platform', sm.totalEng, t.engagement, C.pink),
        kpiCard('Total Impression', 'Semua Platform', sm.totalImp, t.engagement * 8, C.blue),
        kpiCard('Total Post', 'Semua Platform', sm.totalPost, 4000, C.teal)
      ]],
      ['fa-bullseye', 'Brand Activation', [
        kpiCard('KOL Campaign', 'YTD', g('kol', 'KOL'), 80, C.indigo),
        kpiCard('Event', 'YTD', g('event', 'Event'), 12, C.emerald),
        kpiCard('Sobiz PS', 'YTD', g('sobiz', 'PS'), 30, C.blue),
        kpiCard('Sentiment Positif', 'YTD', g('sentiment', 'Positif'), 1000, C.amber)
      ]]
    ];
    const toolbar = '<div class="kpi-edit-bar">' +
      '<span class="kpi-edit-hint"><i class="fa-solid fa-pen-to-square"></i> <b>Target</b> bisa diubah langsung &middot; <b>Actual</b> otomatis dari data. Klik <b>Simpan KPI</b> untuk menyimpan target.</span>' +
      '<div class="kpi-edit-actions">' +
      '<button class="btn-export" id="btnSaveKpiAll"><i class="fa-solid fa-floppy-disk"></i> Simpan KPI</button>' +
      '<button class="btn-ghost" id="btnResetKpiAll"><i class="fa-solid fa-rotate-left"></i> Reset</button>' +
      '</div></div>';
    cont.innerHTML = toolbar + sections.map(s =>
      '<div class="kpi-section"><div class="kpi-section-title"><i class="fa-solid ' + s[0] + '"></i> ' + s[1] + '</div>' +
      '<div class="kpi-grid">' + s[2].join('') + '</div></div>'
    ).join('');
    wireKpiEditing(cont);
  }

  /* =================================================================
     REPORTS
  ================================================================= */
  let reportMode = 'monthly';
  function renderReports(year, mode) {
    reportMode = mode || reportMode;
    const head = document.getElementById('reportHead');
    const body = document.getElementById('reportBody');
    const title = document.getElementById('reportTitle');
    if (!head || !body) return;
    const metrics = ['Impression', 'Traffic', 'Leads', 'Valid Leads', 'Verified Leads', 'Agree', 'PS', 'Spent'];
    const metricIcons = {
      'Impression': 'fa-eye', 'Traffic': 'fa-arrow-pointer', 'Leads': 'fa-user-plus',
      'Valid Leads': 'fa-user-check', 'Verified Leads': 'fa-shield-check', 'Agree': 'fa-handshake',
      'PS': 'fa-sack-dollar', 'Spent': 'fa-wallet'
    };

    if (reportMode === 'monthly') {
      if (title) title.textContent = 'Monthly Report — Ads ' + year;
      head.innerHTML = '<tr><th>Metrik</th>' + MID.map(m => '<th>' + m + '</th>').join('') + '<th>YTD</th></tr>';
      body.innerHTML = metrics.map(k => {
        const m = adsMon(year, k), ytd = adsYTD(year, k);
        const f = k === 'Spent' ? (v) => fmt(v) : fmt;
        const ic = metricIcons[k] || 'fa-circle-dot';
        return '<tr><td><i class="fa-solid ' + ic + ' report-metric-icon"></i><strong>' + k + '</strong></td>' + m.map(v => '<td>' + f(v) + '</td>').join('') + '<td><strong>' + f(ytd) + '</strong></td></tr>';
      }).join('');
    } else if (reportMode === 'quarterly') {
      if (title) title.textContent = 'Quarterly Report — Ads ' + year;
      const q = (m, a, b) => a.slice(b, b + 3).reduce((s, v) => s + v, 0);
      head.innerHTML = '<tr><th>Metrik</th><th>Q1</th><th>Q2</th><th>Q3</th><th>Q4</th><th>YTD</th></tr>';
      body.innerHTML = metrics.map(k => {
        const m = adsMon(year, k);
        const qs = [0, 3, 6, 9].map(i => m.slice(i, i + 3).reduce((s, v) => s + v, 0));
        const ic = metricIcons[k] || 'fa-circle-dot';
        return '<tr><td><i class="fa-solid ' + ic + ' report-metric-icon"></i><strong>' + k + '</strong></td>' + qs.map(v => '<td>' + fmt(v) + '</td>').join('') + '<td><strong>' + fmt(adsYTD(year, k)) + '</strong></td></tr>';
      }).join('');
    } else {
      if (title) title.textContent = 'YTD Report — Ringkasan ' + year;
      const sm = smCombined(year);
      head.innerHTML = '<tr><th>Kategori</th><th>Metrik</th><th>Nilai YTD</th></tr>';
      const rows = [
        ['Ads', 'Impression', fmt(adsYTD(year, 'Impression')), 'fa-eye'],
        ['Ads', 'Traffic', fmt(adsYTD(year, 'Traffic')), 'fa-arrow-pointer'],
        ['Ads', 'Leads', fmt(adsYTD(year, 'Leads')), 'fa-user-plus'],
        ['Ads', 'Verified Leads', fmt(adsYTD(year, 'Verified Leads')), 'fa-shield-check'],
        ['Ads', 'Sales (PS)', fmt(adsYTD(year, 'PS')), 'fa-sack-dollar'],
        ['Ads', 'Spend', rupiah(adsYTD(year, 'Spent')), 'fa-wallet'],
        ['Sosmed', 'Followers', fmt(sm.totalFollowers), 'fa-users'],
        ['Sosmed', 'Engagement', fmt(sm.totalEng), 'fa-heart'],
        ['Sosmed', 'Impression', fmt(sm.totalImp), 'fa-eye'],
        ['Brand Act.', 'KOL Campaign', fmt(D.kol && D.kol.KOL ? D.kol.KOL.ytd : 0), 'fa-star'],
        ['Brand Act.', 'Event', fmt(D.event && D.event.Event ? D.event.Event.ytd : 0), 'fa-calendar-days'],
        ['Brand Act.', 'Sobiz PS', fmt(D.sobiz && D.sobiz.PS ? D.sobiz.PS.ytd : 0), 'fa-briefcase'],
        ['Brand Act.', 'Sentiment Mention', fmt(D.sentiment && D.sentiment.Mention ? D.sentiment.Mention.ytd : 0), 'fa-comment-dots']
      ];
      body.innerHTML = rows.map(r => '<tr><td><span class="badge">' + r[0] + '</span></td><td><i class="fa-solid ' + r[3] + ' report-metric-icon"></i>' + r[1] + '</td><td><strong>' + r[2] + '</strong></td></tr>').join('');
    }
  }

  /* =================================================================
     BRAND ACTIVATION CHARTS (real YTD-2026 data from Excel)
  ================================================================= */
  function baMon(group, key) {
    const g = D[group]; if (!g || !g[key]) return new Array(12).fill(0);
    return g[key].m.map(num);
  }
  // Bangun D.kol/event/sobiz/webinar/media/sentiment dari data input BA (ba_*_data)
  // agar CHART Brand Activation ikut berubah mengikuti input maupun data Firebase.
  function syncBAIntoData() {
    try {
      const mi = m => MID.indexOf(m);
      function acc(group, map) {
        const recs = (typeof loadData === 'function') ? loadData(group) : [];
        D[group] = {};
        Object.keys(map).forEach(K => D[group][K] = { ytd: 0, m: new Array(12).fill(0) });
        recs.forEach(r => {
          const idx = mi(r.month); if (idx < 0) return;
          Object.keys(map).forEach(K => { const v = num(r[map[K]]); D[group][K].m[idx] += v; D[group][K].ytd += v; });
        });
      }
      acc('kol', { Impression:'impression', Engagement:'engagement' });
      acc('event', { Peserta:'peserta', PS:'ps' });
      acc('sobiz', { Registrasi:'registrasi', Leads:'leads', PS:'ps' });
      acc('webinar', { Peserta:'peserta', Leads:'leads' });
      acc('media', { NR:'nr', Portal:'portal' });
      acc('sentiment', { Positif:'positive', Netral:'neutral', Negatif:'negative' });
    } catch (e) { console.error('[sosmed] syncBAIntoData', e); }
  }

  // Update semua kartu stat BA agar DINAMIS (baca loadData, bukan hardcoded HTML)
  function updateBACards() {
    try {
      const kol = (typeof loadData==='function')?loadData('kol'):[], evt = (typeof loadData==='function')?loadData('event'):[], sob = (typeof loadData==='function')?loadData('sobiz'):[], web = (typeof loadData==='function')?loadData('webinar'):[], med = (typeof loadData==='function')?loadData('media'):[], sen = (typeof loadData==='function')?loadData('sentiment'):[];
      const kolImp = kol.reduce((s,d)=>s+num(d.impression),0), kolEng = kol.reduce((s,d)=>s+num(d.engagement),0), kolLike = kol.reduce((s,d)=>s+num(d.likes),0);
      const evtTotal = evt.length, evtPeserta = evt.reduce((s,d)=>s+num(d.peserta),0), evtLOP = evt.reduce((s,d)=>s+num(d.lop),0), evtPS = evt.reduce((s,d)=>s+num(d.ps),0);
      const sobReg = sob.reduce((s,d)=>s+num(d.registrasi),0);
      const senMention = sen.reduce((s,d)=>s+num(d.mention),0);
      function setCard(pageId, idx, val) {
        const pg = document.getElementById(pageId); if (!pg) return;
        const cards = pg.querySelectorAll('.stat-value[data-target]');
        if (cards[idx]) { cards[idx].setAttribute('data-target', val); cards[idx].textContent = num(val).toLocaleString('id-ID'); }
      }
      // BA overview (4 cards: KOL count, Event count, Sobiz reg, Brand mention)
      setCard('page-brand-activation',0,kol.length); setCard('page-brand-activation',1,evtTotal); setCard('page-brand-activation',2,sobReg); setCard('page-brand-activation',3,senMention);
      // BA KOL sub-page (4 cards: count, impression, engagement, like)
      setCard('page-ba-kol',0,kol.length); setCard('page-ba-kol',1,kolImp); setCard('page-ba-kol',2,kolEng); setCard('page-ba-kol',3,kolLike);
      // BA Event (4: total, peserta, LOP, PS)
      setCard('page-ba-event',0,evtTotal); setCard('page-ba-event',1,evtPeserta); setCard('page-ba-event',2,evtLOP); setCard('page-ba-event',3,evtPS);
      // BA Sobiz (4: reg, leads, agree, ps)
      setCard('page-ba-sobiz',0,sobReg); setCard('page-ba-sobiz',1,sob.reduce((s,d)=>s+num(d.leads),0)); setCard('page-ba-sobiz',2,sob.reduce((s,d)=>s+num(d.agree),0)); setCard('page-ba-sobiz',3,sob.reduce((s,d)=>s+num(d.ps),0));
      // BA Webinar (4: aktivasi, peserta, leads, ps)
      setCard('page-ba-webinar',0,web.reduce((s,d)=>s+num(d.aktivasi),0)); setCard('page-ba-webinar',1,web.reduce((s,d)=>s+num(d.peserta),0)); setCard('page-ba-webinar',2,web.reduce((s,d)=>s+num(d.leads),0)); setCard('page-ba-webinar',3,web.reduce((s,d)=>s+num(d.ps),0));
      // BA Media / Enterprise Media Engagement (4: NR, Portal, Coverage, Rata-rata/Bulan)
      const medNR = med.reduce((s,d)=>s+num(d.nr),0), medPortal = med.reduce((s,d)=>s+num(d.portal),0);
      const medCoverage = medNR + medPortal;
      const medMonths = new Set(med.map(d=>d.month)).size || 1;
      const medAvg = Math.round(medCoverage / medMonths);
      setCard('page-ba-media',0,medNR); setCard('page-ba-media',1,medPortal); setCard('page-ba-media',2,medCoverage); setCard('page-ba-media',3,medAvg);
      // BA Sentiment (4: mention, positif, negatif, netral)
      setCard('page-ba-sentiment',0,senMention); setCard('page-ba-sentiment',1,sen.reduce((s,d)=>s+num(d.positive),0)); setCard('page-ba-sentiment',2,sen.reduce((s,d)=>s+num(d.negative),0)); setCard('page-ba-sentiment',3,sen.reduce((s,d)=>s+num(d.neutral),0));
      // Update label "Excel 2026" -> "Data Input"
      document.querySelectorAll('.stat-change').forEach(el => { if (el.textContent.includes('Excel')) el.innerHTML = '<i class="fa-solid fa-arrow-trend-up"></i> Data Input'; });
    } catch (e) { console.error('[sosmed] updateBACards', e); }
  }

  function renderBACharts() {
    syncBAIntoData();
    updateBACards();
    lineChart('kolChart', MID, [
      lineDS('Impression', baMon('kol', 'Impression'), C.indigo, true),
      lineDS('Engagement', baMon('kol', 'Engagement'), C.violet, true)
    ]);
    barChart('eventChart', MID, [
      { label: 'Peserta', data: baMon('event', 'Peserta'), backgroundColor: C.emerald, borderRadius: 4 },
      { label: 'PS', data: baMon('event', 'PS'), backgroundColor: C.amber, borderRadius: 4 }
    ]);
    barChart('sobizChart', MID, [
      { label: 'Registrasi', data: baMon('sobiz', 'Registrasi'), backgroundColor: C.blue, borderRadius: 4 },
      { label: 'Leads', data: baMon('sobiz', 'Leads'), backgroundColor: C.cyan, borderRadius: 4 },
      { label: 'PS', data: baMon('sobiz', 'PS'), backgroundColor: C.amber, borderRadius: 4 }
    ]);
    lineChart('webinarChart', MID, [
      lineDS('Peserta', baMon('webinar', 'Peserta'), C.violet, true),
      lineDS('Leads', baMon('webinar', 'Leads'), C.emerald, false)
    ]);
    barChart('mediaChart', MID, [
      { label: 'News Release', data: baMon('media', 'NR'), backgroundColor: C.indigo, borderRadius: 4 },
      { label: 'Portal', data: baMon('media', 'Portal'), backgroundColor: C.cyan, borderRadius: 4 }
    ]);
    lineChart('sentimentChart', MID, [
      lineDS('Positif', baMon('sentiment', 'Positif'), C.emerald, true),
      lineDS('Netral', baMon('sentiment', 'Netral'), C.amber, false),
      lineDS('Negatif', baMon('sentiment', 'Negatif'), C.red, false)
    ]);
    const pos = D.sentiment && D.sentiment.Positif ? D.sentiment.Positif.ytd : 0;
    const neu = D.sentiment && D.sentiment.Netral ? D.sentiment.Netral.ytd : 0;
    const neg = D.sentiment && D.sentiment.Negatif ? D.sentiment.Negatif.ytd : 0;
    doughnut('sentimentPieChart', ['Positif', 'Netral', 'Negatif'], [pos, neu, neg], [C.emerald, C.amber, C.red]);
  }

  /* =================================================================
     BRAND ACTIVATION — seed "Manajemen Data" tables from the Excel data
     so they show the same figures as the cards/charts above them
     (instead of being empty). These rows behave like normal records:
     they can be searched, edited and deleted.
  ================================================================= */
  function baMonthsWithData(group, keys) {
    const arrs = keys.map(k => baMon(group, k));
    const idx = [];
    for (let i = 0; i < 12; i++) {
      if (arrs.some(a => a[i] && a[i] !== 0)) idx.push(i);
    }
    return idx;
  }
  function r2(part, whole) { return whole ? (part / whole * 100).toFixed(2) : '0.00'; }

  function baSeedRecords(type) {
    const recs = [];
    const base = Date.now();
    const AREA = 'Treg 3', YEAR = '2026';
    if (type === 'kol') {
      const imp = baMon('kol', 'Impression'), eng = baMon('kol', 'Engagement'),
        like = baMon('kol', 'Like'), cnt = baMon('kol', 'KOL');
      baMonthsWithData('kol', ['Impression', 'Engagement', 'Like', 'KOL']).forEach((i, n) =>
        recs.push({
          id: base + n, campaignName: 'KOL Activation ' + MID[i] + ' ' + YEAR,
          name: cnt[i] + ' Konten KOL', platform: 'Multi-Platform',
          impression: imp[i], engagement: eng[i], likes: like[i],
          engRate: r2(eng[i], imp[i]), area: AREA, month: MID[i], year: YEAR
        }));
    } else if (type === 'event') {
      const ap = baMon('event', 'approach'), ev = baMon('event', 'Event'),
        pe = baMon('event', 'Peserta'), lo = baMon('event', 'LOP'),
        ag = baMon('event', 'Agree'), ps = baMon('event', 'PS');
      baMonthsWithData('event', ['approach', 'Event', 'Peserta', 'LOP', 'Agree', 'PS']).forEach((i, n) =>
        recs.push({
          id: base + n, name: 'Event Activation ' + MID[i],
          approach: ap[i], event: ev[i], peserta: pe[i], lop: lo[i], agree: ag[i], ps: ps[i],
          approachToEvent: r2(ev[i], ap[i]), eventToPeserta: r2(pe[i], ev[i]),
          pesertaToLOP: r2(lo[i], pe[i]), lopToAgree: r2(ag[i], lo[i]),
          agreeToPS: r2(ps[i], ag[i]), closeRate: r2(ps[i], ap[i]),
          area: AREA, month: MID[i], year: YEAR
        }));
    } else if (type === 'sobiz') {
      const rg = baMon('sobiz', 'Registrasi'), le = baMon('sobiz', 'Leads'),
        ag = baMon('sobiz', 'Agree'), ps = baMon('sobiz', 'PS');
      baMonthsWithData('sobiz', ['Registrasi', 'Leads', 'Agree', 'PS']).forEach((i, n) =>
        recs.push({
          id: base + n, registrasi: rg[i], leads: le[i], leadRate: r2(le[i], rg[i]),
          agree: ag[i], agreeRate: r2(ag[i], le[i]), ps: ps[i], closeRate: r2(ps[i], ag[i]),
          area: AREA, month: MID[i], year: YEAR
        }));
    } else if (type === 'webinar') {
      const ak = baMon('webinar', 'Aktivasi'), pe = baMon('webinar', 'Peserta'),
        bl = baMon('webinar', 'Blasting'), le = baMon('webinar', 'Leads'), ps = baMon('webinar', 'PS');
      baMonthsWithData('webinar', ['Aktivasi', 'Peserta', 'Blasting', 'Leads', 'PS']).forEach((i, n) =>
        recs.push({
          id: base + n, name: 'Webinar Online ' + MID[i],
          aktivasi: ak[i], peserta: pe[i], attendance: r2(pe[i], ak[i]),
          blasting: bl[i], leads: le[i], leadConv: r2(le[i], pe[i]),
          ps: ps[i], salesConv: r2(ps[i], le[i]), area: AREA, month: MID[i], year: YEAR
        }));
    } else if (type === 'media') {
      const nr = baMon('media', 'NR'), po = baMon('media', 'Portal'), to = baMon('media', 'Total');
      baMonthsWithData('media', ['NR', 'Portal', 'Total']).forEach((i, n) =>
        recs.push({
          id: base + n, nr: nr[i], portal: po[i], reach: to[i],
          area: AREA, month: MID[i], year: YEAR
        }));
    } else if (type === 'sentiment') {
      const me = baMon('sentiment', 'Mention'), po = baMon('sentiment', 'Positif'),
        ng = baMon('sentiment', 'Negatif'), nu = baMon('sentiment', 'Netral');
      baMonthsWithData('sentiment', ['Mention', 'Positif', 'Negatif', 'Netral']).forEach((i, n) =>
        recs.push({
          id: base + n, mention: me[i], positive: po[i], positivePct: r2(po[i], me[i]),
          negative: ng[i], negativePct: r2(ng[i], me[i]),
          neutral: nu[i], neutralPct: r2(nu[i], me[i]),
          area: AREA, month: MID[i], year: YEAR
        }));
    }
    return recs;
  }

  // Fill the BA tables from Excel data. Runs once per browser (flag-guarded);
  // pass force=true to rebuild the Excel baseline (used by "Reset All").
  function seedBA(force) {
    const FLAG = 'ba_seeded_v1';
    if (!force && localStorage.getItem(FLAG)) return;
    ['kol', 'event', 'sobiz', 'webinar', 'media', 'sentiment'].forEach(t => {
      const key = (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS[t]) ? STORAGE_KEYS[t] : ('ba_' + t + '_data');
      let existing = [];
      try { existing = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { }
      if (force || existing.length === 0) {
        const recs = baSeedRecords(t);
        if (recs.length) localStorage.setItem(key, JSON.stringify(recs));
      }
    });
    localStorage.setItem(FLAG, '1');
  }

  /* =================================================================
     EMPTY ROW helper for tables
  ================================================================= */
  function emptyRow(cols, msg) {
    return '<tr class="empty-row"><td colspan="' + cols + '"><i class="fa-solid fa-inbox"></i>' + (msg || 'Belum ada data. Klik "Input Data" untuk menambah.') + '</td></tr>';
  }
  // Wrap the original loadAndDisplayAllData so empty tables show a friendly row
  if (typeof window.loadAndDisplayAllData === 'function') {
    const origLoad = window.loadAndDisplayAllData;
    window.loadAndDisplayAllData = function () {
      origLoad();
      const map = { kol: 10, event: 12, sobiz: 9, webinar: 11, media: 7, sentiment: 9 };
      Object.keys(map).forEach(k => {
        const tb = document.getElementById(k + 'TableBody');
        if (tb && tb.children.length === 0) tb.innerHTML = emptyRow(map[k]);
      });
      // Refresh chart & kartu BA agar sinkron dengan data input terbaru.
      try { renderBACharts(); } catch (e) {}
    };
  }

  /* =================================================================
     EXCEL UPLOAD (SheetJS) — read in browser
  ================================================================= */
  // =================================================================
  // EXCEL UPLOAD: Preview → pilih tujuan → konfirmasi → import data
  // =================================================================
  var _exWB=null,_exSheet=null,_exParsed=[];

  function initExcelUpload(){
    var zone=document.getElementById('uploadZone'),inp=document.getElementById('excelFileInput'),prev=document.getElementById('excelPreviewArea');
    if(!zone||!inp)return;
    zone.addEventListener('click',function(){inp.click();});
    zone.addEventListener('dragover',function(e){e.preventDefault();zone.classList.add('dragover');});
    zone.addEventListener('dragleave',function(){zone.classList.remove('dragover');});
    zone.addEventListener('drop',function(e){e.preventDefault();zone.classList.remove('dragover');if(e.dataTransfer.files.length)_exLoad(e.dataTransfer.files[0]);});
    inp.addEventListener('change',function(e){if(e.target.files.length)_exLoad(e.target.files[0]);});

    /* ── utils ── */
    var MF=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    var MS=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    var MMAP={'januari':0,'februari':1,'maret':2,'april':3,'mei':4,'juni':5,'juli':6,'agustus':7,'september':8,'oktober':9,'november':10,'desember':11,
      'jan':0,'feb':1,'mar':2,'apr':3,'jun':5,'jul':6,'agu':7,'agt':7,'aug':7,'sep':8,'sept':8,'okt':9,'nov':10,'des':11,
      'january':0,'february':1,'march':2,'may':4,'june':5,'july':6,'august':7,'october':9,'december':11};
    function nM(v){if(v==null||v==='')return null;var s=String(v).trim().toLowerCase().replace(/\\s+/g,'');if(MMAP[s]!=null)return MS[MMAP[s]];var n=parseInt(s);return(n>=1&&n<=12)?MS[n-1]:null;}
    function nN(v){if(typeof v==='number')return isNaN(v)?0:Math.round(v);if(!v||typeof v!=='string'||v.indexOf('#')>=0)return 0;var s=v.replace(/[^\\d.,-]/g,'').replace(/\\./g,'').replace(',','.');var n=parseFloat(s);return isNaN(n)?0:Math.round(n);}
    function dY(raw,sn){for(var r=0;r<Math.min(6,raw.length);r++)for(var c=0;c<(raw[r]||[]).length;c++){var v=raw[r][c];if(typeof v==='number'&&v>=2020&&v<=2030)return String(Math.round(v));if(typeof v==='string'&&/^20[2-3]\\d$/.test(v.trim()))return v.trim();}var m=(sn||'').match(/20[2-3]\\d/);return m?m[0]:String(new Date().getFullYear());}
    function dA(sn){var s=(sn||'').toLowerCase();return(s.indexOf('area 2')>=0||s.indexOf('jbn')>=0||s.indexOf('jawa barat')>=0)?'Area 2':(s.indexOf('area 1')>=0||s.indexOf('jateng')>=0||s.indexOf('diy')>=0)?'Area 1':'';}
    function dT(sn,raw){var s=(sn||'').toLowerCase();if(s.indexOf('ads')>=0||s.indexOf('pilar')>=0)return'ads';if(s.indexOf('kol')>=0)return'kol';if(s.indexOf('event')>=0)return'event';if(s.indexOf('sobiz')>=0)return'sobiz';if(s.indexOf('webinar')>=0)return'webinar';if(s.indexOf('media')>=0&&s.indexOf('social')<0)return'media';if(s.indexOf('sentiment')>=0)return'sentiment';if(s.indexOf('area')>=0||s.indexOf('sosmed')>=0||s.indexOf('ytd')>=0)return'sosmed';
      /* content-based: cek apakah ada metric ads */
      for(var r=0;r<Math.min(20,raw.length);r++){for(var c=0;c<(raw[r]||[]).length;c++){var v=String(raw[r][c]||'').toLowerCase().trim();if(v==='traffic'||v==='spent'||v==='spend'||v==='cpc')return'ads';if(v==='facebook'||v==='instagram'||v==='tiktok')return'sosmed';}}
      return'ads';}
    var PLATS=['facebook','twitter','instagram','tiktok','youtube','linkedin','x'];
    // Normalisasi nama platform ke ejaan kanonik yang sama persis dgn CHANNELS/
    // PLAT_LABEL (mis. 'TikTok' berhuruf besar di K). Sebelumnya kode memakai
    // charAt(0).toUpperCase()+slice(1) yang mengubah 'tiktok' menjadi
    // 'Tiktok' (bukan 'TikTok'), sehingga data TikTok hasil import Excel tidak
    // pernah cocok dengan key 'TikTok' yang dipakai tab platform, sehingga chart/kartu
    // statistik TikTok selalu kosong utk tahun manapun, meski platform lain oke.
    var PLATNORM={facebook:'Facebook',twitter:'Twitter',instagram:'Instagram',tiktok:'TikTok',youtube:'Youtube',linkedin:'Linkedin',x:'Twitter'};
    function normPlat(pv){ return PLATNORM[String(pv||'').trim().toLowerCase()] || (pv ? pv.charAt(0).toUpperCase()+pv.slice(1) : ''); }

    /* ── file load ── */
    function _exLoad(file){
      if(typeof XLSX==='undefined'){toast('XLSX library belum termuat','error');return;}
      var reader=new FileReader();
      reader.onload=function(ev){try{
        var wb=XLSX.read(new Uint8Array(ev.target.result),{type:'array'});
        _exWB=wb;_exSheet=wb.SheetNames[0];
        _exRenderUI(wb,file.name);
        toast(file.name+' dimuat ('+wb.SheetNames.length+' sheet)','success');
      }catch(e){toast('Gagal: '+e.message,'error');}};
      reader.readAsArrayBuffer(file);
    }

    /* ── UI ── */
    function _exRenderUI(wb,name){
      if(!prev)return;
      prev.innerHTML='<div class="excel-preview">'+
        '<div class="excel-preview-head"><h4><i class="fa-solid fa-table"></i> '+name+'</h4><span class="data-badge">'+wb.SheetNames.length+' sheet</span></div>'+
        '<div class="excel-sheet-tabs" id="exTabs"></div>'+
        '<div class="excel-table-scroll" id="exRaw"></div>'+
        '<div id="exParsed"></div></div>';
      var tabs=document.getElementById('exTabs');
      wb.SheetNames.forEach(function(sn,i){
        var b=document.createElement('button');b.className='excel-sheet-tab'+(i===0?' active':'');b.textContent=sn;
        b.addEventListener('click',function(){tabs.querySelectorAll('.excel-sheet-tab').forEach(function(t){t.classList.remove('active');});b.classList.add('active');_exSheet=sn;_exShowRaw(wb,sn);});
        tabs.appendChild(b);
      });
      _exShowRaw(wb,wb.SheetNames[0]);
      /* auto-parse ALL sheets */
      setTimeout(function(){_exParseAll(wb);},100);
    }

    function _exShowRaw(wb,sn){
      var el=document.getElementById('exRaw');if(!el)return;
      var rows=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:''});
      var maxR=Math.min(rows.length,60),cols=0;
      rows.slice(0,maxR).forEach(function(r){cols=Math.max(cols,r.length);});cols=Math.min(cols,18);
      var t='<table><thead><tr><th>#</th>';for(var c=0;c<cols;c++)t+='<th>'+String.fromCharCode(65+c)+'</th>';
      t+='</tr></thead><tbody>';
      for(var r=0;r<maxR;r++){t+='<tr><td style="font-weight:700;color:var(--text-secondary)">'+(r+1)+'</td>';for(var c2=0;c2<cols;c2++){var v=rows[r]&&rows[r][c2]!=null?rows[r][c2]:'';if(typeof v==='number')v=v.toLocaleString('id-ID');t+='<td>'+String(v).slice(0,50)+'</td>';}t+='</tr>';}
      t+='</tbody></table>';el.innerHTML=t;
    }

    /* Parse ALL sheets sekaligus */
    function _exParseAll(wb) {
      var allRecs = [], targetCounts = {};
      wb.SheetNames.forEach(function(sn) {
        var ws = wb.Sheets[sn];
        var raw = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
        if (raw.length < 2) return;
        var year = dY(raw, sn), area = dA(sn), target = dT(sn, raw);
        var recs = _exParseSheet(raw, year, area, target);
        recs.forEach(function(r) { r._target = target; r._sheet = sn; });
        allRecs = allRecs.concat(recs);
        targetCounts[target] = (targetCounts[target] || 0) + recs.length;
      });
      if (allRecs.length === 0) { _exMsg('Tidak berhasil mengekstrak data dari semua sheet.', false); return; }
      _exParsed = allRecs;
      // Determine combined target label
      var targets = Object.keys(targetCounts);
      var targetLabel = targets.map(function(t) { return (t||'').toUpperCase() + ' (' + targetCounts[t] + ')'; }).join(', ');
      _exShowEditableAll(targetLabel);
    }

    /* Parse single sheet (internal) */
    function _exParseSheet(raw, year, area, target){
      var recs=[],_rid=Date.now();
      try {

      /* Format A: TRANSPOSED (baris=metrik, kolom=bulan) */
      var mRow=-1,mCols={};
      for(var ri=0;ri<Math.min(10,raw.length);ri++){var row=raw[ri],cnt=0,mp={};if(!row)continue;
        for(var ci=0;ci<row.length;ci++){var m=nM(row[ci]);if(m&&!Object.values(mp).some(function(x){return x===m;})){mp[ci]=m;cnt++;}}
        if(cnt>=3&&cnt>Object.keys(mCols).length){mRow=ri;mCols=mp;}}
      if(mRow>=0&&Object.keys(mCols).length>=3){
        var MET={'impression':'imp','impressions':'imp','impresi':'imp','traffic':'traffic','trafik':'traffic','klik':'traffic',
          'leads':'leads','lead':'leads','valid leads':'valid','valid':'valid','verified leads':'verified','verified':'verified',
          'agree':'agree','deal':'agree','ps':'ps','sales':'ps','spent':'spend','spend':'spend','biaya':'spend','cost':'spend',
          'engagement':'eng','like':'likes','likes':'likes','nr':'nr','news release':'nr','portal':'portal','reach':'reach',
          'coverage':'reach','mention':'mention','positif':'positive','positive':'positive','negatif':'negative','negative':'negative',
          'netral':'neutral','neutral':'neutral','peserta':'peserta','registrasi':'registrasi','kol':'kol_count'};
        var md={};Object.keys(mCols).forEach(function(ci){md[mCols[ci]]={};});
        for(var ri2=mRow+1;ri2<raw.length;ri2++){var row2=raw[ri2];if(!row2)continue;var met='';
          for(var mc=0;mc<Math.min(4,row2.length);mc++){var cv=String(row2[mc]||'').trim().toLowerCase();if(cv&&MET[cv]){met=cv;break;}}
          if(!met)continue;var fld=MET[met];
          Object.keys(mCols).forEach(function(ci){var v=row2[parseInt(ci)];if(v!==''&&v!=null&&String(v).indexOf('#')<0)md[mCols[ci]][fld]=nN(v);});}
        var base=Date.now();
        Object.keys(md).forEach(function(mon){var dd=md[mon];if(!Object.keys(dd).some(function(k){return dd[k]!==0;}))return;
          var rec={id:++_rid,month:mon,year:year,area:area};Object.keys(dd).forEach(function(k){rec[k]=dd[k];});recs.push(rec);});
      }

      /* Format B: BLOCK SOSMED (JANUARI + header + platform rows) */
      if(recs.length===0){
        var base2=Date.now(),curMon=null;
        for(var ri3=0;ri3<raw.length;ri3++){var row3=raw[ri3];if(!row3)continue;
          for(var ci3=0;ci3<Math.min(3,row3.length);ci3++){var mm=nM(row3[ci3]);if(mm){curMon=mm;break;}}
          if(!curMon)continue;
          var plat='';for(var ci4=0;ci4<Math.min(3,row3.length);ci4++){var pv=String(row3[ci4]||'').trim().toLowerCase();if(PLATS.indexOf(pv)>=0){plat=normPlat(pv);break;}}
          if(!plat)continue;
          var hRow=null;for(var hr=ri3-1;hr>=Math.max(0,ri3-3);hr--){if(raw[hr]&&raw[hr].some(function(c){return String(c||'').toLowerCase().indexOf('follower')>=0;})){hRow=raw[hr];break;}}
          if(!hRow)continue;
          var rec2={id:++_rid,month:curMon,year:year,area:area,platform:plat};
          hRow.forEach(function(h,idx){var hl=String(h||'').toLowerCase(),val=nN(row3[idx]);
            if(hl.indexOf('follower')>=0)rec2.foll=val;else if(hl.indexOf('post')>=0)rec2.post=val;
            else if(hl.indexOf('impression')>=0)rec2.imp=val;else if(hl.indexOf('engagement')>=0||hl.indexOf('interaksi')>=0)rec2.eng=val;
            else if(hl.indexOf('like')>=0)rec2.likes=val;});
          if(rec2.foll||rec2.imp||rec2.eng||rec2.post)recs.push(rec2);
        }
        if(recs.length>0)target='sosmed';
      }

      /* Format C: MATRIX SOSMED (FM JAN, platform columns) */
      if(recs.length===0){
        var pRow=-1,pCols={};
        for(var ri4=0;ri4<Math.min(8,raw.length);ri4++){var row4=raw[ri4];if(!row4)continue;var pf=0;
          row4.forEach(function(c,ci5){var cv5=String(c||'').trim().toLowerCase();if(PLATS.indexOf(cv5)>=0){pCols[ci5]=normPlat(cv5);pf++;}});
          if(pf>=3){pRow=ri4;break;}}
        if(pRow>=0){
          var base3=Date.now(),curMon2=null;
          for(var ri5=pRow+1;ri5<raw.length;ri5++){var row5=raw[ri5];if(!row5)continue;
            for(var ci6=0;ci6<Math.min(3,row5.length);ci6++){var cv6=String(row5[ci6]||'').trim();var stripped=cv6.replace(/^FM\\s*/i,'').replace(/\\s*\\d{4}\\s*$/,'').trim();var mm2=nM(stripped);if(mm2){curMon2=mm2;break;}}
            if(!curMon2)continue;
            var met2='';for(var ci7=0;ci7<Math.min(4,row5.length);ci7++){var mv=String(row5[ci7]||'').trim().toLowerCase();if(mv==='followers'||mv==='engagement'||mv==='impression'||mv==='total post'){met2=mv;break;}}
            if(!met2)continue;
            Object.keys(pCols).forEach(function(ci8){var v2=nN(row5[parseInt(ci8)]);if(!v2)return;var pl=pCols[ci8];
              var ex=recs.find(function(r){return r.month===curMon2&&r.platform===pl;});
              if(!ex){ex={id:++_rid,month:curMon2,year:year,area:area,platform:pl,foll:0,post:0,imp:0,eng:0};recs.push(ex);}
              if(met2==='followers')ex.foll=v2;else if(met2==='total post')ex.post=v2;else if(met2==='impression')ex.imp=v2;else if(met2==='engagement')ex.eng=v2;});}
          if(recs.length>0)target='sosmed';
        }
      }

      if(recs.length===0){return [];}
      return recs;
    } catch(e){ console.error('[excel] parse error:',e); return []; } }

    function _exMsg(msg,ok){
      var el=document.getElementById('exParsed');if(!el)return;
      el.innerHTML='<div style="margin-top:12px;padding:12px;border-radius:10px;font-size:13px;'+(ok?'background:#f0fdf4;border:1px solid #86efac;color:#166534':'background:#fef2f2;border:1px solid #fca5a5;color:#991b1b')+'"><i class="fa-solid fa-'+(ok?'circle-check':'triangle-exclamation')+'"></i> '+msg+'</div>';
    }

    /* ════ EDITABLE TABLE (all sheets combined) ════ */
    function _exShowEditableAll(targetLabel) {
      var el = document.getElementById('exParsed'); if (!el || !_exParsed.length) return;
      var SKIP = ['id', '_target', '_sheet'];
      // Collect all unique columns across all records
      var colSet = {};
      _exParsed.forEach(function(r) { Object.keys(r).forEach(function(k) { if (SKIP.indexOf(k) < 0) colSet[k] = 1; }); });
      var cols = Object.keys(colSet);
      var LBL = {month:'Bulan',year:'Tahun',area:'Area',platform:'Platform',foll:'Followers',post:'Post',imp:'Impression',eng:'Engagement',likes:'Like',
        traffic:'Traffic',leads:'Leads',valid:'Valid Leads',verified:'Verified',agree:'Agree',ps:'PS',spend:'Spent',
        nr:'NR',portal:'Portal',reach:'Reach',mention:'Mention',positive:'Positif',negative:'Negatif',neutral:'Netral',
        peserta:'Peserta',registrasi:'Registrasi',kol_count:'Jumlah KOL',impression:'Impression',engagement:'Engagement'};
      var h = '<div style="margin-top:16px;padding:16px;background:var(--bg-card,#fff);border:1px solid var(--border,#e5e7eb);border-radius:12px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">' +
        '<div><span style="font-size:15px;font-weight:700"><i class="fa-solid fa-pen-to-square"></i> ' + _exParsed.length + ' Record dari semua sheet</span>' +
        '<span style="margin-left:10px;font-size:11px;padding:3px 10px;background:var(--accent);color:#fff;border-radius:99px">' + targetLabel + '</span>' +
        '<div style="font-size:11px;color:var(--text-secondary);margin-top:4px">Klik sel untuk edit &bull; ✕ hapus baris &bull; Data dari semua sheet digabung</div></div>' +
        '<button id="exBtnImport" style="white-space:nowrap;padding:10px 20px;background:var(--accent);color:#fff;border:none;border-radius:8px;font-weight:700;font-size:14px;cursor:pointer"><i class="fa-solid fa-file-import"></i> Input ' + _exParsed.length + ' Data</button>' +
        '</div><div style="overflow-x:auto;max-height:450px;overflow-y:auto"><table style="font-size:12px"><thead><tr><th style="width:32px"></th><th style="white-space:nowrap">Sheet</th>';
      cols.forEach(function(c) { h += '<th style="white-space:nowrap">' + (LBL[c] || c) + '</th>'; });
      h += '</tr></thead><tbody>';
      _exParsed.forEach(function(rec, i) {
        h += '<tr data-i="' + i + '"><td style="text-align:center"><button onclick="_exDelRow(' + i + ')" style="background:none;border:none;color:#ef4444;cursor:pointer;font-size:13px" title="Hapus">✕</button></td>';
        h += '<td style="font-size:10px;color:var(--text-secondary);white-space:nowrap">' + (rec._sheet || '').slice(0, 18) + '</td>';
        cols.forEach(function(c) {
          var v = rec[c] != null ? rec[c] : '';
          if (typeof v === 'number' && v > 0) v = v.toLocaleString('id-ID');
          h += '<td contenteditable="true" data-f="' + c + '" data-i="' + i + '" style="min-width:50px;padding:4px 6px;border:1px solid transparent;border-radius:3px" onfocus="this.style.borderColor=\\'#3b82f6\\'" onblur="this.style.borderColor=\\'transparent\\'">' + v + '</td>';
        });
        h += '</tr>';
      });
      h += '</tbody></table></div><div id="exResult" style="margin-top:10px;font-size:13px"></div></div>';
      el.innerHTML = h;
      window._exDelRow = function(i) { _exParsed.splice(i, 1); if (_exParsed.length) _exShowEditableAll(targetLabel); else el.innerHTML = ''; };
      document.getElementById('exBtnImport').addEventListener('click', function() { _exDoImportAll(); });
    }

    /* Import all: group by _target */
    function _exDoImportAll() {
      if (!_exParsed.length) { toast('Tidak ada data', 'error'); return; }
      document.querySelectorAll('#exParsed td[contenteditable]').forEach(function(td) {
        var i = parseInt(td.getAttribute('data-i')), f = td.getAttribute('data-f'), val = td.textContent.trim();
        if (i >= _exParsed.length) return;
        if (f === 'month' || f === 'year' || f === 'area' || f === 'platform') _exParsed[i][f] = val;
        else _exParsed[i][f] = nN(val.replace(/\\./g, '').replace(',', '.'));
      });
      var n = _exParsed.length, grouped = {};
      _exParsed.forEach(function(r) { var t = r._target || 'sosmed'; if (!grouped[t]) grouped[t] = []; grouped[t].push(r); });
      Object.keys(grouped).forEach(function(target) {
        var recs = grouped[target];
        recs.forEach(function(r) { delete r._target; delete r._sheet; });
        if (target === 'sosmed') { var ex = readLS(MAN_SM); recs.forEach(function(r) { ex.push(r); }); writeLS(MAN_SM, ex); if (typeof renderSmManual === 'function') renderSmManual(); }
        else if (target === 'ads') { var ex2 = readLS(MAN_ADS); recs.forEach(function(r) { ex2.push(r); }); writeLS(MAN_ADS, ex2); if (typeof renderAdsManual === 'function') renderAdsManual(); }
        else { recs.forEach(function(r) { if (typeof saveData === 'function') saveData(target, r); }); }
      });
      if (typeof window.loadAndDisplayAllData === 'function') window.loadAndDisplayAllData();
      if (typeof renderAllForCurrentYears === 'function') renderAllForCurrentYears();
      toast(n + ' data berhasil diinput', 'success');
      _exMsg('<b>' + n + ' data</b> berhasil diinput dari semua sheet!', true);
      _exParsed = [];
    }

        /* ════ EDITABLE TABLE ════ */
    function _exShowEditable(target,year){
      var el=document.getElementById('exParsed');if(!el||!_exParsed.length)return;
      var SKIP=['id'];var cols=Object.keys(_exParsed[0]).filter(function(k){return SKIP.indexOf(k)<0;});
      var LBL={month:'Bulan',year:'Tahun',area:'Area',platform:'Platform',foll:'Followers',post:'Post',imp:'Impression',eng:'Engagement',likes:'Like',
        traffic:'Traffic',leads:'Leads',valid:'Valid Leads',verified:'Verified',agree:'Agree',ps:'PS',spend:'Spent',
        nr:'NR',portal:'Portal',reach:'Reach',mention:'Mention',positive:'Positif',negative:'Negatif',neutral:'Netral',
        peserta:'Peserta',registrasi:'Registrasi',kol_count:'Jumlah KOL',impression:'Impression',engagement:'Engagement'};
      var targetLabel={'ads':'Ads / Pilar','sosmed':'Social Media','kol':'BA: KOL','event':'BA: Event','sobiz':'BA: Sobiz','webinar':'BA: Webinar','media':'BA: Media','sentiment':'BA: Sentiment'};
      var h='<div style="margin-top:16px;padding:16px;background:var(--bg-card,#fff);border:1px solid var(--border,#e5e7eb);border-radius:12px">'+
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">'+
        '<div><span style="font-size:15px;font-weight:700"><i class="fa-solid fa-pen-to-square"></i> '+_exParsed.length+' Record</span>'+
        '<span style="margin-left:10px;font-size:12px;padding:3px 10px;background:var(--accent);color:#fff;border-radius:99px">'+(targetLabel[target]||target)+' &bull; '+year+'</span>'+
        '<div style="font-size:11px;color:var(--text-secondary);margin-top:4px">Klik sel untuk edit &bull; ✕ untuk hapus baris</div></div>'+
        '<button id="exBtnImport" style="white-space:nowrap;padding:10px 20px;background:var(--accent);color:#fff;border:none;border-radius:8px;font-weight:700;font-size:14px;cursor:pointer"><i class="fa-solid fa-file-import"></i> Input '+_exParsed.length+' Data</button>'+
        '</div><div style="overflow-x:auto;max-height:420px;overflow-y:auto"><table style="font-size:12px"><thead><tr><th style="width:32px"></th>';
      cols.forEach(function(c){h+='<th style="white-space:nowrap">'+(LBL[c]||c)+'</th>';});
      h+='</tr></thead><tbody>';
      _exParsed.forEach(function(rec,i){
        h+='<tr data-i="'+i+'"><td style="text-align:center"><button onclick="_exDelRow('+i+')" style="background:none;border:none;color:#ef4444;cursor:pointer;font-size:13px" title="Hapus">✕</button></td>';
        cols.forEach(function(c){var v=rec[c]!=null?rec[c]:'';if(typeof v==='number'&&v>0)v=v.toLocaleString('id-ID');
          h+='<td contenteditable="true" data-f="'+c+'" data-i="'+i+'" style="min-width:55px;padding:5px 7px;border:1px solid transparent;border-radius:3px" onfocus="this.style.borderColor=\\'#3b82f6\\'" onblur="this.style.borderColor=\\'transparent\\'">'+v+'</td>';});
        h+='</tr>';});
      h+='</tbody></table></div><div id="exResult" style="margin-top:10px;font-size:13px"></div></div>';
      el.innerHTML=h;
      /* expose delete globally (inside iframe) */
      window._exDelRow=function(i){_exParsed.splice(i,1);if(_exParsed.length)_exShowEditable(target,year);else el.innerHTML='';};
      document.getElementById('exBtnImport').addEventListener('click',function(){_exDoImport(target);});
    }

    /* ════ IMPORT ════ */
    function _exDoImport(target){
      if(!_exParsed.length){toast('Tidak ada data','error');return;}
      /* sync edited cells */
      document.querySelectorAll('#exParsed td[contenteditable]').forEach(function(td){
        var i=parseInt(td.getAttribute('data-i')),f=td.getAttribute('data-f'),val=td.textContent.trim();
        if(i>=_exParsed.length)return;
        if(f==='month'||f==='year'||f==='area'||f==='platform')_exParsed[i][f]=val;
        else _exParsed[i][f]=nN(val.replace(/\\./g,'').replace(',','.'));});
      var n=_exParsed.length;
      if(target==='sosmed'){var ex=readLS(MAN_SM);_exParsed.forEach(function(r){ex.push(r);});writeLS(MAN_SM,ex);if(typeof renderSmManual==='function')renderSmManual();}
      else if(target==='ads'){var ex2=readLS(MAN_ADS);_exParsed.forEach(function(r){ex2.push(r);});writeLS(MAN_ADS,ex2);if(typeof renderAdsManual==='function')renderAdsManual();}
      else{_exParsed.forEach(function(r){if(typeof saveData==='function')saveData(target,r);});}
      if(typeof window.loadAndDisplayAllData==='function')window.loadAndDisplayAllData();
      if(typeof renderAllForCurrentYears==='function')renderAllForCurrentYears();
      toast(n+' data berhasil diinput ke '+(target||'').toUpperCase(),'success');
      _exMsg('<b>'+n+' data</b> berhasil diinput!',true);
      _exParsed=[];
    }
  }

    /* =================================================================
     MANUAL INPUT (Sosmed & Ads) -> localStorage
  ================================================================= */
  const MAN_SM = 'dmo_manual_sosmed', MAN_ADS = 'dmo_manual_ads';
  function readLS(k) { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { return []; } }
  function writeLS(k, v) { localStorage.setItem(k, JSON.stringify(v)); }

  function initManualInput() {
    // Wire SM/Ads table filters (reactive)
    ['smFilterArea','smFilterMonth','smFilterSearch'].forEach(function(id){
      var el=document.getElementById(id);
      if(el) el.addEventListener(id.includes('Search')?'input':'change', renderSmManual);
    });
    ['adsFilterArea','adsFilterMonth','adsFilterSearch'].forEach(function(id){
      var el=document.getElementById(id);
      if(el) el.addEventListener(id.includes('Search')?'input':'change', renderAdsManual);
    });
    const smSave = document.getElementById('btnSaveSosmed');
    const adsSave = document.getElementById('btnSaveAds');
    if (smSave) smSave.addEventListener('click', saveSosmed);
    if (adsSave) adsSave.addEventListener('click', saveAds);
    document.getElementById('smManualDeleteAll')?.addEventListener('click', () => { if (confirm('Hapus semua input sosmed manual?')) { writeLS(MAN_SM, []); renderSmManual(); renderAllForCurrentYears(); toast('Data sosmed manual dihapus', 'info'); } });
    document.getElementById('adsManualDeleteAll')?.addEventListener('click', () => { if (confirm('Hapus semua input ads manual?')) { writeLS(MAN_ADS, []); renderAdsManual(); renderAllForCurrentYears(); toast('Data ads manual dihapus', 'info'); } });

    // Quick "Reset Data" buttons on the Social Media & Ads dashboard pages
    document.getElementById('btnResetSmData')?.addEventListener('click', () => {
      if (!confirm('Hapus semua data input sosmed manual & target KPI Sosmed?')) return;
      writeLS(MAN_SM, []);
      localStorage.removeItem('dmo_sosmed_kpi');
      renderSmManual(); updateStorageStat();
      renderSocialMedia(currentYear('yearSwitchSM'));
      toast('Data sosmed & target KPI direset', 'info');
    });
    document.getElementById('btnResetAdsData')?.addEventListener('click', () => {
      if (!confirm('Hapus semua data input ads / pilar manual?')) return;
      writeLS(MAN_ADS, []);
      renderAdsManual(); updateStorageStat();
      renderAds(currentYear('yearSwitchAds'));
      toast('Data ads / pilar direset', 'info');
    });

    renderSmManual(); renderAdsManual();
  }
  function val(id) { const e = document.getElementById(id); return e ? e.value : ''; }
  function saveSosmed() {
    const rec = {
      id: Date.now(), year: val('inSmYear'), month: val('inSmMonth'), area: val('inSmArea'), platform: val('inSmPlatform'),
      foll: num(val('inSmFoll')), post: num(val('inSmPost')), imp: num(val('inSmImp')), eng: num(val('inSmEng'))
    };
    const arr = readLS(MAN_SM); arr.push(rec); writeLS(MAN_SM, arr);
    renderSmManual(); renderAllForCurrentYears(); toast('Data sosmed tersimpan', 'success');
    ['inSmFoll', 'inSmPost', 'inSmImp', 'inSmEng'].forEach(i => { const e = document.getElementById(i); if (e) e.value = ''; });
  }
  function saveAds() {
    const rec = {
      id: Date.now(), year: val('inAdsYear'), month: val('inAdsMonth'), area: val('inAdsArea'),
      imp: num(val('inAdsImp')), traffic: num(val('inAdsTraffic')), leads: num(val('inAdsLeads')),
      valid: num(val('inAdsValid')), verified: num(val('inAdsVerified')), agree: num(val('inAdsAgree')),
      ps: num(val('inAdsPS')), spend: num(val('inAdsSpend'))
    };
    const arr = readLS(MAN_ADS); arr.push(rec); writeLS(MAN_ADS, arr);
    renderAdsManual(); renderAllForCurrentYears(); toast('Data ads tersimpan', 'success');
    ['inAdsImp', 'inAdsTraffic', 'inAdsLeads', 'inAdsValid', 'inAdsVerified', 'inAdsAgree', 'inAdsPS', 'inAdsSpend'].forEach(i => { const e = document.getElementById(i); if (e) e.value = ''; });
  }
  function renderSmManual() {
    const tb = document.getElementById('smManualBody'); if (!tb) return;
    const fArea = (document.getElementById('smFilterArea')||{}).value||'all';
    const fMonth = (document.getElementById('smFilterMonth')||{}).value||'all';
    const fSearch = (document.getElementById('smFilterSearch')||{}).value||'';
    var arr = readLS(MAN_SM).slice().sort(function(a,b){return (b.id||0)-(a.id||0);});
    if (fArea!=='all') arr=arr.filter(function(d){return d.area&&d.area.indexOf(fArea)>=0;});
    if (fMonth!=='all') arr=arr.filter(function(d){return d.month===fMonth;});
    if (fSearch) { var q=fSearch.toLowerCase(); arr=arr.filter(function(d){return Object.values(d).join(' ').toLowerCase().indexOf(q)>=0;}); }
    tb.innerHTML = arr.length ? arr.map(d =>
      '<tr><td>' + (d.month||'') + ' ' + (d.year||'') + '</td><td>' + (d.area||'-') + '</td><td>' + (d.platform||'-') + '</td><td>' + fmt(d.foll) + '</td><td>' + fmt(d.post) + '</td><td>' + fmt(d.imp) + '</td><td>' + fmt(d.eng) +
      '</td><td><button class="btn-delete" data-del-sm="' + d.id + '"><i class="fa-solid fa-trash"></i></button></td></tr>'
    ).join('') : emptyRow(8, fSearch||fArea!=='all'||fMonth!=='all'?'Tidak ada data yang cocok':'Belum ada input sosmed manual.');
    tb.querySelectorAll('[data-del-sm]').forEach(b => b.addEventListener('click', () => {
      writeLS(MAN_SM, readLS(MAN_SM).filter(x => x.id != b.getAttribute('data-del-sm'))); renderSmManual(); renderAllForCurrentYears();
    }));
  }
  function renderAdsManual() {
    const tb = document.getElementById('adsManualBody'); if (!tb) return;
    const fArea = (document.getElementById('adsFilterArea')||{}).value||'all';
    const fMonth = (document.getElementById('adsFilterMonth')||{}).value||'all';
    const fSearch = (document.getElementById('adsFilterSearch')||{}).value||'';
    var arr = readLS(MAN_ADS).slice().sort(function(a,b){return (b.id||0)-(a.id||0);});
    if (fArea!=='all') arr=arr.filter(function(d){return d.area&&d.area.indexOf(fArea)>=0;});
    if (fMonth!=='all') arr=arr.filter(function(d){return d.month===fMonth;});
    if (fSearch) { var q=fSearch.toLowerCase(); arr=arr.filter(function(d){return Object.values(d).join(' ').toLowerCase().indexOf(q)>=0;}); }
    tb.innerHTML = arr.length ? arr.map(d =>
      '<tr><td>' + (d.month||'') + ' ' + (d.year||'') + '</td><td>' + (d.area||'-') + '</td><td>' + fmt(d.imp) + '</td><td>' + fmt(d.traffic) + '</td><td>' + fmt(d.leads) + '</td><td>' + fmt(d.valid) + '</td><td>' + fmt(d.agree) + '</td><td>' + fmt(d.ps) + '</td><td>' + rupiah(d.spend) +
      '</td><td><button class="btn-delete" data-del-ads="' + d.id + '"><i class="fa-solid fa-trash"></i></button></td></tr>'
    ).join('') : emptyRow(10, fSearch||fArea!=='all'||fMonth!=='all'?'Tidak ada data yang cocok':'Belum ada input ads manual.');
    tb.querySelectorAll('[data-del-ads]').forEach(b => b.addEventListener('click', () => {
      writeLS(MAN_ADS, readLS(MAN_ADS).filter(x => x.id != b.getAttribute('data-del-ads'))); renderAdsManual(); renderAllForCurrentYears();
    }));
  }

  /* =================================================================
     SETTINGS
  ================================================================= */
  function initSettings() {
    const t = getTargets();
    if (document.getElementById('tgtLeads')) document.getElementById('tgtLeads').value = t.leads;
    if (document.getElementById('tgtSales')) document.getElementById('tgtSales').value = t.sales;
    if (document.getElementById('tgtFollowers')) document.getElementById('tgtFollowers').value = t.followers;
    if (document.getElementById('tgtEngagement')) document.getElementById('tgtEngagement').value = t.engagement;

    document.getElementById('btnSaveTargets')?.addEventListener('click', () => {
      writeLS('dmo_targets', {
        leads: num(val('tgtLeads')), sales: num(val('tgtSales')),
        followers: num(val('tgtFollowers')), engagement: num(val('tgtEngagement'))
      });
      toast('Target KPI disimpan', 'success');
      renderKPI(currentYear('yearSwitchKpi'));
    });

    document.getElementById('btnResetAll')?.addEventListener('click', () => {
      if (!confirm('Hapus SEMUA data manual (Brand Activation, Sosmed, Ads)? Data Excel bawaan tidak terhapus.')) return;
      ['ba_kol_data', 'ba_event_data', 'ba_sobiz_data', 'ba_webinar_data', 'ba_media_data', 'ba_sentiment_data', MAN_SM, MAN_ADS].forEach(k => localStorage.removeItem(k));
      // Restore the Excel baseline for Brand Activation (per the note above).
      seedBA(true);
      if (typeof window.loadAndDisplayAllData === 'function') window.loadAndDisplayAllData();
      renderSmManual(); renderAdsManual(); updateStorageStat();
      toast('Data manual direset ke data Excel bawaan', 'info');
    });
    updateStorageStat();

    // Retry: re-render setelah 2s untuk menangkap data Firebase yang datang terlambat
    setTimeout(function() {
      syncManualIntoData();
      renderAllForCurrentYears();
    }, 2000);
  }
  function updateStorageStat() {
    const el = document.getElementById('storageStat'); if (!el) return;
    const keys = ['ba_kol_data', 'ba_event_data', 'ba_sobiz_data', 'ba_webinar_data', 'ba_media_data', 'ba_sentiment_data', MAN_SM, MAN_ADS];
    let total = 0;
    keys.forEach(k => { try { total += (JSON.parse(localStorage.getItem(k) || '[]')).length; } catch (e) { } });
    el.textContent = total + ' record';
  }

  /* =================================================================
     BA OVERVIEW PILL NAV
  ================================================================= */
  function initPillNav() {
    document.querySelectorAll('.ba-pill[data-goto]').forEach(p => {
      p.addEventListener('click', () => {
        const target = p.getAttribute('data-goto');
        const navItem = document.querySelector('[data-page="' + target + '"]');
        if (navItem) navItem.click();
      });
    });
  }

  /* =================================================================
     EXPORT (CSV + Print)
  ================================================================= */
  function exportTableCSV(headEl, bodyEl, filename) {
    if (!bodyEl) return;
    let csv = [];
    if (headEl) headEl.querySelectorAll('tr').forEach(tr => csv.push([...tr.children].map(td => '"' + td.textContent.trim().replace(/"/g, '""') + '"').join(',')));
    bodyEl.querySelectorAll('tr').forEach(tr => csv.push([...tr.children].filter(td => !td.querySelector('button')).map(td => '"' + td.textContent.trim().replace(/"/g, '""') + '"').join(',')));
    const blob = new Blob(['\\ufeff' + csv.join('\\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    toast('Tabel diekspor ke CSV', 'success');
  }
  function initExport() {
    document.querySelectorAll('[data-export]').forEach(btn => {
      btn.addEventListener('click', () => {
        const which = btn.getAttribute('data-export');
        if (which === 'reportTable') {
          exportTableCSV(document.getElementById('reportHead'), document.getElementById('reportBody'), 'DMO_TREG3_Report.csv');
        } else if (which === 'smTable') {
          // build a header row for the SM table manually
          const fakeHead = document.createElement('div');
          fakeHead.innerHTML = '<tr><td>Periode</td><td>Area</td><td>Platform</td><td>Followers</td><td>Post</td><td>Impression</td><td>Engagement</td></tr>';
          exportTableCSV(fakeHead, document.getElementById('smTableBody'), 'DMO_TREG3_Sosmed.csv');
        }
      });
    });
  }

  /* =================================================================
     YEAR SWITCH wiring
  ================================================================= */
  function currentYear(selId) {
    const s = document.getElementById(selId);
    return s ? s.value : 'all';
  }
  function wireYear(selId, fn) {
    const s = document.getElementById(selId);
    if (!s) return;
    s.addEventListener('change', () => fn(s.value));
  }

  /* =================================================================
     INIT
  ================================================================= */
  // Gabungkan input manual (Sosmed & Ads) ke DMO_DATA agar muncul di semua dashboard/section.
  function syncManualIntoData() {
    try {
      const FULLMON = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
      const SHORTMON = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
      const SUMK = ['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'];
      const mi = m => { var i = FULLMON.indexOf(m); if (i >= 0) return i; i = SHORTMON.indexOf(m); if (i >= 0) return i; var s = String(m||'').trim().toLowerCase(); for (var j=0;j<12;j++) if (s===FULLMON[j].toLowerCase()||s===SHORTMON[j].toLowerCase()) return j; return -1; };
      D.sosmed = { summary: {}, detail: {} };
      D.ads = {};
      readLS(MAN_SM).forEach(r => {
        const idx = mi(r.month); if (idx < 0) return;
        const an = (String(r.area).indexOf('2') >= 0) ? 2 : 1;
        const key = 'area' + an + '_' + r.year, mk = SUMK[idx];
        const S = D.sosmed.summary; S[key] = S[key] || {};
        const c = S[key][mk] = S[key][mk] || { Followers:0, Engagement:0, Impression:0, 'Total Post':0 };
        c.Followers += num(r.foll); c.Engagement += num(r.eng); c.Impression += num(r.imp); c['Total Post'] += num(r.post);
        const DET = D.sosmed.detail; DET[key] = DET[key] || {}; DET[key][mk] = DET[key][mk] || {};
        const p = DET[key][mk][r.platform] = DET[key][mk][r.platform] || { Followers:0, Engagement:0, Impression:0, 'Total Post':0 };
        p.Followers = num(r.foll); p.Engagement += num(r.eng); p.Impression += num(r.imp); p['Total Post'] += num(r.post);
      });
      const AMAP = { Impression:'imp', Traffic:'traffic', Leads:'leads', 'Valid Leads':'valid', 'Verified Leads':'verified', Agree:'agree', PS:'ps', Spent:'spend' };
      readLS(MAN_ADS).forEach(r => {
        const idx = mi(r.month); if (idx < 0) return;
        const A = D.ads; A[r.year] = A[r.year] || {};
        Object.keys(AMAP).forEach(K => {
          const v = num(r[AMAP[K]]);
          A[r.year][K] = A[r.year][K] || { ytd:0, m:new Array(12).fill(0) };
          A[r.year][K].m[idx] += v; A[r.year][K].ytd += v;
        });
      });
    } catch (e) { console.error('[sosmed] syncManualIntoData', e); }
  }

  function renderAllForCurrentYears() {
    syncManualIntoData();
    renderOverview(currentYear('yearSwitch'));
    renderAds(currentYear('yearSwitchAds'));
    renderSocialMedia(currentYear('yearSwitchSM'));
    renderArea(currentYear('yearSwitchArea'));
    renderKPI(currentYear('yearSwitchKpi'));
    renderReports(currentYear('yearSwitchRep'), reportMode);
    renderBACharts();
    if (typeof renderSmManual === 'function') renderSmManual();
    if (typeof renderAdsManual === 'function') renderAdsManual();
  }

  // Expose render functions globally for inline filter handlers
  window.DMO = window.DMO || {};
  window.DMO.renderOverview = function(){ syncManualIntoData(); renderOverview(currentYear('yearSwitch')); };
  window.DMO.renderAds = function(){ syncManualIntoData(); renderAds(currentYear('yearSwitchAds')); };
  window.DMO.renderSocialMedia = function(){ syncManualIntoData(); renderSocialMedia(currentYear('yearSwitchSM')); };
  window.DMO.renderArea = function(){ syncManualIntoData(); renderArea(currentYear('yearSwitchArea')); };
  window.DMO.renderKPI = function(){ syncManualIntoData(); renderKPI(currentYear('yearSwitchKpi')); };
  window.DMO.renderReports = function(){ syncManualIntoData(); renderReports(currentYear('yearSwitchRep'), reportMode); };
  window.DMO.renderAllForCurrentYears = function(){ syncManualIntoData(); renderAllForCurrentYears(); };
  window.DMO.renderSmManual = typeof renderSmManual === 'function' ? renderSmManual : function(){};
  window.DMO.renderAdsManual = typeof renderAdsManual === 'function' ? renderAdsManual : function(){};


  // Re-render the data for a specific page when the user navigates to it
  function renderPage(actualPage) {
    syncManualIntoData();
    switch (actualPage) {
      case 'overview': renderOverview(currentYear('yearSwitch')); break;
      case 'social-media': renderSocialMedia(currentYear('yearSwitchSM')); break;
      case 'ads': renderAds(currentYear('yearSwitchAds')); break;
      case 'area-comparison': renderArea(currentYear('yearSwitchArea')); break;
      case 'kpi': renderKPI(currentYear('yearSwitchKpi')); break;
      case 'reports': renderReports(currentYear('yearSwitchRep'), reportMode); break;
      case 'brand-activation': case 'ba-kol': case 'ba-event': case 'ba-sobiz': case 'ba-webinar': case 'ba-media': case 'ba-sentiment': case 'ba-joinx':
        if (typeof window.loadAndDisplayAllData === 'function') window.loadAndDisplayAllData();
        renderBACharts();
        break;
      default: break;
    }
  }

  function init() {
    // page-title tweak for rebrand
    if (typeof pageTitles !== 'undefined') pageTitles['ads'] = 'Ads / Pilar';

    // wire year switchers
    // === REACTIVE FILTER WIRING ===
    function rr(fn, yid) {
      return function() { syncManualIntoData(); fn(currentYear(yid)); };
    }
    // Year switchers
    wireYear('yearSwitch', function(y){ syncManualIntoData(); renderOverview(y); });
    wireYear('yearSwitchAds', function(y){ syncManualIntoData(); renderAds(y); });
    wireYear('yearSwitchSM', function(y){ syncManualIntoData(); renderSocialMedia(y); });
    wireYear('yearSwitchArea', function(y){ syncManualIntoData(); renderArea(y); });
    wireYear('yearSwitchKpi', function(y){ syncManualIntoData(); renderKPI(y); });
    wireYear('yearSwitchRep', function(y){ syncManualIntoData(); renderReports(y, reportMode); });
    // Overview month filter
    ['ovrMonthFilter'].forEach(function(id){
      var el=document.getElementById(id); if(el) el.addEventListener('change', rr(renderOverview,'yearSwitch'));
    });
    // Ads month filter
    ['adsMonthFilter'].forEach(function(id){
      var el=document.getElementById(id); if(el) el.addEventListener('change', rr(renderAds,'yearSwitchAds'));
    });
    // Social Media month
    var smMF=document.getElementById('smMonthFilter');
    if(smMF) smMF.addEventListener('change', rr(renderSocialMedia,'yearSwitchSM'));

    // report tab modes
    document.querySelectorAll('.report-tab').forEach(tab => {
      tab.addEventListener('click', () => renderReports(currentYear('yearSwitchRep'), tab.getAttribute('data-report')));
    });

    initExcelUpload();
    initManualInput();
    initSettings();
    initPillNav();
    initExport();
    initSosmedUI();

    // Seed Brand Activation "Manajemen Data" tables from the Excel dataset
    // (once per browser) so they aren't empty, then refresh those tables.
    seedBA(false);
    if (typeof window.loadAndDisplayAllData === 'function') window.loadAndDisplayAllData();

    // initial render of all real-data views (overwrites dummy charts)
    renderAllForCurrentYears();

    // re-render when dark mode toggles so chart/text colors refresh
    const themeBtn = document.getElementById('darkModeToggle') || document.querySelector('.theme-toggle, [data-theme-toggle]');
    if (themeBtn) themeBtn.addEventListener('click', () => setTimeout(renderAllForCurrentYears, 120));

    updateStorageStat();
  }

  // expose
  // Merge with earlier DMO exports (don't overwrite)
    Object.assign(window.DMO, { toast: toast, renderAllForCurrentYears: function(){ syncManualIntoData(); renderAllForCurrentYears(); }, renderPage: renderPage, fmt: fmt, rupiah: rupiah });

  // run after the original DOMContentLoaded (which fires its charts at ~200ms)
  document.addEventListener('DOMContentLoaded', () => setTimeout(function(){ try{init();}catch(e){console.error('[sosmed] IIFE init:',e);var l=document.getElementById('loader');if(l)l.remove();} }, 420));
})();

<\/script>
</body>
</html>
`;