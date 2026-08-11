// ============================================================================
// FITUR: Tasks (Tugas & Status)
// daftar tugas, detail, form tambah/edit, log harian, dan ubah status.
// Task tidak lagi memakai target/realisasi/bobot numerik — cukup status
// (Berjalan / Selesai / Overdue).
// ============================================================================

function renderAllTasks() {
  const tasks=LS.get("dmo_tasks")||[], users=LS.get("dmo_users")||[];
  const userMap=Object.fromEntries(users.map(u=>[u.id,u]));
  // Semua Tasks = hanya task STAFF (bukan intern). Task intern ada di Monitor Magang.
  const staffIds=new Set(users.filter(u=>u.role==="staff").map(u=>u.id));
  const staffTasks=tasks.filter(t=>staffIds.has(t.assignedTo));
  const teamMembers=users.filter(u=>u.role==="staff");
  const filtered=staffTasks.filter(t=>(state.taskFilterStaff==="all"||t.assignedTo===state.taskFilterStaff)&&(state.taskFilterStatus==="all"||t.status===state.taskFilterStatus)).sort((a,b)=>(a.type==="daily"?-Infinity:new Date(a.deadline))-(b.type==="daily"?-Infinity:new Date(b.deadline)));

  const staffOpts=teamMembers.map(s=>`<option value="${s.id}" ${state.taskFilterStaff===s.id?"selected":""}>${s.name} (${s.role})</option>`).join("");
  const rows=filtered.map(task=>{
    const assignee=userMap[task.assignedTo];
    return `<tr class="row-link" onclick="setSubPage({type:'task-detail',id:'${task.id}'})">
      <td><div style="font-weight:600">${task.title}</div><div style="font-size:11px;color:var(--text3);margin-top:2px;display:flex;align-items:center;gap:6px">${task.kpiParam} ${taskTypeBadgeHTML(task)}</div></td>
      <td><div style="display:flex;align-items:center;gap:7px">${avatarHTML(assignee?.name,"sm",assignee?.photo)}<span style="font-size:12px">${assignee?.name?.split(" ")[0]||"?"}</span></div></td>
      <td><span style="font-size:12px">${taskDeadlineLabel(task)}</span>${task.type!=="daily"&&daysLeft(task.deadline)<0?`<div style="font-size:10px;color:var(--red)">${Math.abs(daysLeft(task.deadline))}h lalu</div>`:""}</td>
      <td>${statusBadgeHTML(task.status)}</td>
    </tr>`;
  }).join("");

  return `
    <div class="page-header">
      <div><div class="page-title">Semua Tasks</div><div class="page-subtitle">${filtered.length} tasks ditampilkan</div></div>
      <button class="btn btn-primary" onclick="openModal('task-form')">+ Task Baru</button>
    </div>
    <div class="filters">
      <select class="filter-select" onchange="setState({taskFilterStaff:this.value})">
        <option value="all" ${state.taskFilterStaff==="all"?"selected":""}>Semua Anggota</option>
        ${staffOpts}
      </select>
      <select class="filter-select" onchange="setState({taskFilterStatus:this.value})">
        <option value="all" ${state.taskFilterStatus==="all"?"selected":""}>Semua Status</option>
        <option value="ongoing" ${state.taskFilterStatus==="ongoing"?"selected":""}>Ongoing</option>
        <option value="completed" ${state.taskFilterStatus==="completed"?"selected":""}>Selesai</option>
        <option value="overdue" ${state.taskFilterStatus==="overdue"?"selected":""}>Overdue</option>
      </select>
    </div>
    <div class="card" style="padding:0"><div class="table-wrap"><table>
      <thead><tr><th>Task / KPI Parameter</th><th>Anggota</th><th>Deadline</th><th>Status</th></tr></thead>
      <tbody>${filtered.length===0?`<tr><td colspan="4"><div class="empty-state"><div class="empty-icon">📋</div><p>Tidak ada task</p></div></td></tr>`:""}${rows}</tbody>
    </table></div></div>`;
}

// ─── INTERN MONITOR (Dashboard Magang Untuk Staff & Manager) ────────────
function renderMyTasks() {
  const u=state.currentUser;
  const tasks=(LS.get("dmo_tasks")||[]).filter(t=>t.assignedTo===u.id);
  const filtered=tasks.filter(t=>state.myTaskFilter==="all"||t.status===state.myTaskFilter).sort((a,b)=>(a.type==="daily"?-Infinity:new Date(a.deadline))-(b.type==="daily"?-Infinity:new Date(b.deadline)));
  const btns=["all","ongoing","completed","overdue"].map(s=>`<button class="btn ${state.myTaskFilter===s?"btn-primary":"btn-ghost"} btn-sm" onclick="setState({myTaskFilter:'${s}'})">${s==="all"?"Semua":s==="ongoing"?"Berjalan":s==="completed"?"Selesai":"Overdue"}</button>`).join("");
  const cards=filtered.map(task=>`
    <div class="card" style="cursor:pointer" onclick="setSubPage({type:'task-detail',id:'${task.id}'})">
      <div style="display:flex;justify-content:space-between;margin-bottom:10px">${statusBadgeHTML(task.status)}<div style="display:flex;gap:6px">${taskTypeBadgeHTML(task)}<span class="badge badge-cyan" style="font-size:10px">${task.kpiParam}</span></div></div>
      <div style="font-weight:700;font-size:14px;margin-bottom:4px">${task.title}</div>
      <div style="font-size:11px;color:var(--text3);margin-bottom:10px">${task.description||""}</div>
      <div style="display:flex;justify-content:flex-end;font-size:11px">
        <span style="color:${task.type!=="daily"&&daysLeft(task.deadline)<0?"var(--red)":"var(--text3)"}">${task.type==="daily"?"🔁 Setiap hari":"Due "+fmtDate(task.deadline)}</span>
      </div>
    </div>`).join("");
  return `
    <div class="page-header">
      <div><div class="page-title">${u.role==="manager"?"Tasks Saya":"Daftar Tugas"}</div><div class="page-subtitle">${filtered.length} tasks</div></div>
      <button class="btn btn-primary" onclick="openModal('task-form')">+ Tambah Pekerjaan</button>
    </div>
    <div class="filters">${btns}</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px">${cards||`<div class="empty-state"><div class="empty-icon">🎉</div><p>Tidak ada task di sini</p></div>`}</div>`;
}

// ─── TASK DETAIL ────────────────────────────────────────────────────────
function renderTaskDetail(taskId) {
  const tasks=LS.get("dmo_tasks")||[], logs=LS.get("dmo_logs")||[], users=LS.get("dmo_users")||[];
  const task=tasks.find(t=>t.id===taskId);
  if (!task) return `<button class="back-btn" onclick="setSubPage(null)">← Kembali</button><p>Task tidak ditemukan.</p>`;
  const taskLogs=logs.filter(l=>l.taskId===taskId).sort((a,b)=>new Date(b.date)-new Date(a.date));
  const assignee=users.find(u=>u.id===task.assignedTo);
  
  // Permission Logic
  const isManager = state.currentUser.role === "manager";
  const isAssignee = state.currentUser.id === task.assignedTo;
  const isInternTask = assignee && assignee.role === "intern";
  const isCreator = task.createdBy === state.currentUser.id;
  const canManage = isManager || (state.currentUser.role === "staff" && isInternTask) || isCreator;
  const canEdit = canManage || isAssignee;
  const canFullEdit = isManager || isCreator;

  const dl=task.type==="daily"?0:daysLeft(task.deadline);
  const logsHTML=taskLogs.length===0?`<div class="empty-state"><div class="empty-icon">📝</div><p>Belum ada log</p></div>`:
    taskLogs.map(log=>`<div class="log-entry">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px">
        <span class="log-date">${fmtDate(log.date)}</span>
      </div>
      <p class="log-note">${log.notes}</p>
    </div>`).join("");
  const dailyStripHTML = task.type!=="daily" ? "" : `<div class="card" style="margin-top:14px">
    <div class="section-title">7 Hari Terakhir</div>
    <div style="display:flex;gap:4px">${Array.from({length:7},(_,i)=>{
      const ds=weekAgo(6-i);
      const st=ds===dOffset(0)?task.status:(task.dailyHistory||{})[ds];
      const icon=st==="completed"?"✅":st==="overdue"?"🔴":st==="ongoing"?"🔵":"⬜";
      return `<div style="text-align:center;flex:1"><div style="font-size:16px">${icon}</div><div style="font-size:9px;color:var(--text3);margin-top:2px">${fmtDateShort(ds)}</div></div>`;
    }).join("")}</div>
  </div>`;

  return `
    <button class="back-btn" onclick="setSubPage(null)">← Kembali</button>
    <div class="responsive-two-col responsive-right-small">
      <div>
        <div class="card" style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px">
            <div>
              <div style="font-size:20px;font-weight:700;margin-bottom:6px">${task.title}</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">${statusBadgeHTML(task.status)}${taskTypeBadgeHTML(task)}<span class="badge badge-cyan">${task.kpiParam}</span></div>
            </div>
            <div style="display:flex;gap:6px">
              ${canFullEdit?`<button class="btn btn-ghost btn-sm" onclick="openModal('task-edit','${taskId}')">Edit</button>`:""}
              ${canEdit?`<button class="btn btn-primary btn-sm" onclick="openModal('change-status','${taskId}')">🔄 Ubah Status</button>`:""}
              ${canManage?`<button class="btn btn-danger btn-sm" onclick="deleteTask('${taskId}')">Hapus</button>`:""}
            </div>
          </div>
          <p style="font-size:13px;color:var(--text2);line-height:1.7">${task.description}</p>
        </div>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
            <div class="section-title" style="margin:0">Log Harian</div>
            ${canEdit?`<button class="btn btn-primary btn-sm" onclick="openModal('log-form','${taskId}')">+ Tambah Log</button>`:""}
          </div>
          ${logsHTML}
        </div>
      </div>
      <div>
        <div class="card">
          <div class="section-title">Detail Task</div>
          <div style="font-size:12px;color:var(--text2);line-height:2.2">
            ${(task.type==="daily"
              ? [["Ditugaskan ke",assignee?.name],["Role", assignee?.role==="intern"?"Tim Anak Magang":assignee?.role==="manager"?"Manager":"Staff"],["Tipe","🔁 Harian — reset otomatis tiap hari"],["Jumlah log",taskLogs.length],["Log terakhir",taskLogs[0]?fmtDate(taskLogs[0].date):"—"]]
              : [["Ditugaskan ke",assignee?.name],["Role", assignee?.role==="intern"?"Tim Anak Magang":assignee?.role==="manager"?"Manager":"Staff"], ["Deadline",fmtDate(task.deadline)],["Sisa waktu",dl<0?`${Math.abs(dl)}h overdue`:`${dl}h`],["Jumlah log",taskLogs.length],["Log terakhir",taskLogs[0]?fmtDate(taskLogs[0].date):"—"]]
            ).map(([k,v])=>`<div style="display:flex;justify-content:space-between"><span style="color:var(--text3)">${k}</span><span style="font-weight:500;max-width:160px;text-align:right">${v}</span></div>`).join("")}
          </div>
          <div class="divider"></div>
          <div style="text-align:center">${statusBadgeHTML(task.status)}</div>
        </div>
        ${dailyStripHTML}
      </div>
    </div>`;
}

// ─── STAFF MONITOR ──────────────────────────────────────────────────────
function renderTaskFormModal() {
  const users=LS.get("dmo_users")||[];
  
  // Logic: jika dari halaman Monitor Magang → hanya intern; jika dari Tasks Saya → diri sendiri; jika dari Semua Tasks → hanya staff
  let assignable = [];
  const isFromInternPage = state.page === "intern-monitor";
  const isFromMyTasksPage = state.page === "my-tasks";
  if(state.currentUser.role === "manager") {
      assignable = isFromInternPage
        ? users.filter(u => u.role === "intern")
        : isFromMyTasksPage
          ? [state.currentUser] // Manager bikin task buat dirinya sendiri
          : users.filter(u => u.role === "staff");
  } else if (state.currentUser.role === "staff") {
      assignable = isFromInternPage
        ? users.filter(u => u.role === "intern")
        : [state.currentUser]; // staff hanya bisa assign ke dirinya sendiri di Semua Tasks
  } else {
      assignable = [state.currentUser];
  }

  const staffOpts=assignable.map(s=>`<option value="${s.id}">${s.name} (${s.role==="intern"?"Tim Magang":s.role==="manager"?"Manager":"Staff"})</option>`).join("");
  const defDeadline=dOffset(14);
  return `
    <div class="modal-header">
      <div><div class="modal-title">Buat Task Baru</div><div class="modal-subtitle">Dilacak lewat status, bukan angka</div></div>
      <button class="close-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Judul Task *</label><input id="tf-title" placeholder="e.g. Desain Aset Visual"/></div>
      <div class="form-group"><label>KPI Parameter</label><input id="tf-kpi" placeholder="e.g. Desain"/></div>
    </div>
    <div class="form-group"><label>Deskripsi</label><textarea id="tf-desc" placeholder="Deskripsi task..."></textarea></div>
    <div class="form-row">
      <div class="form-group"><label>Ditugaskan ke *</label><select id="tf-assign">${staffOpts}</select></div>
      <div class="form-group"><label>Tipe Task</label><select id="tf-type" onchange="document.getElementById('tf-deadline-group').style.display=this.value==='daily'?'none':'block'; document.getElementById('tf-daily-hint').style.display=this.value==='daily'?'block':'none';"><option value="once">📌 Sekali (ada deadline)</option><option value="daily">🔁 Harian (reset tiap hari)</option></select></div>
    </div>
    <div class="form-row">
      <div class="form-group" id="tf-deadline-group"><label>Deadline *</label><input type="date" id="tf-deadline" value="${defDeadline}"/></div>
      <div class="form-group" id="tf-daily-hint" style="display:none;font-size:11px;color:var(--text3);align-self:center">🔁 Task ini akan aktif terus & status-nya otomatis reset ke "Berjalan" tiap pergantian hari.</div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Status</label><select id="tf-status"><option value="ongoing">🔵 Berjalan</option><option value="completed">✅ Selesai</option><option value="overdue">🔴 Overdue</option></select></div>
    </div>
    <div id="tf-error" style="color:var(--red);font-size:12px;margin-top:8px"></div>
    <div class="modal-footer"><button class="btn btn-ghost" onclick="closeModal()">Batal</button><button class="btn btn-primary" onclick="saveTask()">Buat Task</button></div>`;
}

function saveTask() {
  const title=document.getElementById("tf-title").value.trim();
  const kpiParam=document.getElementById("tf-kpi").value.trim();
  const desc=document.getElementById("tf-desc").value.trim();
  const assignedTo=document.getElementById("tf-assign").value;
  const type=document.getElementById("tf-type").value;
  const deadline=document.getElementById("tf-deadline").value;
  const status=document.getElementById("tf-status").value;
  if(!title||!assignedTo||(type==="once"&&!deadline)){document.getElementById("tf-error").textContent="Isi semua field wajib.";return;}
  const tasks=LS.get("dmo_tasks")||[];
  const base={id:"t"+Date.now(),title,description:desc,kpiParam,assignedTo,createdBy:state.currentUser.id,status,type,createdAt:dOffset(0)};
  if(type==="daily"){ base.lastResetDate=dOffset(0); base.dailyHistory={}; }
  else { base.deadline=deadline; }
  tasks.push(base);
  LS.set("dmo_tasks",tasks);
  closeModal(); showToast("Task berhasil dibuat!"); render();
}

function renderTaskEditModal(taskId) {
  const tasks=LS.get("dmo_tasks")||[], users=LS.get("dmo_users")||[];
  const task=tasks.find(t=>t.id===taskId);
  if(!task) return "<p>Task tidak ditemukan</p>";
  
  let assignable = [];
  const assigneeUser = users.find(u=>u.id===task.assignedTo);
  const isInternTask = assigneeUser && assigneeUser.role === "intern";
  const isManagerSelfTask = assigneeUser && assigneeUser.role === "manager";
  if(state.currentUser.role==="manager") assignable = isInternTask ? users.filter(u=>u.role==="intern") : isManagerSelfTask ? [state.currentUser] : users.filter(u=>u.role==="staff");
  else if(state.currentUser.role==="staff") assignable = isInternTask ? users.filter(u=>u.role==="intern") : [state.currentUser];
  else assignable = [state.currentUser];

  const staffOpts=assignable.map(s=>`<option value="${s.id}" ${task.assignedTo===s.id?"selected":""}>${s.name} (${s.role==="intern"?"Tim Magang":s.role==="manager"?"Manager":"Staff"})</option>`).join("");
  
  // Manager, atau siapapun yang membuat task ini sendiri (pekerjaan tambahan), boleh edit penuh.
  // Staff/intern yang ditugaskan task oleh orang lain cukup pakai tombol "Ubah Status".
  const canFullEditModal = state.currentUser.role==="manager" || task.createdBy===state.currentUser.id;

  const mgFields=canFullEditModal ? `
    <div class="form-row"><div class="form-group"><label>Judul</label><input id="te-title" value="${task.title}"/></div><div class="form-group"><label>KPI Param</label><input id="te-kpi" value="${task.kpiParam}"/></div></div>
    <div class="form-group"><label>Deskripsi</label><textarea id="te-desc">${task.description}</textarea></div>
    <div class="form-row"><div class="form-group"><label>Ditugaskan ke</label><select id="te-assign">${staffOpts}</select></div>${task.type==="daily"?`<div class="form-group"><label>Tipe</label><input value="🔁 Harian (reset tiap hari)" disabled/></div>`:`<div class="form-group"><label>Deadline</label><input type="date" id="te-deadline" value="${task.deadline||""}"/></div>`}</div>`:
    `<input type="hidden" id="te-title" value="${task.title}"/><input type="hidden" id="te-kpi" value="${task.kpiParam}"/><input type="hidden" id="te-desc" value="${task.description}"/><input type="hidden" id="te-assign" value="${task.assignedTo}"/>${task.type!=="daily"?`<input type="hidden" id="te-deadline" value="${task.deadline||""}"/>`:""}`;
  return `
    <div class="modal-header"><div class="modal-title">Edit Task</div><button class="close-btn" onclick="closeModal()">✕</button></div>
    ${mgFields}
    <div class="form-row">
      <div class="form-group"><label>Status</label><select id="te-status"><option value="ongoing" ${task.status==="ongoing"?"selected":""}>Berjalan</option><option value="completed" ${task.status==="completed"?"selected":""}>Selesai</option><option value="overdue" ${task.status==="overdue"?"selected":""}>Overdue</option></select></div>
    </div>
    <div class="modal-footer"><button class="btn btn-ghost" onclick="closeModal()">Batal</button><button class="btn btn-primary" onclick="updateTask('${taskId}')">Simpan</button></div>`;
}

function updateTask(taskId) {
  const tasks=LS.get("dmo_tasks")||[];
  const existing=tasks.find(t=>t.id===taskId);
  const allowed = existing && (state.currentUser.role === "manager" || existing.createdBy === state.currentUser.id);
  if (!allowed) { showToast("Hanya Manager atau pembuat task yang bisa edit penuh."); return; }
  const status=document.getElementById("te-status").value;
  const deadlineEl=document.getElementById("te-deadline");
  const updated=tasks.map(t=>{
    if(t.id!==taskId) return t;
    const next={...t,
      title:document.getElementById("te-title").value,
      kpiParam:document.getElementById("te-kpi").value,
      description:document.getElementById("te-desc").value||t.description,
      assignedTo:document.getElementById("te-assign").value,
      status
    };
    if (deadlineEl) next.deadline=deadlineEl.value;
    return next;
  });
  LS.set("dmo_tasks",updated); closeModal(); showToast("Task diperbarui!"); render();
}

function deleteTask(taskId) {
  if(!confirm("Hapus task ini?")) return;
  LS.set("dmo_tasks",(LS.get("dmo_tasks")||[]).filter(t=>t.id!==taskId));
  setSubPage(null); showToast("Task dihapus.");
}

function renderLogFormModal(taskId) {
  const task=(LS.get("dmo_tasks")||[]).find(t=>t.id===taskId);
  return `
    <div class="modal-header">
      <div><div class="modal-title">Tambah Log Harian</div><div class="modal-subtitle">${task?.title}</div></div>
      <button class="close-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="form-group"><label>Tanggal</label><input type="date" id="lf-date" value="${dOffset(0)}"/></div>
    <div class="form-group"><label>Catatan Harian *</label><textarea id="lf-notes" placeholder="Apa yang dikerjakan hari ini? Ada hambatan?"></textarea></div>
    <div id="lf-error" style="color:var(--red);font-size:12px;margin-top:4px"></div>
    <div class="modal-footer"><button class="btn btn-ghost" onclick="closeModal()">Batal</button><button class="btn btn-primary" onclick="saveLog('${taskId}')">Simpan Log</button></div>`;
}

function saveLog(taskId) {
  const notes=document.getElementById("lf-notes").value.trim();
  if(!notes){document.getElementById("lf-error").textContent="Tambahkan catatan.";return;}
  const date=document.getElementById("lf-date").value;
  const logs=LS.get("dmo_logs")||[];
  logs.push({id:"l"+Date.now(),taskId,userId:state.currentUser.id,date,notes});
  LS.set("dmo_logs",logs);
  closeModal(); showToast("Log ditambahkan!"); render();
}

function renderChangeStatusModal(taskId) {
  const task=(LS.get("dmo_tasks")||[]).find(t=>t.id===taskId);
  if (!task) return "<p>Task tidak ditemukan</p>";
  return `
    <div class="modal-header">
      <div><div class="modal-title">🔄 Ubah Status</div><div class="modal-subtitle">${task.title}</div></div>
      <button class="close-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="form-group">
      <label>Status Task *</label>
      <select id="cs-status">
        <option value="ongoing" ${task.status==="ongoing"?"selected":""}>🔵 Berjalan</option>
        <option value="completed" ${task.status==="completed"?"selected":""}>✅ Selesai</option>
        <option value="overdue" ${task.status==="overdue"?"selected":""}>🔴 Overdue</option>
      </select>
      ${task.type==="daily"?`<div style="font-size:11px;color:var(--text3);margin-top:6px">🔁 Ini status untuk hari ini saja — besok otomatis reset ke "Berjalan".</div>`:""}
    </div>
    <div class="modal-footer"><button class="btn btn-ghost" onclick="closeModal()">Batal</button><button class="btn btn-primary" onclick="saveTaskStatus('${taskId}')">Simpan Status</button></div>`;
}

function saveTaskStatus(taskId) {
  const status=document.getElementById("cs-status").value;
  const tasks=LS.get("dmo_tasks")||[];
  LS.set("dmo_tasks", tasks.map(t=>t.id===taskId?{...t,status}:t));
  closeModal(); showToast("Status task diperbarui!"); render();
}
