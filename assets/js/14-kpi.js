// ============================================================================
// FITUR: KPI (Target & Realisasi Manual)
// Halaman KPI tim — diisi manual (bukan otomatis dari task), dilacak per
// bulan supaya kelihatan tren setahun. Akses diatur lewat halaman Hak Akses:
// Manager selalu penuh; staff/intern bisa diberi "Lihat" atau "Lihat + Edit".
// "Edit" di sini artinya bisa mengisi angka realisasi bulanan. Menambah,
// mengubah target, atau menghapus item KPI tetap khusus Manager.
// ============================================================================

const KPI_MONTHS = [
  ["jan","Jan"],["feb","Feb"],["mar","Mar"],["apr","Apr"],["mei","Mei"],["jun","Jun"],
  ["jul","Jul"],["agu","Agu"],["sep","Sep"],["okt","Okt"],["nov","Nov"],["des","Des"]
];

function calcKpiAchievement(item) {
  const nums = KPI_MONTHS
    .map(([k]) => item.monthly?.[k])
    .filter(v => v !== null && v !== undefined && v !== "")
    .map(Number);
  if (!nums.length) return { value: 0, hasData: false };
  const value = item.aggMode === "sum" ? nums.reduce((a,b)=>a+b,0) : nums.reduce((a,b)=>a+b,0) / nums.length;
  return { value, hasData: true };
}

function renderKpiPage() {
  const level = kpiAccessLevel(state.currentUser);
  if (!level) return `<div class="empty-state"><div class="empty-icon">🔒</div><p>Kamu belum punya akses ke halaman KPI.</p><p style="font-size:12px;margin-top:4px">Minta Manager untuk memberi akses lewat halaman Hak Akses.</p></div>`;
  const isManager = state.currentUser.role === "manager";
  const canEdit = level === "edit";
  const kpis = LS.get("dmo_kpis") || [];

  const monthHeaders = KPI_MONTHS.map(([,label])=>`<th style="text-align:center">${label}</th>`).join("");
  const colCount = 2 + KPI_MONTHS.length + 2 + (isManager?1:0);

  const rows = kpis.map(item => {
    const { value, hasData } = calcKpiAchievement(item);
    const pct = item.target > 0 ? Math.round((value/item.target)*100) : 0;
    const pctColor = pct>=100?"var(--green)":pct>=70?"var(--amber)":"var(--red)";
    const monthCells = KPI_MONTHS.map(([k])=>{
      const v = item.monthly?.[k];
      return canEdit
        ? `<td style="text-align:center"><input type="number" value="${v??''}" placeholder="-" class="mono" style="width:56px;padding:4px 6px;font-size:11px;text-align:center;background:var(--bg3);border:1px solid var(--border);border-radius:6px;color:var(--text)" onchange="updateKpiMonth('${item.id}','${k}',this.value)"/></td>`
        : `<td class="mono" style="text-align:center;font-size:11px;color:var(--text2)">${v!==null&&v!==undefined&&v!==""?numFmt(v):"—"}</td>`;
    }).join("");
    return `<tr>
      <td>
        <div style="font-weight:600;font-size:13px">${item.name}</div>
        <div style="font-size:10px;color:var(--text3)">${item.unit?item.unit+" · ":""}${item.aggMode==="sum"?"Total":"Rata-rata"}</div>
      </td>
      <td class="mono" style="text-align:center;font-weight:700">${numFmt(item.target)}</td>
      ${monthCells}
      <td class="mono" style="text-align:center;font-weight:700;color:var(--text2)">${hasData?numFmt(Math.round(value*100)/100):"—"}</td>
      <td style="text-align:center"><span style="font-weight:800;color:${pctColor}">${pct}%</span></td>
      ${isManager?`<td style="text-align:center;white-space:nowrap"><button class="btn btn-ghost btn-sm" onclick="openModal('kpi-edit','${item.id}')">Edit</button> <button class="btn btn-danger btn-sm" onclick="deleteKpiItem('${item.id}')">🗑️</button></td>`:""}
    </tr>`;
  }).join("");

  return `
    <div class="page-header">
      <div><div class="page-title">🎯 KPI</div><div class="page-subtitle">Target & realisasi KPI tim — diisi manual per bulan</div></div>
      ${isManager?`<button class="btn btn-primary" onclick="openModal('kpi-form')">+ Tambah KPI</button>`:""}
    </div>
    <div class="card" style="padding:0"><div class="table-wrap"><table>
      <thead><tr>
        <th style="text-align:left">Item KPI</th>
        <th style="text-align:center">Target</th>
        ${monthHeaders}
        <th style="text-align:center">Total / Rata²</th>
        <th style="text-align:center">Capaian</th>
        ${isManager?`<th style="text-align:center">Aksi</th>`:""}
      </tr></thead>
      <tbody>${kpis.length===0?`<tr><td colspan="${colCount}"><div class="empty-state"><div class="empty-icon">🎯</div><p>Belum ada KPI.${isManager?' Klik "+ Tambah KPI" untuk mulai.':''}</p></div></td></tr>`:""}${rows}</tbody>
    </table></div></div>
    ${!canEdit?`<div style="font-size:11px;color:var(--text3);margin-top:10px">👁️ Kamu punya akses lihat saja untuk halaman ini.</div>`:""}`;
}

function updateKpiMonth(id, monthKey, value) {
  if (kpiAccessLevel(state.currentUser) !== "edit") { showToast("Kamu tidak punya akses edit."); return; }
  const kpis = LS.get("dmo_kpis") || [];
  const num = value === "" ? null : Number(value);
  LS.set("dmo_kpis", kpis.map(k => k.id===id ? {...k, monthly:{...k.monthly, [monthKey]:num}} : k));
  render();
}

function renderKpiFormModal() {
  return `
    <div class="modal-header">
      <div><div class="modal-title">Tambah KPI</div><div class="modal-subtitle">Realisasi diisi manual per bulan setelah dibuat</div></div>
      <button class="close-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="form-group"><label>Nama KPI *</label><input id="kf-name" placeholder="e.g. Brand Sentiment"/></div>
    <div class="form-row">
      <div class="form-group"><label>Target *</label><input type="number" id="kf-target" placeholder="e.g. 83"/></div>
      <div class="form-group"><label>Satuan (opsional)</label><input id="kf-unit" placeholder="e.g. %, followers, impression"/></div>
    </div>
    <div class="form-group">
      <label>Cara Hitung Capaian</label>
      <select id="kf-agg">
        <option value="sum">Total dijumlah tiap bulan — cocok utk followers, impression, traffic, leads, dll</option>
        <option value="avg">Rata-rata bulanan — cocok utk persentase/skor, e.g. Brand Sentiment</option>
      </select>
    </div>
    <div id="kf-error" style="color:var(--red);font-size:12px;margin-top:8px"></div>
    <div class="modal-footer"><button class="btn btn-ghost" onclick="closeModal()">Batal</button><button class="btn btn-primary" onclick="saveKpiItem()">Simpan</button></div>`;
}

function saveKpiItem() {
  const name=document.getElementById("kf-name").value.trim();
  const target=Number(document.getElementById("kf-target").value);
  const unit=document.getElementById("kf-unit").value.trim();
  const aggMode=document.getElementById("kf-agg").value;
  if(!name||!target){document.getElementById("kf-error").textContent="Isi nama dan target.";return;}
  const kpis=LS.get("dmo_kpis")||[];
  kpis.push({id:"k"+Date.now(),name,target,unit,aggMode,monthly:{},createdBy:state.currentUser.id,createdAt:dOffset(0)});
  LS.set("dmo_kpis",kpis);
  closeModal(); showToast("KPI ditambahkan!"); render();
}

function renderKpiEditModal(id) {
  const item=(LS.get("dmo_kpis")||[]).find(k=>k.id===id);
  if(!item) return "<p>KPI tidak ditemukan</p>";
  return `
    <div class="modal-header"><div class="modal-title">Edit KPI</div><button class="close-btn" onclick="closeModal()">✕</button></div>
    <div class="form-group"><label>Nama KPI *</label><input id="kf-name" value="${item.name}"/></div>
    <div class="form-row">
      <div class="form-group"><label>Target *</label><input type="number" id="kf-target" value="${item.target}"/></div>
      <div class="form-group"><label>Satuan (opsional)</label><input id="kf-unit" value="${item.unit||''}"/></div>
    </div>
    <div class="form-group">
      <label>Cara Hitung Capaian</label>
      <select id="kf-agg">
        <option value="sum" ${item.aggMode==="sum"?"selected":""}>Total dijumlah tiap bulan</option>
        <option value="avg" ${item.aggMode==="avg"?"selected":""}>Rata-rata bulanan</option>
      </select>
    </div>
    <div id="kf-error" style="color:var(--red);font-size:12px;margin-top:8px"></div>
    <div class="modal-footer"><button class="btn btn-ghost" onclick="closeModal()">Batal</button><button class="btn btn-primary" onclick="updateKpiItem('${id}')">Simpan</button></div>`;
}

function updateKpiItem(id) {
  const name=document.getElementById("kf-name").value.trim();
  const target=Number(document.getElementById("kf-target").value);
  const unit=document.getElementById("kf-unit").value.trim();
  const aggMode=document.getElementById("kf-agg").value;
  if(!name||!target){document.getElementById("kf-error").textContent="Isi nama dan target.";return;}
  const kpis=LS.get("dmo_kpis")||[];
  LS.set("dmo_kpis", kpis.map(k=>k.id===id?{...k,name,target,unit,aggMode}:k));
  closeModal(); showToast("KPI diperbarui!"); render();
}

function deleteKpiItem(id) {
  if(!confirm("Hapus KPI ini beserta seluruh data realisasinya?")) return;
  LS.set("dmo_kpis",(LS.get("dmo_kpis")||[]).filter(k=>k.id!==id));
  showToast("KPI dihapus."); render();
}
