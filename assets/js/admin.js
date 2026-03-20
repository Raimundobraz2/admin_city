
// ── KEYS ──
const K={bookings:"lch_bookings",rooms:"lch_rooms",guests:"lch_guests",gallery:"lch_gallery",reviews:"lch_reviews",activities:"lch_activities",notifications:"lch_notifications",settings:"lch_settings"};
function ld(k){try{return JSON.parse(localStorage.getItem(k))||[];}catch{return[];}}
function ldO(k,d={}){try{return JSON.parse(localStorage.getItem(k))||d;}catch{return d;}}
function sv(k,v){localStorage.setItem(k,JSON.stringify(v));}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
function fmtD(d){if(!d)return"—";return new Date(d+"T12:00:00").toLocaleDateString("pt-PT");}
function tod(){return new Date().toISOString().split("T")[0];}
function diffD(a,b){return Math.max(0,Math.round((new Date(b)-new Date(a))/(864e5)));}
function ago(ts){const s=Math.floor((Date.now()-ts)/1000);if(s<60)return"agora";if(s<3600)return Math.floor(s/60)+"m";if(s<86400)return Math.floor(s/3600)+"h";return Math.floor(s/86400)+"d";}

// ── SEED ──
function seed(){
  if(!ld(K.rooms).length){sv(K.rooms,[
    {id:"r1",name:"Dormitorio A 4 Lug.",type:"dorm",capacity:4,price:3500,floor:"1º Andar",status:"available",desc:"Dormitorio misto 4 camas."},
    {id:"r2",name:"Dormitorio B 6 Lug.",type:"dorm",capacity:6,price:2800,floor:"1º Andar",status:"occupied",desc:"Dormitorio misto 6 camas."},
    {id:"r3",name:"Dormitorio Feminino",type:"dorm",capacity:8,price:2500,floor:"2º Andar",status:"available",desc:"So mulheres."},
    {id:"r4",name:"Quarto Single 01",type:"private",capacity:1,price:8500,floor:"2º Andar",status:"available",desc:"Quarto privado."},
    {id:"r5",name:"Quarto Double 01",type:"private",capacity:2,price:12000,floor:"2º Andar",status:"occupied",desc:"Casal."},
    {id:"r6",name:"Suite Vista Mar",type:"suite",capacity:2,price:18000,floor:"3º Andar",status:"available",desc:"Suite varanda."},
  ]);}
  if(!ld(K.guests).length){sv(K.guests,[
    {id:"g1",name:"Tiago Ferreira",email:"tiago@email.com",phone:"+351 912 000 001",country:"Portugal",doc:"P123456",birth:"1995-03-12",notes:""},
    {id:"g2",name:"Maria Santos",email:"maria@email.com",phone:"+55 11 90000-0002",country:"Brasil",doc:"B654321",birth:"1998-07-22",notes:""},
    {id:"g3",name:"James Okafor",email:"james@email.com",phone:"+234 901 000 003",country:"Nigeria",doc:"N111222",birth:"1992-11-05",notes:""},
  ]);}
  if(!ld(K.bookings).length){
    const t=tod();
    const d=(n)=>{const dt=new Date();dt.setDate(dt.getDate()+n);return dt.toISOString().split("T")[0];};
    sv(K.bookings,[
      {id:"b1",guestName:"Tiago Ferreira",guestEmail:"tiago@email.com",guestPhone:"+351 912 000 001",guestCountry:"Portugal",checkin:d(-2),checkout:d(2),room:"r2",guests:1,status:"checkedin",value:11200,notes:"Chegada tarde.",createdAt:Date.now()-86400000*3,source:"admin"},
      {id:"b2",guestName:"Maria Santos",guestEmail:"maria@email.com",guestPhone:"+55 11 90000",guestCountry:"Brasil",checkin:d(1),checkout:d(4),room:"r4",guests:1,status:"confirmed",value:25500,notes:"",createdAt:Date.now()-86400000,source:"admin"},
      {id:"b3",guestName:"James Okafor",guestEmail:"james@email.com",guestPhone:"+234 901",guestCountry:"Nigeria",checkin:t,checkout:d(3),room:"r1",guests:2,status:"pending",value:7000,notes:"",createdAt:Date.now()-3600000,source:"website"},
    ]);
  }
  if(!ld(K.reviews).length){sv(K.reviews,[
    {id:"rv1",name:"Tiago Ferreira",origin:"Lisboa, Portugal",stars:5,text:"Um lugar incrivel! Equipa super simpatica.",status:"published",createdAt:Date.now()-86400000*5},
    {id:"rv2",name:"Maria Santos",origin:"Sao Paulo, Brasil",stars:5,text:"Fiquei 5 noites e adorei cada momento.",status:"published",createdAt:Date.now()-86400000*2},
    {id:"rv3",name:"James Okafor",origin:"Lagos, Nigeria",stars:4,text:"Excelente custo-beneficio. WiFi rapido.",status:"pending",createdAt:Date.now()-3600000*5},
  ]);}
  if(!ld(K.activities).length){sv(K.activities,[
    {id:"a1",name:"Tour pela Cidade",category:"Tour Urbano",price:5000,duration:"4 horas",capacity:12,active:1,desc:"Pontos historicos."},
    {id:"a2",name:"Praia da Ilha",category:"Praia",price:3000,duration:"Full day",capacity:15,active:1,desc:"Dia de praia."},
    {id:"a3",name:"Gastronomia Angolana",category:"Gastronomia",price:4500,duration:"3 horas",capacity:8,active:1,desc:"Tour gastronomico."},
  ]);}
  if(!ld(K.gallery).length){sv(K.gallery,[
    {id:"im1",url:"https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=400&auto=format&fit=crop",caption:"Viajantes",createdAt:Date.now()},
    {id:"im2",url:"https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&auto=format&fit=crop",caption:"Dormitorio",createdAt:Date.now()},
    {id:"im3",url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&auto=format&fit=crop",caption:"Praia",createdAt:Date.now()},
  ]);}
  // Load settings into form
  const s=ldO(K.settings,{name:"Luanda City Hostel",phone:"+244 923 000 222",email:"info@luandacityhostel.com",hours:"08:00 - 22:00",address:"Rua da Jaco, Luanda, Angola"});
  ["sName","sPhone","sEmail","sHours","sAddress"].forEach(id=>{
    const fk={sName:"name",sPhone:"phone",sEmail:"email",sHours:"hours",sAddress:"address"}[id];
    const el=document.getElementById(id);if(el&&s[fk])el.value=s[fk];
  });
}

// ── SIDEBAR ──
let sidebarCollapsed=false;
function toggleSidebar(){
  sidebarCollapsed=!sidebarCollapsed;
  document.getElementById("sidebar").classList.toggle("collapsed",sidebarCollapsed);
}
function openMobileSidebar(){
  document.getElementById("sidebar").classList.add("mobile-open");
  document.getElementById("sidebarOverlay").classList.add("active");
}
function closeMobileSidebar(){
  document.getElementById("sidebar").classList.remove("mobile-open");
  document.getElementById("sidebarOverlay").classList.remove("active");
}

// ── PAGE NAVIGATION ──
let curPage="dashboard";
function showPage(name,el){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  const pg=document.getElementById("page-"+name);
  if(pg) pg.classList.add("active");
  document.querySelectorAll(".nav-item").forEach(i=>i.classList.remove("active"));
  if(el) el.classList.add("active");
  else document.querySelectorAll(".nav-item").forEach(i=>{if(i.getAttribute("onclick")&&i.getAttribute("onclick").includes("'"+name+"'"))i.classList.add("active");});
  document.getElementById("topbarTitle").textContent=name.charAt(0).toUpperCase()+name.slice(1);
  curPage=name;
  closeMobileSidebar();
  renderPage(name);
}
function renderPage(n){
  if(n==="dashboard")renderDashboard();
  else if(n==="reservas")renderBookingsTable();
  else if(n==="quartos"){renderRoomsTable();renderRoomsVisual();}
  else if(n==="hospedes")renderGuestsTable();
  else if(n==="galeria")renderGallery();
  else if(n==="avaliacoes")renderReviews();
  else if(n==="atividades")renderActivitiesTable();
  else if(n==="relatorios")renderReports();
}
function refreshCurrent(){renderPage(curPage);toast("Atualizado.","i");}

// ── MODALS ──
function openModal(id){
  if(id==="modalNewBooking"){
    document.getElementById("ebId").value="";
    document.getElementById("bmTitle").textContent="Nova Reserva";
    ["bGuestName","bGuestEmail","bGuestPhone","bGuestCountry","bCI","bCO","bNotes"].forEach(f=>{const e=document.getElementById(f);if(e)e.value="";});
    document.getElementById("bGuests").value=1;
    document.getElementById("bValue").value="";
    document.getElementById("bStatus").value="pending";
    populateRoomSel();
  }
  if(id==="modalNewRoom"){document.getElementById("erId").value="";document.getElementById("rmTitle").textContent="Novo Quarto";["rName","rFloor","rDesc"].forEach(f=>document.getElementById(f).value="");document.getElementById("rCap").value=4;document.getElementById("rPrice").value="";document.getElementById("rType").value="dorm";document.getElementById("rStatus").value="available";}
  if(id==="modalNewGuest"){document.getElementById("egId").value="";document.getElementById("gmTitle").textContent="Novo Hospede";["gName","gEmail","gPhone","gCountry","gDoc","gBirth","gNotes"].forEach(f=>document.getElementById(f).value="");}
  if(id==="modalNewReview"){document.getElementById("ervId").value="";document.getElementById("rvmTitle").textContent="Nova Avaliacao";["rvName","rvOrigin","rvText"].forEach(f=>document.getElementById(f).value="");document.getElementById("rvStars").value=5;document.getElementById("rvStatus").value="published";}
  if(id==="modalNewActivity"){document.getElementById("eaId").value="";document.getElementById("amTitle").textContent="Nova Atividade";["aName","aPrice","aDur","aDesc"].forEach(f=>document.getElementById(f).value="");document.getElementById("aCap").value=12;document.getElementById("aActive").value=1;}
  document.getElementById(id).classList.add("open");
}
function closeModal(id){document.getElementById(id).classList.remove("open");}

// ── TOAST ──
function toast(msg,type="s"){
  const div=document.createElement("div");div.className="toast-item "+type;
  const icons={s:"check-circle",e:"x-circle",i:"info-circle"};
  div.innerHTML=`<i class="bi bi-${icons[type]||"info-circle"}"></i><span>${msg}</span>`;
  document.getElementById("toastStack").appendChild(div);
  setTimeout(()=>div.remove(),3500);
}

// ── CONFIRM ──
function confirm2(msg,cb){
  document.getElementById("confirmMsg").textContent=msg;
  const btn=document.getElementById("confirmBtn");
  btn.onclick=()=>{cb();closeModal("modalConfirm");};
  openModal("modalConfirm");
}

// ── BADGE HELPERS ──
function bdg(st){
  const m={pending:"bp Pendente",confirmed:"bc Confirmada",checkedin:"bi2 Check-in",checkedout:"bo Check-out",cancelled:"bx Cancelada",available:"bc Disponivel",occupied:"bx Ocupado",maintenance:"bp Manutencao",published:"bc Publicada",pending2:"bp Pendente",hidden:"bx Oculta"};
  const v=(m[st]||"bp "+st).split(" ");
  return `<span class="badge ${v[0]}">${v.slice(1).join(" ")}</span>`;
}
function getRN(id){const r=ld(K.rooms).find(r=>r.id===id);return r?r.name:"—";}
function getRP(id){const r=ld(K.rooms).find(r=>r.id===id);return r?r.price:0;}
function starsH(n){let h="";for(let i=0;i<5;i++)h+=`<i class="bi bi-star${i<n?"-fill":""}"></i>`;return h;}
function populateRoomSel(){
  const sel=document.getElementById("bRoom");if(!sel)return;
  sel.innerHTML="<option value=''>Selecionar...</option>"+ld(K.rooms).map(r=>`<option value="${r.id}">${r.name} — ${(r.price||0).toLocaleString("pt-PT")} KZ</option>`).join("");
}

// ── NOTIFICATIONS ──
function addNotif(msg,type="booking"){
  const list=ld(K.notifications);
  list.unshift({id:uid(),msg,type,ts:Date.now(),read:false});
  if(list.length>60)list.splice(60);
  sv(K.notifications,list);

  // Show red dot on bell
  const dot=document.getElementById("notifDot");
  if(dot) dot.style.display="block";

  // Pulse animation on bell button
  const btn=document.getElementById("notifBtn");
  if(btn){
    btn.style.borderColor="var(--gold)";
    btn.style.color="var(--gold)";
    setTimeout(()=>{ btn.style.borderColor=""; btn.style.color=""; },1500);
  }

  // If panel is already open, refresh it immediately
  const panel=document.getElementById("notifPanel");
  if(panel && panel.classList.contains("open")) renderNotifPanel();

  updateBadges();
}
function renderNotifPanel(){
  const list=ld(K.notifications);
  const icons={booking:"bi-calendar-check ni-booking",checkin:"bi-house-door ni-checkin",cancel:"bi-x-circle ni-cancel"};
  document.getElementById("notifList").innerHTML=list.length?list.map(n=>{
    const ic=(icons[n.type]||"bi-bell ni-booking").split(" ");
    return `<div class="notif-item${n.read?"":" unread"}" onclick="readNotif('${n.id}')">
      <div class="ni-icon ${ic[1]}"><i class="bi ${ic[0]}"></i></div>
      <div><div class="ni-msg">${n.msg}</div><div class="ni-t">${ago(n.ts)}</div></div>
    </div>`;}).join(""):"<div class='empty-state'><i class='bi bi-bell-slash'></i><p>Sem notificacoes</p></div>";
}
function toggleNotifPanel(){
  const p=document.getElementById("notifPanel");
  p.classList.toggle("open");
  if(p.classList.contains("open"))renderNotifPanel();
}
function readNotif(id){
  const list=ld(K.notifications);const idx=list.findIndex(x=>x.id===id);
  if(idx>=0){list[idx].read=true;sv(K.notifications,list);}
  renderNotifPanel();
  const unread=ld(K.notifications).filter(n=>!n.read).length;
  document.getElementById("notifDot").style.display=unread?"block":"none";
}
function markAllRead(){
  sv(K.notifications,ld(K.notifications).map(n=>({...n,read:true})));
  renderNotifPanel();document.getElementById("notifDot").style.display="none";toast("Todas marcadas como lidas.","s");
}
function updateBadges(){
  const pend=ld(K.bookings).filter(b=>b.status==="pending").length;
  const pendRv=ld(K.reviews).filter(r=>r.status==="pending").length;
  const pb=document.getElementById("pendingBadge"),rb=document.getElementById("reviewBadge");
  if(pb){pb.textContent=pend;pb.style.display=pend?"inline":"none";}
  if(rb){rb.textContent=pendRv;rb.style.display=pendRv?"inline":"none";}
  const unread=ld(K.notifications).filter(n=>!n.read).length;
  document.getElementById("notifDot").style.display=unread?"block":"none";
}

// ── DASHBOARD ──
function renderDashboard(){
  const bs=ld(K.bookings),rs=ld(K.rooms);
  const pend=bs.filter(b=>b.status==="pending").length;
  const ci=bs.filter(b=>b.status==="checkedin").length;
  const rev=bs.filter(b=>b.status!=="cancelled").reduce((s,b)=>s+(b.value||0),0);
  const occ=rs.filter(r=>r.status==="occupied").length;
  document.getElementById("statGrid").innerHTML=`
    <div class="stat-card" style="--acc:var(--gold)"><div class="stat-label">Total Reservas</div><div class="stat-num">${bs.length}</div><div class="stat-sub">${pend} pendentes</div><div class="progress-bar"><div class="progress-fill" style="width:${Math.min(100,bs.length*4)}%"></div></div><i class="bi bi-calendar-check stat-icon"></i></div>
    <div class="stat-card" style="--acc:var(--orange)"><div class="stat-label">Check-ins Ativos</div><div class="stat-num">${ci}</div><div class="stat-sub">Hospedes presentes</div><div class="progress-bar"><div class="progress-fill" style="width:${Math.min(100,ci*12)}%;background:var(--orange)"></div></div><i class="bi bi-house-door stat-icon"></i></div>
    <div class="stat-card" style="--acc:var(--green)"><div class="stat-label">Receita Total</div><div class="stat-num" style="font-size:1.5rem">${(rev/1000).toFixed(0)}K</div><div class="stat-sub">KZ acumulado</div><div class="progress-bar"><div class="progress-fill" style="width:70%;background:var(--green)"></div></div><i class="bi bi-cash stat-icon"></i></div>
    <div class="stat-card" style="--acc:var(--blue)"><div class="stat-label">Quartos Ocupados</div><div class="stat-num">${occ}/${rs.length}</div><div class="stat-sub">${rs.length?Math.round(occ/rs.length*100):0}% ocupacao</div><div class="progress-bar"><div class="progress-fill" style="width:${rs.length?Math.round(occ/rs.length*100):0}%;background:var(--blue)"></div></div><i class="bi bi-door-open stat-icon"></i></div>`;
  // Recent bookings
  const rec=[...bs].sort((a,b)=>b.createdAt-a.createdAt).slice(0,5);
  document.getElementById("recentBookingsWrap").innerHTML=rec.length?`<table><thead><tr><th>Hospede</th><th>Quarto</th><th>Check-in</th><th>Valor</th><th>Status</th><th>Acoes</th></tr></thead><tbody>${rec.map(b=>`<tr><td><strong>${b.guestName}</strong></td><td>${getRN(b.room)}</td><td style="font-family:'DM Mono',monospace;font-size:.72rem">${fmtD(b.checkin)}</td><td style="color:var(--gold)">${b.value?b.value.toLocaleString("pt-PT")+" KZ":"—"}</td><td>${bdg(b.status)}</td><td><div class="action-btns"><button class="act-btn" onclick="viewBooking('${b.id}')"><i class="bi bi-eye"></i></button><button class="act-btn" onclick="editBooking('${b.id}')"><i class="bi bi-pencil"></i></button></div></td></tr>`).join("")}</tbody></table>`:"<div class='empty-state'><i class='bi bi-calendar-x'></i><p>Sem reservas</p></div>";
  // Timeline
  const all=[...bs].sort((a,b)=>b.createdAt-a.createdAt).slice(0,5);
  document.getElementById("activityTimeline").innerHTML=all.map(b=>`<div class="tl-item"><div><div class="tl-text"><strong>${b.guestName}</strong> — ${getRN(b.room)}<br>${bdg(b.status)}${b.source==="website"?" <span style='font-size:.6rem;color:var(--blue);font-family:DM Mono,monospace;'>[site]</span>":""}</div><div class="tl-time">${ago(b.createdAt)}</div></div></div>`).join("")||"<div class='empty-state'><p>Sem atividade</p></div>";
  renderMiniCal();renderCharts();
}

// ── CHARTS ──
const CI={};
function dC(id){if(CI[id]){CI[id].destroy();delete CI[id];}}
function renderCharts(){
  const bs=ld(K.bookings),rs=ld(K.rooms);
  const labels=["Seg","Ter","Qua","Qui","Sex","Sab","Dom"];
  const data=labels.map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const ds=d.toISOString().split("T")[0];return bs.filter(b=>b.createdAt&&new Date(b.createdAt).toISOString().split("T")[0]===ds).length;});
  dC("chartBookings");const c1=document.getElementById("chartBookings");
  if(c1)CI["chartBookings"]=new Chart(c1,{type:"bar",data:{labels,datasets:[{data,backgroundColor:"rgba(201,168,76,.25)",borderColor:"rgba(201,168,76,.8)",borderWidth:1,borderRadius:3}]},options:{plugins:{legend:{display:false}},scales:{x:{grid:{color:"rgba(255,255,255,.04)"},ticks:{color:"#6b6880",font:{size:10}}},y:{grid:{color:"rgba(255,255,255,.04)"},ticks:{color:"#6b6880",font:{size:10},stepSize:1}}}}});
  const tc={dorm:0,private:0,suite:0};bs.forEach(b=>{const r=rs.find(r=>r.id===b.room);if(r)tc[r.type]=(tc[r.type]||0)+1;});
  dC("chartTypes");const c2=document.getElementById("chartTypes");
  if(c2)CI["chartTypes"]=new Chart(c2,{type:"doughnut",data:{labels:["Dormitorio","Privado","Suite"],datasets:[{data:[tc.dorm,tc.private,tc.suite],backgroundColor:["rgba(201,168,76,.75)","rgba(59,130,246,.75)","rgba(34,197,94,.75)"],borderWidth:0}]},options:{plugins:{legend:{labels:{color:"#6b6880",font:{size:10},boxWidth:8}}},cutout:"60%"}});
}
function renderReportCharts(){
  const bs=ld(K.bookings);
  const mn=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
  const rev=new Array(12).fill(0);bs.forEach(b=>{if(b.status!=="cancelled"&&b.checkin){const m=new Date(b.checkin).getMonth();rev[m]+=(b.value||0);}});
  dC("chartRevenue");const c3=document.getElementById("chartRevenue");
  if(c3)CI["chartRevenue"]=new Chart(c3,{type:"line",data:{labels:mn,datasets:[{data:rev,borderColor:"rgba(201,168,76,.9)",backgroundColor:"rgba(201,168,76,.06)",fill:true,tension:.4,pointBackgroundColor:"rgba(201,168,76,1)",pointRadius:3}]},options:{plugins:{legend:{display:false}},scales:{x:{grid:{color:"rgba(255,255,255,.04)"},ticks:{color:"#6b6880",font:{size:9}}},y:{grid:{color:"rgba(255,255,255,.04)"},ticks:{color:"#6b6880",font:{size:9}}}}}});
  const orig={};bs.forEach(b=>{if(b.guestCountry)orig[b.guestCountry]=(orig[b.guestCountry]||0)+1;});
  const top=Object.entries(orig).sort((a,b)=>b[1]-a[1]).slice(0,5);
  dC("chartOrigins");const c4=document.getElementById("chartOrigins");
  if(c4&&top.length)CI["chartOrigins"]=new Chart(c4,{type:"pie",data:{labels:top.map(e=>e[0]),datasets:[{data:top.map(e=>e[1]),backgroundColor:["rgba(201,168,76,.8)","rgba(59,130,246,.8)","rgba(34,197,94,.8)","rgba(249,115,22,.8)","rgba(168,85,247,.8)"],borderWidth:0}]},options:{plugins:{legend:{labels:{color:"#6b6880",font:{size:9},boxWidth:8}}}}});
}

// ── CALENDAR ──
let calY=new Date().getFullYear(),calM=new Date().getMonth();
function renderMiniCal(){
  const el=document.getElementById("miniCalWrap");if(!el)return;
  const bs=ld(K.bookings),bk=new Set();
  bs.forEach(b=>{if(b.checkin&&b.checkout&&b.status!=="cancelled"){let d=new Date(b.checkin);const e=new Date(b.checkout);while(d<=e){if(d.getFullYear()===calY&&d.getMonth()===calM)bk.add(d.getDate());d.setDate(d.getDate()+1);}}});
  const first=new Date(calY,calM,1).getDay(),days=new Date(calY,calM+1,0).getDate();
  const mn=["Janeiro","Fevereiro","Marco","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
  const dn=["D","S","T","Q","Q","S","S"];
  const td=new Date(),ty=td.getFullYear(),tm=td.getMonth(),tt=td.getDate();
  let cells=dn.map(d=>`<div class="cal-day-head">${d}</div>`).join("");
  for(let i=0;i<first;i++)cells+=`<div class="cal-day empty"></div>`;
  for(let i=1;i<=days;i++){const it=i===tt&&calM===tm&&calY===ty;cells+=`<div class="cal-day${it?" today":""}${bk.has(i)?" has-booking":""}">${i}</div>`;}
  el.innerHTML=`<div class="mini-cal"><div class="cal-header"><button class="cal-nav" onclick="calNav(-1)"><i class="bi bi-chevron-left"></i></button><h4>${mn[calM]} ${calY}</h4><button class="cal-nav" onclick="calNav(1)"><i class="bi bi-chevron-right"></i></button></div><div class="cal-grid">${cells}</div></div>`;
}
function calNav(d){calM+=d;if(calM<0){calM=11;calY--;}if(calM>11){calM=0;calY++;}renderMiniCal();}

// ── BOOKINGS CRUD ──
let bFilter="all";
function setFilter(f,btn){
  bFilter=f;
  document.querySelectorAll("#page-reservas .tb-btn:not(.primary)").forEach(b=>b.style.background="");
  if(btn)btn.style.background="rgba(201,168,76,.15)";
  renderBookingsTable();
}
function renderBookingsTable(){
  const all=ld(K.bookings),q=(document.getElementById("searchBooking")||{}).value||"";
  const fil=all.filter(b=>{
    const mq=!q||b.guestName.toLowerCase().includes(q.toLowerCase())||b.guestEmail.toLowerCase().includes(q.toLowerCase());
    const mf=bFilter==="all"||b.status===bFilter;
    return mq&&mf;
  }).sort((a,b)=>b.createdAt-a.createdAt);
  document.getElementById("bookingsBody").innerHTML=fil.map(b=>`<tr>
    <td style="font-family:'DM Mono',monospace;font-size:.68rem;color:var(--muted)">${b.id.slice(-5).toUpperCase()}</td>
    <td><strong>${b.guestName}</strong><br><span style="font-size:.68rem;color:var(--muted)">${b.guestEmail}</span></td>
    <td>${getRN(b.room)}</td>
    <td style="font-family:'DM Mono',monospace;font-size:.72rem">${fmtD(b.checkin)}</td>
    <td style="font-family:'DM Mono',monospace;font-size:.72rem">${fmtD(b.checkout)}</td>
    <td style="color:var(--gold);font-weight:500">${b.value?(b.value.toLocaleString("pt-PT")+" KZ"):"—"}</td>
    <td>${bdg(b.status)}</td>
    <td><span style="font-size:.62rem;font-family:'DM Mono',monospace;color:${b.source==="website"?"var(--blue)":"var(--muted)"}">${b.source||"admin"}</span></td>
    <td><div class="action-btns">
      <button class="act-btn" onclick="viewBooking('${b.id}')" title="Ver"><i class="bi bi-eye"></i></button>
      <button class="act-btn" onclick="editBooking('${b.id}')" title="Editar"><i class="bi bi-pencil"></i></button>
      <button class="act-btn s" onclick="quickStatus('${b.id}','confirmed')" title="Confirmar"><i class="bi bi-check-lg"></i></button>
      <button class="act-btn d" onclick="delBooking('${b.id}')" title="Apagar"><i class="bi bi-trash"></i></button>
    </div></td>
  </tr>`).join("")||`<tr><td colspan="9"><div class="empty-state"><i class="bi bi-calendar-x"></i><p>Sem reservas</p></div></td></tr>`;
  updateBadges();
}
function saveBooking(){
  const id=document.getElementById("ebId").value;
  const b={id:id||uid(),guestName:document.getElementById("bGuestName").value.trim(),guestEmail:document.getElementById("bGuestEmail").value.trim(),guestPhone:document.getElementById("bGuestPhone").value.trim(),guestCountry:document.getElementById("bGuestCountry").value.trim(),checkin:document.getElementById("bCI").value,checkout:document.getElementById("bCO").value,room:document.getElementById("bRoom").value,guests:parseInt(document.getElementById("bGuests").value)||1,status:document.getElementById("bStatus").value,value:parseInt(document.getElementById("bValue").value)||0,notes:document.getElementById("bNotes").value};
  if(!b.guestName||!b.checkin||!b.checkout||!b.room){toast("Preenche os campos obrigatorios.","e");return;}
  if(!b.value&&b.checkin&&b.checkout&&b.room){b.value=diffD(b.checkin,b.checkout)*getRP(b.room);}
  const list=ld(K.bookings);
  if(id){const idx=list.findIndex(x=>x.id===id);if(idx>=0){b.createdAt=list[idx].createdAt;b.source=list[idx].source||"admin";list[idx]=b;}toast("Reserva atualizada.","s");}
  else{b.createdAt=Date.now();b.source="admin";list.push(b);addNotif("Nova reserva (admin): "+b.guestName,"booking");toast("Reserva criada!","s");}
  sv(K.bookings,list);closeModal("modalNewBooking");renderBookingsTable();updateBadges();if(curPage==="dashboard")renderDashboard();
}
function editBooking(id){
  const b=ld(K.bookings).find(x=>x.id===id);if(!b)return;
  openModal("modalNewBooking");
  document.getElementById("bmTitle").textContent="Editar Reserva";
  document.getElementById("ebId").value=b.id;
  document.getElementById("bGuestName").value=b.guestName||"";document.getElementById("bGuestEmail").value=b.guestEmail||"";document.getElementById("bGuestPhone").value=b.guestPhone||"";document.getElementById("bGuestCountry").value=b.guestCountry||"";document.getElementById("bCI").value=b.checkin||"";document.getElementById("bCO").value=b.checkout||"";document.getElementById("bGuests").value=b.guests||1;document.getElementById("bStatus").value=b.status||"pending";document.getElementById("bValue").value=b.value||"";document.getElementById("bNotes").value=b.notes||"";
  populateRoomSel();document.getElementById("bRoom").value=b.room||"";
}
function viewBooking(id){
  const b=ld(K.bookings).find(x=>x.id===id);if(!b)return;
  const nights=diffD(b.checkin,b.checkout);
  document.getElementById("viewBookingBody").innerHTML=`
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
      <div><p style="font-size:.62rem;color:var(--muted);text-transform:uppercase;letter-spacing:.1em">Hospede</p><p style="font-size:1rem;font-weight:600;margin-top:.3rem">${b.guestName}</p><p style="font-size:.78rem;color:var(--muted)">${b.guestEmail}</p><p style="font-size:.78rem;color:var(--muted)">${b.guestPhone||""}</p><p style="font-size:.78rem;color:var(--muted)">${b.guestCountry||""}</p></div>
      <div><p style="font-size:.62rem;color:var(--muted);text-transform:uppercase;letter-spacing:.1em">Status</p><div style="margin-top:.4rem">${bdg(b.status)}</div><p style="font-size:.62rem;color:var(--muted);text-transform:uppercase;letter-spacing:.1em;margin-top:.7rem">Fonte</p><p style="font-size:.75rem;font-family:'DM Mono',monospace;margin-top:.2rem;color:${b.source==="website"?"var(--blue)":"var(--muted)"}">${b.source||"admin"}</p><p style="font-size:.62rem;color:var(--muted);text-transform:uppercase;letter-spacing:.1em;margin-top:.6rem">ID</p><p style="font-family:'DM Mono',monospace;font-size:.72rem;margin-top:.2rem">${b.id.toUpperCase()}</p></div>
    </div>
    <div class="divider"></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.8rem;">
      <div><p style="font-size:.62rem;color:var(--muted);text-transform:uppercase">Quarto</p><p style="font-size:.82rem;margin-top:.25rem;font-weight:500">${getRN(b.room)}</p></div>
      <div><p style="font-size:.62rem;color:var(--muted);text-transform:uppercase">Check-in</p><p style="font-size:.8rem;margin-top:.25rem;font-family:'DM Mono',monospace">${fmtD(b.checkin)}</p></div>
      <div><p style="font-size:.62rem;color:var(--muted);text-transform:uppercase">Check-out</p><p style="font-size:.8rem;margin-top:.25rem;font-family:'DM Mono',monospace">${fmtD(b.checkout)}</p></div>
      <div><p style="font-size:.62rem;color:var(--muted);text-transform:uppercase">Noites</p><p style="font-size:.82rem;margin-top:.25rem;font-weight:600;color:var(--gold)">${nights}</p></div>
    </div>
    <div class="divider"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <p style="font-size:.82rem">${b.guests||1} hospede(s)</p>
      <p style="font-family:'Syne',sans-serif;font-size:1.4rem;color:var(--gold);font-weight:700">${(b.value||0).toLocaleString("pt-PT")} KZ</p>
    </div>
    ${b.notes?`<div class="divider"></div><p style="font-size:.62rem;color:var(--muted);text-transform:uppercase">Notas</p><p style="font-size:.8rem;margin-top:.25rem">${b.notes}</p>`:""}`;
  document.getElementById("viewBookingFooter").innerHTML=`
    <button class="btn btn-ghost" onclick="closeModal('modalViewBooking')">Fechar</button>
    <button class="btn btn-ghost" onclick="closeModal('modalViewBooking');editBooking('${b.id}')"><i class="bi bi-pencil"></i> Editar</button>
    ${b.status==="pending"?`<button class="btn btn-success" onclick="quickStatus('${b.id}','confirmed');closeModal('modalViewBooking')">Confirmar</button>`:""}
    ${b.status==="confirmed"?`<button class="btn btn-success" onclick="quickStatus('${b.id}','checkedin');closeModal('modalViewBooking')">Check-in</button>`:""}
    ${b.status==="checkedin"?`<button class="btn btn-ghost" onclick="quickStatus('${b.id}','checkedout');closeModal('modalViewBooking')">Check-out</button>`:""}
    ${b.status!=="cancelled"?`<button class="btn btn-danger" onclick="quickStatus('${b.id}','cancelled');closeModal('modalViewBooking')">Cancelar</button>`:""}`;
  openModal("modalViewBooking");
}
function quickStatus(id,status){
  const list=ld(K.bookings);const idx=list.findIndex(x=>x.id===id);
  if(idx>=0){list[idx].status=status;sv(K.bookings,list);}
  if(status==="cancelled")addNotif("Reserva cancelada: "+(list[idx]?.guestName||""),"cancel");
  if(status==="checkedin")addNotif("Check-in: "+(list[idx]?.guestName||""),"checkin");
  toast("Status: "+status,"s");renderBookingsTable();updateBadges();if(curPage==="dashboard")renderDashboard();
}
function delBooking(id){
  confirm2("Apagar esta reserva definitivamente?",()=>{sv(K.bookings,ld(K.bookings).filter(x=>x.id!==id));toast("Apagado.","e");renderBookingsTable();updateBadges();if(curPage==="dashboard")renderDashboard();});
}

// ── ROOMS CRUD ──
function renderRoomsTable(){
  const all=ld(K.rooms),q=(document.getElementById("searchRoom")||{}).value||"";
  const fil=all.filter(r=>!q||r.name.toLowerCase().includes(q.toLowerCase()));
  document.getElementById("roomsBody").innerHTML=fil.map(r=>`<tr>
    <td style="font-family:'DM Mono',monospace;font-size:.68rem;color:var(--muted)">${r.id}</td>
    <td><strong>${r.name}</strong><br><span style="font-size:.68rem;color:var(--muted)">${r.floor||""}</span></td>
    <td>${r.type==="dorm"?"Dormitorio":r.type==="suite"?"Suite":"Privado"}</td>
    <td>${r.capacity}</td>
    <td style="color:var(--gold)">${(r.price||0).toLocaleString("pt-PT")} KZ</td>
    <td>${bdg(r.status)}</td>
    <td><div class="action-btns">
      <button class="act-btn" onclick="editRoom('${r.id}')"><i class="bi bi-pencil"></i></button>
      <button class="act-btn s" onclick="cycleRoomStatus('${r.id}')" title="Ciclar status"><i class="bi bi-arrow-repeat"></i></button>
      <button class="act-btn d" onclick="delRoom('${r.id}')"><i class="bi bi-trash"></i></button>
    </div></td>
  </tr>`).join("")||`<tr><td colspan="7"><div class="empty-state"><i class="bi bi-door-closed"></i><p>Sem quartos</p></div></td></tr>`;
}
function renderRoomsVisual(){
  document.getElementById("roomVisualGrid").innerHTML=ld(K.rooms).map(r=>`
    <div class="room-tile ${r.status}" onclick="editRoom('${r.id}')">
      <div class="room-tile-icon"><i class="bi bi-${r.type==="suite"?"stars":r.type==="dorm"?"people":"person-square"}"></i></div>
      <div class="room-tile-name">${r.name}</div>
      <div class="room-tile-status">${(r.price||0).toLocaleString("pt-PT")} KZ · ${r.capacity} cama(s)</div>
      <div style="margin-top:.35rem">${bdg(r.status)}</div>
    </div>`).join("");
}
function saveRoom(){
  const id=document.getElementById("erId").value;
  const r={id:id||uid(),name:document.getElementById("rName").value.trim(),type:document.getElementById("rType").value,capacity:parseInt(document.getElementById("rCap").value)||1,price:parseInt(document.getElementById("rPrice").value)||0,floor:document.getElementById("rFloor").value.trim(),status:document.getElementById("rStatus").value,desc:document.getElementById("rDesc").value.trim()};
  if(!r.name){toast("Nome obrigatorio.","e");return;}
  const list=ld(K.rooms);
  if(id){const idx=list.findIndex(x=>x.id===id);if(idx>=0)list[idx]=r;toast("Quarto atualizado.","s");}
  else{list.push(r);toast("Quarto criado!","s");}
  sv(K.rooms,list);closeModal("modalNewRoom");renderRoomsTable();renderRoomsVisual();
}
function editRoom(id){
  const r=ld(K.rooms).find(x=>x.id===id);if(!r)return;
  openModal("modalNewRoom");document.getElementById("rmTitle").textContent="Editar Quarto";document.getElementById("erId").value=r.id;document.getElementById("rName").value=r.name;document.getElementById("rType").value=r.type;document.getElementById("rCap").value=r.capacity;document.getElementById("rPrice").value=r.price;document.getElementById("rFloor").value=r.floor||"";document.getElementById("rStatus").value=r.status;document.getElementById("rDesc").value=r.desc||"";
}
function cycleRoomStatus(id){
  const list=ld(K.rooms),idx=list.findIndex(x=>x.id===id);
  if(idx>=0){const c={available:"occupied",occupied:"maintenance",maintenance:"available"};list[idx].status=c[list[idx].status]||"available";sv(K.rooms,list);renderRoomsTable();renderRoomsVisual();toast("Status: "+list[idx].status,"s");}
}
function delRoom(id){confirm2("Apagar este quarto?",()=>{sv(K.rooms,ld(K.rooms).filter(x=>x.id!==id));toast("Apagado.","e");renderRoomsTable();renderRoomsVisual();});}

// ── GUESTS CRUD ──
function renderGuestsTable(){
  const all=ld(K.guests),q=(document.getElementById("searchGuest")||{}).value||"",bs=ld(K.bookings);
  const fil=all.filter(g=>!q||g.name.toLowerCase().includes(q.toLowerCase())||g.email.toLowerCase().includes(q.toLowerCase()));
  document.getElementById("guestsBody").innerHTML=fil.map(g=>{const stays=bs.filter(b=>b.guestEmail===g.email).length;return`<tr><td style="font-family:'DM Mono',monospace;font-size:.68rem;color:var(--muted)">${g.id}</td><td><strong>${g.name}</strong></td><td style="font-size:.75rem;color:var(--muted)">${g.email}</td><td>${g.phone||"—"}</td><td>${g.country||"—"}</td><td style="color:var(--gold);font-family:'DM Mono',monospace">${stays}</td><td><div class="action-btns"><button class="act-btn" onclick="editGuest('${g.id}')"><i class="bi bi-pencil"></i></button><button class="act-btn d" onclick="delGuest('${g.id}')"><i class="bi bi-trash"></i></button></div></td></tr>`;}).join("")||`<tr><td colspan="7"><div class="empty-state"><i class="bi bi-person-x"></i><p>Sem hospedes</p></div></td></tr>`;
}
function saveGuest(){
  const id=document.getElementById("egId").value;
  const g={id:id||uid(),name:document.getElementById("gName").value.trim(),email:document.getElementById("gEmail").value.trim(),phone:document.getElementById("gPhone").value.trim(),country:document.getElementById("gCountry").value.trim(),doc:document.getElementById("gDoc").value.trim(),birth:document.getElementById("gBirth").value,notes:document.getElementById("gNotes").value};
  if(!g.name||!g.email){toast("Nome e email obrigatorios.","e");return;}
  const list=ld(K.guests);
  if(id){const idx=list.findIndex(x=>x.id===id);if(idx>=0)list[idx]=g;toast("Atualizado.","s");}else{list.push(g);toast("Criado!","s");}
  sv(K.guests,list);closeModal("modalNewGuest");renderGuestsTable();
}
function editGuest(id){
  const g=ld(K.guests).find(x=>x.id===id);if(!g)return;
  openModal("modalNewGuest");document.getElementById("gmTitle").textContent="Editar Hospede";document.getElementById("egId").value=g.id;document.getElementById("gName").value=g.name;document.getElementById("gEmail").value=g.email;document.getElementById("gPhone").value=g.phone||"";document.getElementById("gCountry").value=g.country||"";document.getElementById("gDoc").value=g.doc||"";document.getElementById("gBirth").value=g.birth||"";document.getElementById("gNotes").value=g.notes||"";
}
function delGuest(id){confirm2("Apagar hospede?",()=>{sv(K.guests,ld(K.guests).filter(x=>x.id!==id));toast("Apagado.","e");renderGuestsTable();});}

// ── GALLERY CRUD ──
function renderGallery(){
  document.getElementById("galleryAdminGrid").innerHTML=ld(K.gallery).map(img=>`<div class="gallery-thumb"><img src="${img.url}" alt="${img.caption||""}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%2322222c%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%236b6880%22 font-size=%2212%22>IMG</text></svg>'"><div class="gallery-thumb-actions"><button class="act-btn d" onclick="delImage('${img.id}')"><i class="bi bi-trash"></i></button></div></div>`).join("")+`<div style="height:148px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px dashed var(--border);border-radius:3px;cursor:pointer;color:var(--muted);font-size:.75rem;gap:.3rem" onclick="document.getElementById('fileUpload').click()"><i class="bi bi-plus" style="font-size:1.4rem"></i><span>Adicionar</span></div>`;
}
function handleUpload(inp){
  const file=inp.files[0];if(!file)return;
  const r=new FileReader();r.onload=e=>{const list=ld(K.gallery);list.push({id:uid(),url:e.target.result,caption:file.name,createdAt:Date.now()});sv(K.gallery,list);renderGallery();toast("Imagem adicionada!","s");};r.readAsDataURL(file);
}
function addImageByUrl(){
  const url=document.getElementById("imgUrlInput").value.trim();if(!url){toast("URL invalido.","e");return;}
  const list=ld(K.gallery);list.push({id:uid(),url,caption:"",createdAt:Date.now()});sv(K.gallery,list);document.getElementById("imgUrlInput").value="";renderGallery();toast("Adicionada!","s");
}
function delImage(id){confirm2("Apagar imagem?",()=>{sv(K.gallery,ld(K.gallery).filter(x=>x.id!==id));renderGallery();toast("Apagada.","e");});}

// ── REVIEWS CRUD ──
function renderReviews(){
  const rv=ld(K.reviews).sort((a,b)=>b.createdAt-a.createdAt);
  const cont=document.getElementById("reviewsAdminList");
  if(!rv.length){cont.innerHTML="<div class='empty-state'><i class='bi bi-star'></i><p>Sem avaliacoes</p></div>";return;}
  const statusLbl={published:"published",pending:"pending2",hidden:"hidden"};
  cont.innerHTML=rv.map(r=>`<div class="review-admin-card"><div class="review-admin-header"><div><div style="font-size:.8rem;font-weight:600">${r.name} <span style="color:var(--muted);font-weight:300">— ${r.origin||""}</span></div><div class="review-stars-sm" style="margin-top:.25rem">${starsH(r.stars||5)}</div></div><div style="display:flex;align-items:center;gap:.4rem;flex-shrink:0;">${bdg(statusLbl[r.status]||"pending2")}<button class="act-btn" onclick="editReview('${r.id}')"><i class="bi bi-pencil"></i></button><button class="act-btn s" onclick="cycleReviewStatus('${r.id}')" title="Mudar status"><i class="bi bi-arrow-repeat"></i></button><button class="act-btn d" onclick="delReview('${r.id}')"><i class="bi bi-trash"></i></button></div></div><div class="review-text-sm">"${r.text}"</div><div style="font-size:.62rem;color:var(--muted);margin-top:.4rem;font-family:'DM Mono',monospace">${ago(r.createdAt)}</div></div>`).join("");
  updateBadges();
}
function saveReview(){
  const id=document.getElementById("ervId").value;
  const r={id:id||uid(),name:document.getElementById("rvName").value.trim(),origin:document.getElementById("rvOrigin").value.trim(),stars:parseInt(document.getElementById("rvStars").value)||5,text:document.getElementById("rvText").value.trim(),status:document.getElementById("rvStatus").value,createdAt:id?(ld(K.reviews).find(x=>x.id===id)||{}).createdAt||Date.now():Date.now()};
  if(!r.name||!r.text){toast("Nome e texto obrigatorios.","e");return;}
  const list=ld(K.reviews);if(id){const idx=list.findIndex(x=>x.id===id);if(idx>=0)list[idx]=r;toast("Atualizado.","s");}else{list.push(r);toast("Criado!","s");}
  sv(K.reviews,list);closeModal("modalNewReview");renderReviews();
}
function editReview(id){
  const r=ld(K.reviews).find(x=>x.id===id);if(!r)return;
  openModal("modalNewReview");document.getElementById("rvmTitle").textContent="Editar Avaliacao";document.getElementById("ervId").value=r.id;document.getElementById("rvName").value=r.name;document.getElementById("rvOrigin").value=r.origin||"";document.getElementById("rvStars").value=r.stars||5;document.getElementById("rvText").value=r.text;document.getElementById("rvStatus").value=r.status||"published";
}
function cycleReviewStatus(id){
  const list=ld(K.reviews),idx=list.findIndex(x=>x.id===id);
  if(idx>=0){const c={published:"pending",pending:"hidden",hidden:"published"};list[idx].status=c[list[idx].status]||"published";sv(K.reviews,list);renderReviews();toast("Status: "+list[idx].status,"s");}
}
function delReview(id){confirm2("Apagar avaliacao?",()=>{sv(K.reviews,ld(K.reviews).filter(x=>x.id!==id));renderReviews();toast("Apagada.","e");});}

// ── ACTIVITIES CRUD ──
function renderActivitiesTable(){
  const all=ld(K.activities),q=(document.getElementById("searchActivity")||{}).value||"";
  const fil=all.filter(a=>!q||a.name.toLowerCase().includes(q.toLowerCase()));
  document.getElementById("activitiesBody").innerHTML=fil.map(a=>`<tr><td style="font-family:'DM Mono',monospace;font-size:.68rem;color:var(--muted)">${a.id}</td><td><strong>${a.name}</strong></td><td>${a.category}</td><td style="color:var(--gold)">${(a.price||0).toLocaleString("pt-PT")} KZ</td><td>${a.duration||"—"}</td><td>${a.active?'<span class="badge bc">Sim</span>':'<span class="badge bx">Nao</span>'}</td><td><div class="action-btns"><button class="act-btn" onclick="editActivity('${a.id}')"><i class="bi bi-pencil"></i></button><button class="act-btn s" onclick="toggleActivity('${a.id}')"><i class="bi bi-toggle-on"></i></button><button class="act-btn d" onclick="delActivity('${a.id}')"><i class="bi bi-trash"></i></button></div></td></tr>`).join("")||`<tr><td colspan="7"><div class="empty-state"><i class="bi bi-compass"></i><p>Sem atividades</p></div></td></tr>`;
}
function saveActivity(){
  const id=document.getElementById("eaId").value;
  const a={id:id||uid(),name:document.getElementById("aName").value.trim(),category:document.getElementById("aCat").value,price:parseInt(document.getElementById("aPrice").value)||0,duration:document.getElementById("aDur").value.trim(),capacity:parseInt(document.getElementById("aCap").value)||12,active:parseInt(document.getElementById("aActive").value),desc:document.getElementById("aDesc").value.trim()};
  if(!a.name){toast("Nome obrigatorio.","e");return;}
  const list=ld(K.activities);if(id){const idx=list.findIndex(x=>x.id===id);if(idx>=0)list[idx]=a;toast("Atualizado.","s");}else{list.push(a);toast("Criado!","s");}
  sv(K.activities,list);closeModal("modalNewActivity");renderActivitiesTable();
}
function editActivity(id){
  const a=ld(K.activities).find(x=>x.id===id);if(!a)return;
  openModal("modalNewActivity");document.getElementById("amTitle").textContent="Editar Atividade";document.getElementById("eaId").value=a.id;document.getElementById("aName").value=a.name;document.getElementById("aCat").value=a.category;document.getElementById("aPrice").value=a.price;document.getElementById("aDur").value=a.duration||"";document.getElementById("aCap").value=a.capacity||12;document.getElementById("aActive").value=a.active||1;document.getElementById("aDesc").value=a.desc||"";
}
function toggleActivity(id){const list=ld(K.activities),idx=list.findIndex(x=>x.id===id);if(idx>=0){list[idx].active=list[idx].active?0:1;sv(K.activities,list);renderActivitiesTable();toast("Estado alterado.","s");}}
function delActivity(id){confirm2("Apagar atividade?",()=>{sv(K.activities,ld(K.activities).filter(x=>x.id!==id));renderActivitiesTable();toast("Apagada.","e");});}

// ── REPORTS ──
function renderReports(){
  const bs=ld(K.bookings);
  const rev=bs.filter(b=>b.status!=="cancelled").reduce((s,b)=>s+(b.value||0),0);
  const can=bs.filter(b=>b.status==="cancelled").length;
  const avgN=bs.length?bs.reduce((s,b)=>s+diffD(b.checkin,b.checkout),0)/bs.length:0;
  document.getElementById("reportStatGrid").innerHTML=`
    <div class="stat-card" style="--acc:var(--gold)"><div class="stat-label">Receita Total</div><div class="stat-num" style="font-size:1.5rem">${(rev/1000).toFixed(0)}K</div><div class="stat-sub">KZ acumulado</div><i class="bi bi-cash stat-icon"></i></div>
    <div class="stat-card" style="--acc:var(--blue)"><div class="stat-label">Total Reservas</div><div class="stat-num">${bs.length}</div><div class="stat-sub">${can} canceladas</div><i class="bi bi-calendar3 stat-icon"></i></div>
    <div class="stat-card" style="--acc:var(--green)"><div class="stat-label">Media Noites</div><div class="stat-num">${avgN.toFixed(1)}</div><div class="stat-sub">Por reserva</div><i class="bi bi-moon stat-icon"></i></div>
    <div class="stat-card" style="--acc:var(--orange)"><div class="stat-label">Taxa Cancelamento</div><div class="stat-num">${bs.length?Math.round(can/bs.length*100):0}%</div><div class="stat-sub">${can} canceladas</div><i class="bi bi-x-circle stat-icon"></i></div>`;
  renderReportTable();
  setTimeout(renderReportCharts,100);
}
function renderReportTable(){
  const bs=ld(K.bookings).sort((a,b)=>b.createdAt-a.createdAt);
  const mf=(document.getElementById("reportMonth")||{}).value||"";
  const fil=mf?bs.filter(b=>b.checkin&&b.checkin.slice(0,7)===mf):bs;
  document.getElementById("reportBody").innerHTML=fil.map((b,i)=>`<tr><td style="color:var(--muted)">${i+1}</td><td><strong>${b.guestName}</strong></td><td>${getRN(b.room)}</td><td style="font-family:'DM Mono',monospace;font-size:.72rem">${fmtD(b.checkin)}</td><td style="font-family:'DM Mono',monospace;font-size:.72rem">${fmtD(b.checkout)}</td><td style="text-align:center">${diffD(b.checkin,b.checkout)}</td><td style="color:var(--gold)">${(b.value||0).toLocaleString("pt-PT")} KZ</td><td>${bdg(b.status)}</td></tr>`).join("")||`<tr><td colspan="8"><div class="empty-state"><p>Sem dados</p></div></td></tr>`;
}

// ── SETTINGS ──
function saveSettings(){
  const s={name:document.getElementById("sName").value,phone:document.getElementById("sPhone").value,email:document.getElementById("sEmail").value,hours:document.getElementById("sHours").value,address:document.getElementById("sAddress").value};
  sv(K.settings,s);toast("Configuracoes guardadas e publicadas no site!","s");
}
function exportCSV(){
  const bs=ld(K.bookings);
  const rows=[["ID","Hospede","Email","Quarto","Check-in","Check-out","Valor KZ","Status","Fonte"],...bs.map(b=>[b.id,b.guestName,b.guestEmail,getRN(b.room),b.checkin,b.checkout,b.value||0,b.status,b.source||"admin"])];
  const csv=rows.map(r=>r.join(",")).join("\n");
  const blob=new Blob([csv],{type:"text/csv"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="reservas_lch.csv";a.click();
  toast("CSV exportado!","s");
}
function exportAllData(){
  const data={bookings:ld(K.bookings),rooms:ld(K.rooms),guests:ld(K.guests),reviews:ld(K.reviews),activities:ld(K.activities),settings:ldO(K.settings)};
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="lch_backup.json";a.click();
  toast("Backup exportado!","s");
}
function confirmClearData(){confirm2("ATENCAO: Apagar TODOS os dados?",()=>{Object.values(K).forEach(k=>localStorage.removeItem(k));toast("Apagado. A recarregar...","e");setTimeout(()=>location.reload(),1500);});}

// ── REAL-TIME LISTENER ──
// Polling every 3s for new bookings from website
// ── REAL-TIME NOTIFICATION SYSTEM ──
// Uses BroadcastChannel (works same-tab AND cross-tab) + localStorage polling fallback

const SEEN_KEY = "lch_seen_bookings"; // set of booking IDs already notified

function getSeenIds(){
  try{ return new Set(JSON.parse(localStorage.getItem(SEEN_KEY))||[]); }
  catch{ return new Set(); }
}
function markSeen(id){
  const s=getSeenIds(); s.add(id);
  localStorage.setItem(SEEN_KEY, JSON.stringify([...s]));
}

function handleNewBooking(b){
  const seen=getSeenIds();
  if(seen.has(b.id)) return; // already notified
  markSeen(b.id);
  const roomName=getRN(b.room);
  const src=b.source==="website"?"[SITE]":"[ADMIN]";
  addNotif(`${src} Nova reserva: ${b.guestName} — ${roomName}`,"booking");
  toast(`Nova reserva recebida: ${b.guestName}`,"i");
  updateBadges();
  if(curPage==="reservas")renderBookingsTable();
  if(curPage==="dashboard")renderDashboard();
}

// BroadcastChannel — fires in ALL tabs including the sender
let bc;
try{
  bc = new BroadcastChannel("lch_channel");
  bc.onmessage = (e) => {
    if(e.data && e.data.type === "new_booking"){
      handleNewBooking(e.data.booking);
    }
    if(e.data && e.data.type === "data_changed"){
      updateBadges();
      if(curPage === e.data.page) renderPage(curPage);
    }
  };
}catch(err){ bc = null; }

// localStorage storage event — fires in OTHER tabs only (fallback for old browsers)
window.addEventListener("storage", e => {
  if(e.key === K.bookings){
    try{
      const list = JSON.parse(e.newValue||"[]");
      const seen = getSeenIds();
      list.filter(b => b.status==="pending" && !seen.has(b.id))
          .forEach(b => handleNewBooking(b));
    }catch{}
    updateBadges();
    if(curPage==="reservas") renderBookingsTable();
    if(curPage==="dashboard") renderDashboard();
  }
  if(e.key===K.rooms||e.key===K.reviews||e.key===K.activities||e.key===K.settings){
    updateBadges();
    const page=e.key.replace("lch_","");
    if(curPage===page) renderPage(curPage);
  }
});

// Polling fallback — catches bookings added in same tab without BroadcastChannel
function pollBookings(){
  const bs = ld(K.bookings);
  const seen = getSeenIds();
  bs.filter(b => b.status==="pending" && !seen.has(b.id))
    .forEach(b => handleNewBooking(b));
  updateBadges();
  if(curPage==="dashboard") renderDashboard();
}

// ── MODAL CLOSE ON OUTSIDE CLICK ──
document.querySelectorAll(".modal-overlay").forEach(m=>{m.addEventListener("click",e=>{if(e.target===m)m.classList.remove("open");});});

// ── INIT ──

// ── LOGIN SYSTEM ──
const AUTH = {
  users: { admin: "lch2024", gerente: "hostel2024" },
  maxAttempts: 5,
  lockMinutes: 2,
  sessionKey: "lch_admin_session",
  attemptsKey: "lch_login_attempts"
};

function getAttempts() {
  try { return JSON.parse(localStorage.getItem(AUTH.attemptsKey)) || { count: 0, lockedUntil: 0 }; }
  catch { return { count: 0, lockedUntil: 0 }; }
}
function saveAttempts(a) { localStorage.setItem(AUTH.attemptsKey, JSON.stringify(a)); }

function isSessionValid() {
  try {
    const s = JSON.parse(localStorage.getItem(AUTH.sessionKey));
    return s && s.expires > Date.now();
  } catch { return false; }
}

function createSession(user) {
  const s = { user, expires: Date.now() + (8 * 3600 * 1000), created: Date.now() };
  localStorage.setItem(AUTH.sessionKey, JSON.stringify(s));
  localStorage.setItem(AUTH.attemptsKey, JSON.stringify({ count: 0, lockedUntil: 0 }));
}

function doLogout() {
  localStorage.removeItem(AUTH.sessionKey);
  document.getElementById("loginScreen").classList.remove("hidden");
  document.getElementById("loginUser").value = "";
  document.getElementById("loginPass").value = "";
  document.getElementById("loginError").style.display = "none";
  toast("Sessao terminada.", "i");
}

function togglePassVis() {
  const inp = document.getElementById("loginPass");
  const icon = document.getElementById("eyeIcon");
  if (inp.type === "password") {
    inp.type = "text";
    icon.className = "bi bi-eye-slash";
  } else {
    inp.type = "password";
    icon.className = "bi bi-eye";
  }
}

function doLogin() {
  const user = (document.getElementById("loginUser").value || "").trim().toLowerCase();
  const pass = (document.getElementById("loginPass").value || "").trim();
  const errEl = document.getElementById("loginError");
  const attEl = document.getElementById("loginAttempts");
  const btn = document.getElementById("loginBtn");

  const attempts = getAttempts();

  // Check lock
  if (attempts.lockedUntil > Date.now()) {
    const mins = Math.ceil((attempts.lockedUntil - Date.now()) / 60000);
    errEl.textContent = `Conta bloqueada. Tenta novamente em ${mins} minuto(s).`;
    errEl.style.display = "block";
    document.getElementById("loginBox").classList.add("login-shake");
    setTimeout(() => document.getElementById("loginBox").classList.remove("login-shake"), 400);
    return;
  }

  if (!user || !pass) {
    errEl.textContent = "Preenche o utilizador e a senha.";
    errEl.style.display = "block";
    return;
  }

  // Validate
  if (AUTH.users[user] && AUTH.users[user] === pass) {
    // SUCCESS
    errEl.style.display = "none";
    attEl.style.display = "none";
    btn.innerHTML = '<i class="bi bi-check-circle"></i> Bem-vindo!';
    btn.style.background = "var(--green)";
    createSession(user);
    setTimeout(() => {
      document.getElementById("loginScreen").classList.add("hidden");
      btn.innerHTML = '<i class="bi bi-shield-lock"></i> Entrar';
      btn.style.background = "";
      toast("Bem-vindo, " + user + "!", "s");
      seed();
      renderDashboard();
      updateBadges();
    }, 600);
  } else {
    // FAIL
    attempts.count++;
    const remaining = AUTH.maxAttempts - attempts.count;
    if (attempts.count >= AUTH.maxAttempts) {
      attempts.lockedUntil = Date.now() + AUTH.lockMinutes * 60 * 1000;
      errEl.textContent = `Muitas tentativas falhadas. Bloqueado por ${AUTH.lockMinutes} minutos.`;
      attEl.style.display = "none";
    } else {
      errEl.textContent = "Utilizador ou senha incorretos.";
      if (remaining <= 2) {
        attEl.textContent = `Aviso: ${remaining} tentativa(s) restante(s) antes do bloqueio.`;
        attEl.style.display = "block";
      }
    }
    saveAttempts(attempts);
    errEl.style.display = "block";
    document.getElementById("loginBox").classList.add("login-shake");
    setTimeout(() => document.getElementById("loginBox").classList.remove("login-shake"), 400);
    document.getElementById("loginPass").value = "";
    document.getElementById("loginPass").focus();
  }
}

function checkSession() {
  if (!isSessionValid()) {
    document.getElementById("loginScreen").classList.remove("hidden");
  } else {
    document.getElementById("loginScreen").classList.add("hidden");
  }
}


document.addEventListener("DOMContentLoaded",()=>{
  checkSession();
  seed();

  // Mark ALL currently pending bookings as already seen on load
  // so we only fire notifications for NEW ones created after this moment
  const existingPending = ld(K.bookings).filter(b => b.status==="pending");
  const seenOnLoad = getSeenIds();
  existingPending.forEach(b => seenOnLoad.add(b.id));
  localStorage.setItem(SEEN_KEY, JSON.stringify([...seenOnLoad]));

  renderDashboard();
  updateBadges();
  const rm=document.getElementById("reportMonth");if(rm)rm.value=new Date().toISOString().slice(0,7);
  const td=tod();["bCI","bCO"].forEach(id=>{const el=document.getElementById(id);if(el)el.min=td;});

  // Poll every 2s — catches same-tab submissions when BroadcastChannel unavailable
  setInterval(pollBookings, 2000);
});
