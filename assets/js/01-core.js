// ============================================================================
// CORE — Storage, Akses, Util & Helper
// localStorage helper, kontrol akses, format tanggal/angka, avatar, KPI & grafik kecil.
// ============================================================================

// Helper tanggal (dipakai dashboard, tasks, reports)
const today = new Date();
const dOffset = (n) => { const dt = new Date(today); dt.setDate(dt.getDate()+n); return dt.toISOString().split("T")[0]; };
const weekAgo = (n) => { const dt = new Date(today); dt.setDate(dt.getDate()-n); return dt.toISOString().split("T")[0]; };

const LS = {
  get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};
const DATA_VERSION = "template_v1_empty";

// Akses default tiap section (selain Manager yang selalu punya akses penuh).
// Template kosong: belum ada akun lain, jadi daftar awal kosong.
// Manager memberi akses ke akun baru lewat halaman "Hak Akses".
const DEFAULT_ACCESS = {
  sosmed:  [],
  finance: [],
  kpi: {}, // { userId: "view" | "edit" } — beda dari sosmed/finance yang cuma on/off
};

function initStorage() {
  if (LS.get("dmo_data_version") !== DATA_VERSION) {
    LS.set("dmo_users", SEED_USERS);
    LS.set("dmo_tasks", SEED_TASKS);
    LS.set("dmo_logs", SEED_LOGS);
    LS.set("dmo_docs", []);
    LS.set("dmo_access", DEFAULT_ACCESS);
    LS.set("dmo_data_version", DATA_VERSION);
    localStorage.removeItem("dmo_session");
  }
  if (!LS.get("dmo_docs")) LS.set("dmo_docs", []);
  if (!LS.get("dmo_access")) LS.set("dmo_access", DEFAULT_ACCESS);
}

// ─── ACCESS CONTROL HELPERS ───────────────────────────────────────────────
function getAccess() {
  const a = LS.get("dmo_access") || {};
  return { sosmed: a.sosmed || [], finance: a.finance || [], kpi: a.kpi || {} };
}
// Manager selalu punya akses; user lain dicek dari daftar dmo_access.
function userHasAccess(user, section) {
  if (!user) return false;
  if (user.role === "manager") return true;
  const acc = getAccess();
  return (acc[section] || []).includes(user.id);
}
// Akses halaman KPI bertingkat: "edit" (isi realisasi bulanan), "view" (lihat saja), atau null (tidak ada akses).
// Manager selalu "edit" penuh (termasuk kelola definisi KPI).
function kpiAccessLevel(user) {
  if (!user) return null;
  if (user.role === "manager") return "edit";
  const acc = getAccess();
  return acc.kpi[user.id] || null;
}
// Set level akses KPI 1 user (hanya boleh dipanggil Manager). level: "none" | "view" | "edit".
function setKpiAccess(userId, level) {
  if (!state.currentUser || state.currentUser.role !== "manager") return;
  const acc = getAccess();
  if (level === "none") delete acc.kpi[userId];
  else acc.kpi[userId] = level;
  LS.set("dmo_access", acc);
  const users = LS.get("dmo_users") || [];
  const nm = (users.find(x => x.id === userId)?.name || "User").split(" ")[0];
  const label = level === "none" ? "dicabut dari" : level === "view" ? "(Lihat) diberikan ke" : "(Edit) diberikan ke";
  showToast(`Akses KPI ${label} ${nm}`);
  render();
}
// Toggle akses 1 user untuk 1 section (hanya boleh dipanggil Manager).
function toggleAccess(userId, section) {
  if (!state.currentUser || state.currentUser.role !== "manager") return;
  const acc = getAccess();
  const list = acc[section] || [];
  const idx = list.indexOf(userId);
  let granted;
  if (idx >= 0) { list.splice(idx, 1); granted = false; }
  else { list.push(userId); granted = true; }
  acc[section] = list;
  LS.set("dmo_access", acc);
  const users = LS.get("dmo_users") || [];
  const nm = (users.find(x => x.id === userId)?.name || "User").split(" ")[0];
  const secLabel = section === "sosmed" ? "Sosmed DMO" : "Finance DMO";
  showToast(`Akses ${secLabel} ${granted ? "diberikan ke" : "dicabut dari"} ${nm}`);
  render();
}

// Utility & formatting functions
const avatarColors = ["#3b82f6","#10d9a0","#f59e0b","#f43f6e","#a78bfa","#22d3ee","#fb923c"];
const avatarColor = name => avatarColors[(name?.charCodeAt(0)||0) % avatarColors.length];
const initials = name => (name||"?").split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
const fmtDate = s => s ? new Date(s+"T00:00:00").toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"}) : "—";
const fmtDateShort = s => s ? new Date(s+"T00:00:00").toLocaleDateString("id-ID",{day:"numeric",month:"short"}) : "—";
const daysLeft = dl => Math.ceil((new Date(dl) - new Date()) / 86400000);
const numFmt = n => typeof n === "number" && n >= 1000 ? n.toLocaleString("id-ID") : n;
const progColor = p => p >= 80 ? "prog-green" : p >= 50 ? "prog-amber" : "prog-red";
// Task tipe "daily" (Tugas Harian) statusnya reset otomatis tiap pergantian
// hari. Dipanggil di awal setiap render(): kalau ada task Harian yang
// lastResetDate-nya bukan hari ini, status hari sebelumnya diarsipkan ke
// dailyHistory, lalu status di-reset ke "ongoing" utk hari yang baru.
// Idempotent & murah — hanya benar-benar menulis LS kalau ada perubahan.
function reconcileDailyTasks() {
  const today = dOffset(0);
  const tasks = LS.get("dmo_tasks") || [];
  let changed = false;
  const updated = tasks.map(t => {
    if (t.type !== "daily") return t;
    if (t.lastResetDate === today) return t;
    const history = { ...(t.dailyHistory || {}) };
    if (t.lastResetDate) history[t.lastResetDate] = t.status;
    changed = true;
    return { ...t, status: "ongoing", lastResetDate: today, dailyHistory: history };
  });
  if (changed) LS.set("dmo_tasks", updated);
}
// Badge kecil "🔁 Harian" ditempel di sebelah badge KPI Parameter pada task tipe daily.
const taskTypeBadgeHTML = task => task.type === "daily" ? `<span class="badge badge-purple" style="font-size:9px">🔁 Harian</span>` : "";
// Label deadline: task "Harian" tidak punya deadline tunggal (berulang tiap hari).
const taskDeadlineLabel = task => task.type === "daily" ? "Setiap hari" : fmtDate(task.deadline);

const getGrade = score => {
  if (score >= 0.9) return { label:"⭐ A", color:"var(--green)", bg:"var(--green-bg)" };
  if (score >= 0.8) return { label:"✅ B", color:"var(--accent)", bg:"var(--accent-glow)" };
  if (score >= 0.7) return { label:"🟡 C", color:"var(--amber)", bg:"var(--amber-bg)" };
  return { label:"🔴 D", color:"var(--red)", bg:"var(--red-bg)" };
};
// Tingkat penyelesaian = proporsi task berstatus "completed" dari total task (0–1).
// Tidak lagi berbasis target/realisasi/bobot manual — murni dari status task.
const calcKPI = tasks => {
  if (!tasks.length) return 0;
  return tasks.filter(t => t.status === "completed").length / tasks.length;
};
const statusBadgeHTML = s => {
  const map = { completed:["badge-green","✅ Tercapai"], ongoing:["badge-blue","🔵 Ongoing"], overdue:["badge-red","🔴 Overdue"] };
  const [cls, label] = map[s]||["badge-gray",s];
  return `<span class="badge ${cls}">${label}</span>`;
};
const avatarHTML = (name, cls="", photo="") => photo
  ? `<div class="avatar ${cls}" style="padding:0;overflow:hidden"><img src="${photo}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block"/></div>`
  : `<div class="avatar ${cls}" style="background:${avatarColor(name)}">${initials(name)}</div>`;

// ─── SVG CHARTS ─────────────────────────────────────────────────────────
function donutSVG(segments, size=110) {
  const r=38, cx=55, cy=55, circ=2*Math.PI*r;
  const total = segments.reduce((s,x)=>s+x.value,0);
  if (!total) return `<div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;color:var(--text3);font-size:12px">No data</div>`;
  let offset=0, paths="";
  segments.forEach((seg,i) => {
    const dash=(seg.value/total)*circ;
    paths+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="18" stroke-dasharray="${dash} ${circ-dash}" stroke-dashoffset="${-offset}" style="transform:rotate(-90deg);transform-origin:center"/>`;
    offset+=dash;
  });
  return `<svg width="${size}" height="${size}" viewBox="0 0 110 110">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--bg5)" stroke-width="18"/>
    ${paths}
    <text x="${cx}" y="${cy-4}" text-anchor="middle" fill="var(--text)" font-size="16" font-weight="700" font-family="JetBrains Mono">${total}</text>
    <text x="${cx}" y="${cy+12}" text-anchor="middle" fill="var(--text3)" font-size="10">tasks</text>
  </svg>`;
}

function barChartHTML(data, maxH=100, opts={}) {
  const {unit="%", colorMode="score", flatColor="var(--accent)"} = opts;
  const max = Math.max(...data.map(d=>d.value), 1);
  return `<div class="bar-chart">${data.map(d => {
    const h = (d.value/max)*maxH;
    const bg = colorMode==="flat" ? `linear-gradient(180deg,${flatColor},${flatColor})` : (d.value>=80?"linear-gradient(180deg,var(--green),#06b07e)":d.value>=50?"linear-gradient(180deg,var(--amber),#d97706)":"linear-gradient(180deg,var(--red),#dc2626)");
    return `<div class="bar-col"><div class="bar-val">${d.value}${unit}</div><div class="bar" style="height:${h}px;background:${bg}"></div><div class="bar-label" title="${d.label}">${d.label}</div></div>`;
  }).join("")}</div>`;
}

function lineChartSVG(points, width=280, height=80, color="var(--accent)", unit="%") {
  if (points.length<2) return `<div style="height:${height}px;display:flex;align-items:center;justify-content:center;color:var(--text3);font-size:12px">Butuh min. 2 data</div>`;
  const maxY=Math.max(...points.map(p=>p.y),1), pad=12;
  const w=width-pad*2, h=height-pad*2;
  const xs=points.map((_,i)=>pad+(i/(points.length-1))*w);
  const ys=points.map(p=>pad+h-((p.y/maxY)*h));
  const pathD=xs.map((x,i)=>`${i===0?"M":"L"}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(" ");
  const areaD=pathD+` L${xs[xs.length-1].toFixed(1)},${(pad+h).toFixed(1)} L${xs[0].toFixed(1)},${(pad+h).toFixed(1)} Z`;
  const dots=xs.map((x,i)=>`<circle cx="${x}" cy="${ys[i]}" r="3" fill="${color}" stroke="var(--bg)" stroke-width="2"/>`).join("");
  const labels=points.map((p,i)=>`<text x="${xs[i]}" y="${ys[i]-6}" text-anchor="middle" fill="var(--text2)" font-size="11" font-family="JetBrains Mono">${p.y}${unit}</text>`).join("");
  return `<svg width="${width}" height="${height}">
    <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${color}" stop-opacity="0.3"/><stop offset="100%" stop-color="${color}" stop-opacity="0.02"/></linearGradient></defs>
    <path d="${areaD}" fill="url(#ag)"/>
    <path d="${pathD}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    ${dots}${labels}
  </svg>`;
}

// App state management
