/**
 * ============================================================================
 * PATCH: 11-sosmed.js Firebase Integration & Data Sync
 * ============================================================================
 * 
 * File ini berisi perbaikan untuk menghubungkan modul Sosmed ke Firebase.
 * INSTRUKSI PENERAPAN:
 * 
 * 1. Buka file assets/js/11-sosmed.js
 * 2. Cari baris yang mendefinisikan MAN_SM = 'dmo_manual_sosmed', MAN_ADS = 'dmo_manual_ads'
 *    (sekitar baris 5181 atau cari dengan Ctrl+F)
 * 3. Ganti seluruh bagian "initManualInput()" dengan code patch di bawah
 * 4. Ganti seluruh bagian "renderSmManual()" dengan code patch di bawah
 * 5. PENTING: Setelah perubahan, TIDAK perlu edit manual di HTML form lagi,
 *    data akan otomatis tersimpan ke Firebase via LS.set()
 * 
 * ============================================================================
 */

// PATCH BAGIAN 1: Ganti initManualInput() yang ada (cari sekitar baris 5184-5220)
function initManualInput() {
  // Form inputs sosmed
  ['smManualMonth','smManualYear','smManualArea','inSmPlatform','inSmFollowers','inSmPost','inSmImp','inSmEng'].forEach(id=>{
    const el=document.getElementById(id);
    if(el) el.addEventListener(id.includes('Search')?'input':'change', renderSmManual);
  });
  
  // Tombol simpan sosmed
  document.getElementById('smManualAdd')?.addEventListener('click',()=>{
    const month=document.getElementById('smManualMonth')?.value||'';
    const year=document.getElementById('smManualYear')?.value||'';
    const area=document.getElementById('smManualArea')?.value||'';
    const platform=document.getElementById('inSmPlatform')?.value||'';
    const foll=num(document.getElementById('inSmFollowers')?.value||0);
    const post=num(document.getElementById('inSmPost')?.value||0);
    const imp=num(document.getElementById('inSmImp')?.value||0);
    const eng=num(document.getElementById('inSmEng')?.value||0);
    
    if(!month||!year||!area||!platform){toast('Isi semua field','error');return;}
    
    const rec={
      id:Date.now(),
      month,year,area,platform,
      foll,post,imp,eng,
      ts:new Date().toISOString()
    };
    
    const arr=readLS(MAN_SM); 
    arr.push(rec); 
    writeLS(MAN_SM, arr);
    
    // PENTING: Trigger Firebase sync via helper
    if (typeof fbSyncSosmed === 'function') fbSyncSosmed(arr);
    
    renderSmManual(); 
    renderAllForCurrentYears(); 
    toast('Data sosmed tersimpan', 'success');
    
    // Clear form
    document.getElementById('smManualMonth').value='';
    document.getElementById('smManualYear').value='';
    document.getElementById('smManualArea').value='';
    document.getElementById('inSmPlatform').value='';
    document.getElementById('inSmFollowers').value='';
    document.getElementById('inSmPost').value='';
    document.getElementById('inSmImp').value='';
    document.getElementById('inSmEng').value='';
  });
  
  document.getElementById('smManualDeleteAll')?.addEventListener('click',()=>{
    if(confirm('Hapus semua input sosmed manual?')){
      writeLS(MAN_SM, []);
      // PENTING: Trigger Firebase sync
      if (typeof fbSyncSosmed === 'function') fbSyncSosmed([]);
      renderSmManual(); 
      renderAllForCurrentYears(); 
      toast('Data sosmed manual dihapus', 'info');
    }
  });
  
  // Form inputs ads
  ['adsManualMonth','adsManualYear','adsManualArea','inAdsImp','inAdsTraffic','inAdsLeads','inAdsValid','inAdsVerified','inAdsAgree','inAdsPS','inAdsSpend'].forEach(id=>{
    const el=document.getElementById(id);
    if(el) el.addEventListener(id.includes('Search')?'input':'change', renderAdsManual);
  });
  
  document.getElementById('adsManualAdd')?.addEventListener('click',()=>{
    const month=document.getElementById('adsManualMonth')?.value||'';
    const year=document.getElementById('adsManualYear')?.value||'';
    const area=document.getElementById('adsManualArea')?.value||'';
    const imp=num(document.getElementById('inAdsImp')?.value||0);
    const traffic=num(document.getElementById('inAdsTraffic')?.value||0);
    const leads=num(document.getElementById('inAdsLeads')?.value||0);
    const valid=num(document.getElementById('inAdsValid')?.value||0);
    const verified=num(document.getElementById('inAdsVerified')?.value||0);
    const agree=num(document.getElementById('inAdsAgree')?.value||0);
    const ps=num(document.getElementById('inAdsPS')?.value||0);
    const spend=num(document.getElementById('inAdsSpend')?.value||0);
    
    if(!month||!year||!area){toast('Isi Bulan, Tahun, Area','error');return;}
    
    const rec={
      id:Date.now(),
      month,year,area,
      imp,traffic,leads,valid,verified,agree,ps,spend,
      ts:new Date().toISOString()
    };
    
    const arr=readLS(MAN_ADS);
    arr.push(rec);
    writeLS(MAN_ADS, arr);
    
    // PENTING: Trigger Firebase sync
    if (typeof fbSyncAds === 'function') fbSyncAds(arr);
    
    renderAdsManual(); 
    renderAllForCurrentYears(); 
    toast('Data ads tersimpan', 'success');
    
    // Clear form
    document.getElementById('adsManualMonth').value='';
    document.getElementById('adsManualYear').value='';
    document.getElementById('adsManualArea').value='';
    document.getElementById('inAdsImp').value='';
    document.getElementById('inAdsTraffic').value='';
    document.getElementById('inAdsLeads').value='';
    document.getElementById('inAdsValid').value='';
    document.getElementById('inAdsVerified').value='';
    document.getElementById('inAdsAgree').value='';
    document.getElementById('inAdsPS').value='';
    document.getElementById('inAdsSpend').value='';
  });
  
  document.getElementById('adsManualDeleteAll')?.addEventListener('click',()=>{
    if(confirm('Hapus semua input ads manual?')){
      writeLS(MAN_ADS, []);
      // PENTING: Trigger Firebase sync
      if (typeof fbSyncAds === 'function') fbSyncAds([]);
      renderAdsManual(); 
      renderAllForCurrentYears(); 
      toast('Data ads manual dihapus', 'info');
    }
  });
  
  // Dengarkan update dari Firestore (real-time sync)
  document.addEventListener('firestore-update', (ev) => {
    if (ev.detail === 'sosmed' || ev.detail === 'ads') {
      // Data dari Firestore telah diupdate, re-render
      try { renderAllForCurrentYears(); } catch(e) {}
    }
  });
}

// PATCH BAGIAN 2: Ganti renderSmManual() yang ada (cari sekitar baris 5242-5280)
function renderSmManual() {
  const cont = document.getElementById('smManualCont');
  if (!cont) return;
  
  // Baca dari localStorage (yang sudah ter-sync ke Firebase via LS.set override)
  var arr = readLS(MAN_SM).slice().sort(function(a,b){return (b.id||0)-(a.id||0);});
  
  cont.innerHTML = arr.length ? arr.map(function(r) {
    return '<tr><td>'+(r.month||'')+' '+(r.year||'')+'</td><td>'+(r.area||'-')+
           '</td><td>'+(r.platform||'-')+'</td><td>'+fmt(r.foll)+'</td><td>'+fmt(r.post)+
           '</td><td>'+fmt(r.imp)+'</td><td>'+fmt(r.eng)+'</td><td><button class="btn-delete" data-del-sm="'+r.id+
           '"><i class="fa-solid fa-trash"></i></button></td></tr>';
  }).join('') : '<tr><td colspan="8" style="text-align:center;color:var(--text-secondary)">Belum ada data sosmed manual</td></tr>';
  
  cont.querySelectorAll('[data-del-sm]').forEach(function(b) {
    b.addEventListener('click', function() {
      const id = b.getAttribute('data-del-sm');
      const filtered = readLS(MAN_SM).filter(function(x){ return x.id != id; });
      writeLS(MAN_SM, filtered);
      
      // PENTING: Trigger Firebase sync setelah delete
      if (typeof fbSyncSosmed === 'function') fbSyncSosmed(filtered);
      
      renderSmManual(); 
      renderAllForCurrentYears();
      toast('Data sosmed dihapus', 'info');
    });
  });
}

// PATCH BAGIAN 3: Ganti renderAdsManual() yang ada (cari sekitar baris 5282-5300)
function renderAdsManual() {
  const cont = document.getElementById('adsManualCont');
  if (!cont) return;
  
  // Baca dari localStorage (yang sudah ter-sync ke Firebase via LS.set override)
  var arr = readLS(MAN_ADS).slice().sort(function(a,b){return (b.id||0)-(a.id||0);});
  
  cont.innerHTML = arr.length ? arr.map(function(r) {
    return '<tr><td>'+(r.month||'')+' '+(r.year||'')+'</td><td>'+(r.area||'-')+
           '</td><td>'+fmt(r.imp)+'</td><td>'+fmt(r.traffic)+'</td><td>'+fmt(r.leads)+
           '</td><td>'+fmt(r.valid)+'</td><td>'+fmt(r.verified)+'</td><td>'+fmt(r.agree)+
           '</td><td>'+fmt(r.ps)+'</td><td>'+fmt(r.spend)+'</td><td><button class="btn-delete" data-del-ads="'+r.id+
           '"><i class="fa-solid fa-trash"></i></button></td></tr>';
  }).join('') : '<tr><td colspan="11" style="text-align:center;color:var(--text-secondary)">Belum ada data ads manual</td></tr>';
  
  cont.querySelectorAll('[data-del-ads]').forEach(function(b) {
    b.addEventListener('click', function() {
      const id = b.getAttribute('data-del-ads');
      const filtered = readLS(MAN_ADS).filter(function(x){ return x.id != id; });
      writeLS(MAN_ADS, filtered);
      
      // PENTING: Trigger Firebase sync setelah delete
      if (typeof fbSyncAds === 'function') fbSyncAds(filtered);
      
      renderAdsManual(); 
      renderAllForCurrentYears();
      toast('Data ads dihapus', 'info');
    });
  });
}

// ============================================================================
// INSTRUKSI TAMBAHAN:
// ============================================================================
//
// 1. PASTIKAN file 90-firebase.js sudah diupdate dengan KEYMAP baru:
//    - dmo_manual_sosmed: "sosmed"
//    - dmo_manual_ads: "ads"
//    - dmo_sosmed_kpi: "sosmed_kpi"
//
// 2. PASTIKAN file 90-firebase.js sudah memiliki fungsi:
//    - fbSyncSosmed(items)
//    - fbSyncAds(items)
//    - fbGetSosmed() → return array
//    - fbGetAds() → return array
//
// 3. Data akan otomatis sinkron ke Firestore karena:
//    - LS.set(key, value) sudah dioverride di 90-firebase.js
//    - Setiap LS.set() untuk key di KEYMAP akan langsung write ke Firestore
//    - onSnapshot listener di attachListeners() akan sync data realtime
//
// 4. Jika ingin load data dari Firestore saat pertama kali, 
//    call fbGetSosmed() / fbGetAds() di init function
//
// ============================================================================
