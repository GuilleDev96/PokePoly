import { P } from "./pokes.js?v=1796500011";
import { FIREBASE_CONFIG, START_MONEY } from "./config.js?v=1796500011";
import { makeStore } from "./store.js?v=1796500011";
const $ = id => document.getElementById(id);
const ZN={"Bosque":"Planta / Bicho","Costa":"Agua","Volcán":"Fuego / Roca","Ciudad":"Eléctrico / Normal","Montaña":"Lucha / Tierra","Ruinas":"Psíquico / Volador","Torre":"Fantasma","Cumbre helada":"Hielo","Dragón":"Dragón","Hierba alta":"Sin evolución"};
const ZS={"Bosque":["🌲","#bfe8a8,#8fcf7a"],"Costa":["🌊","#bfe3ff,#7cc0f2"],"Volcán":["🌋","#ffd2a8,#f59a6a"],"Ciudad":["🏙️","#fff0a6,#f2d24a"],"Montaña":["⛰️","#e6d3b4,#c9aa7c"],"Ruinas":["🏛️","#ead2f5,#c9a2e2"],"Torre":["👻","#d5cdf0,#a99ad6"],"Cumbre helada":["❄️","#e3f8ff,#a5e3f2"],"Dragón":["🐉","#d1c4ff,#8d79e8"],"Hierba alta":["🌿","#d8f5a0,#a4d95c"]};
const TC={Planta:"#4fa23b",Veneno:"#9b4fb5",Fuego:"#e8651f",Agua:"#3a8fe0",Bicho:"#92a21b",Volador:"#7c93e6",Normal:"#8a8a78",Eléctrico:"#d9a90f",Tierra:"#b58b3e",Lucha:"#b23a30",Psíquico:"#e0508a",Roca:"#9c8a3d",Hielo:"#4fc0c8",Fantasma:"#6a5a9e",Dragón:"#5a45c9"};
const IC={
mov:'<path d="M10 16l14 16-14 16M30 16l14 16-14 16" fill="none" stroke="#202028" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
car:'<rect x="9" y="10" width="46" height="44" rx="6" fill="none" stroke="#202028" stroke-width="6"/><path d="M22 10v44M32 10v44M42 10v44" stroke="#202028" stroke-width="5"/>',
rob:'<image href="rocket.png" x="4" y="6" width="56" height="52" preserveAspectRatio="xMidYMid meet"/>',
riv:'<path d="M10 22h38l-9-9M54 42H16l9 9" fill="none" stroke="#202028" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
din:'<circle cx="32" cy="32" r="22" fill="#ffd23f" stroke="#202028" stroke-width="5"/><text x="32" y="42" text-anchor="middle" font-size="28" font-weight="900" font-family="system-ui" fill="#202028">€</text>',
gas:'<circle cx="32" cy="32" r="22" fill="#ffd23f" stroke="#202028" stroke-width="5"/><path d="M20 32h24" stroke="#202028" stroke-width="7" stroke-linecap="round"/>',
cap:'<circle cx="32" cy="32" r="24" fill="#fff" stroke="#202028" stroke-width="5"/><path d="M8 32a24 24 0 0 1 48 0z" fill="#e3350d" stroke="#202028" stroke-width="5"/><circle cx="32" cy="32" r="7" fill="#fff" stroke="#202028" stroke-width="5"/>',
reg:'<rect x="10" y="26" width="44" height="28" rx="3" fill="#fff" stroke="#202028" stroke-width="5"/><rect x="7" y="18" width="50" height="10" rx="3" fill="#fff" stroke="#202028" stroke-width="5"/><path d="M32 18v36" stroke="#202028" stroke-width="5"/><path d="M32 18C20 6 12 14 22 18M32 18C44 6 52 14 42 18" fill="none" stroke="#202028" stroke-width="5" stroke-linecap="round"/>'};
const CAT={"Movimiento":["mov","#3b82e0","#cfe3ff"],"Cárcel":["rob","#e3350d","#ddd0ee",1],"Robo del Rocket":["rob","#e3350d","#ddd0ee",1,1],"Robo a rival":["riv","#d6352f","#ffd6d2"],"Dinero":["din","#3aa04a","#d3f1c9"],"Gastos":["gas","#e8861f","#ffe3c2"],"Captura":["cap","#c8281a","#ffd9d4"],"Regalo":["reg","#9b59d0","#ecd9fb"]};
const EV=[["Movimiento","Avanza hasta la Salida y cobra 200 €"],["Movimiento","Avanza hasta el Centro Pokémon"],["Movimiento","Retrocede 3 casillas"],["Movimiento","Avanza hasta la Hierba alta más cercana"],["Movimiento","Viento a favor: tira otra vez"],["Cárcel","¡El Rocket te atrapa! Ve a la Base Rocket sin cobrar Salida"],["Cárcel","Tarjeta para salir de la Base Rocket (la conservas)"],["Robo del Rocket","Pierdes 100 € y van al bote"],["Robo del Rocket","Pierdes un objeto al azar"],["Robo del Rocket","El Team Rocket te roba un Pokémon"],["Robo a rival","Robas un Pokémon a otro jugador"],["Dinero","Torneo local: cobra 100 €"],["Dinero","Tesoro: cobra 50 €"],["Dinero","Cumpleaños: cada jugador te da 20 €"],["Gastos","Mantenimiento: paga 25 € por cada zona tuya"],["Captura","Encuentro doble: si ya tienes el Pokémon o no lo quieres, gasta la carta para generar otro encuentro sin perder el turno"],["Captura","En tu próxima captura tiras dos dados y eliges el mejor"],["Regalo","Roba una carta de Objeto"]];
const N=EV.length;
const NAMES={6:"Pase de libertad",15:"Encuentro doble",16:"Dado doble"};
const OD=[["Piedra evolutiva","Sube 1 rango a uno de tus Pokémon. Con Eevee eliges la forma.",8,"#8e24aa","#ecd5f7",["fire-stone","water-stone","thunder-stone","leaf-stone","moon-stone"]],["Poción","Cura a 1 Pokémon.",7,"#43a047","#d4efd6",["potion"]],["Poké Ball","+1 a tu tirada de captura.",5,"#e53935","#fbd5d3",["poke-ball"]],["Super Ball","+2 a tu tirada de captura.",4,"#1e88e5","#d1e5fa",["great-ball"]],["Pepita de oro","Véndela a la banca por 150 €.",4,"#e0a100","#fdefb8",["nugget"]],["X Ataque","+1 a tu dado en un combate.",3,"#ef6c00","#fde0c4",["x-attack"]],["Ultra Ball","+3 a tu tirada de captura.",2,"#37474f","#d5dbe0",["ultra-ball"]],["Cura total","Cura a todo tu equipo.",2,"#00acc1","#cdeff4",["full-restore"]]];

const OB=[];OD.forEach(o=>{for(let i=0;i<o[2];i++)OB.push({n:o[0],d:o[1],c:o[3],c2:o[4],img:o[5][i%o[5].length]})});
const M=OB.length;
const fmt=n=>n.toLocaleString("es-ES")+" €";

/* ---------- estado compartido ---------- */
let store=null,G=null,name="",key="",code="";
const range=n=>[...Array(n).keys()];
function shuf(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const newPlayer=nm=>({name:nm,money:START_MONEY,team:[],ebag:[],obag:[],ehand:null,ohand:null});
const newGame=()=>({v:1,players:{},order:[],turn:null,pot:0,log:[],notices:{},edeck:shuf(range(N*2)),odeck:shuf(range(M))});
const me=()=>G&&G.players[key];
function act(fn){
 return store.transact(d=>{d=d||newGame();d.pot=d.pot||0;d.log=d.log||[];d.notices=d.notices||{};d.order=(d.order||Object.keys(d.players)).filter(k=>d.players[k]);if(!d.players[key])d.players[key]=newPlayer(name);if(!d.order.includes(key))d.order.push(key);if(!d.turn||!d.players[d.turn])d.turn=d.order[0];fn(d,d.players[key]);return d})
  .catch(e=>{console.error(e);toast("Error de conexión. Reintenta.")});
}
function toast(t){const e=document.createElement("div");e.className="toast";e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2800)}
function modal(title,bodyHTML,onclick){
 const m=document.createElement("div");m.className="mdl";m.innerHTML=`<div class="box"><h3 class="px">${title}</h3>${bodyHTML}</div>`;
 m.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(onclick(b,m)!==false)m.remove()};document.body.appendChild(m);return m}
const used=(d,f,h)=>{const s=new Set();Object.values(d.players).forEach(p=>{p[f].forEach(i=>s.add(i));if(p[h]!=null)s.add(p[h])});return s};
function move(d,from,to,amt){
 if(from==="pot")d.pot-=amt;else if(from!=="bank")d.players[from].money-=amt;
 if(to==="pot")d.pot+=amt;else if(to!=="bank")d.players[to].money+=amt}
const addLog=(d,t)=>{d.log.unshift(t);if(d.log.length>12)d.log.length=12};
const notice=(d,k,t)=>{d.notices[k]=(d.notices[k]||[]).concat(t)};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const insRand=(deck,id)=>deck.splice(Math.floor(Math.random()*Math.max(1,deck.length)),0,id);

/* ---------- utilidades de UI ---------- */

const BD=["Roca","Cascada","Trueno","Arcoíris","Alma","Pantano","Volcán","Tierra"];
const GY=[["Brock","Ciudad Plateada","Roca",0,[74,95]],["Misty","Ciudad Celeste","Agua",1,[120,121]],["Sabrina","Ciudad Azafrán","Psíquico",5,[64,122,65]],["Erika","Ciudad Azulona","Planta",3,[71,114,45]],["Teniente Surge","Ciudad Carmín","Eléctrico",2,[100,25,26]],["Koga","Ciudad Fucsia","Veneno",4,[109,89,110,49]],["Blaine","Isla Canela","Fuego",6,[58,77,78,59]],["Giovanni","Ciudad Verde","Tierra",7,[111,51,31,34,112]]];
const MO=GY.map(g=>g[3]);
const TS=["lorelei","bruno","agatha","lance","campeon"];
const LG=[["Lorelei","Hielo",[87,91,80,124,131]],["Bruno","Lucha",[95,107,106,68]],["Agatha","Fantasma",[94,42,93,24,92]],["Lance","Dragón",[130,148,142,149]],["Campeón Azul","Todos los tipos",[18,65,112,130,59,103]]];
const LEG=[{id:144,n:"Articuno",t:["Hielo","Volador"],z:"Legendario",r:3,leg:1},{id:145,n:"Zapdos",t:["Eléctrico","Volador"],z:"Legendario",r:3,leg:1},{id:146,n:"Moltres",t:["Fuego","Volador"],z:"Legendario",r:3,leg:1},{id:150,n:"Mewtwo",t:["Psíquico"],z:"Legendario",r:3,leg:1},{id:151,n:"Mew",t:["Psíquico"],z:"Legendario",r:3,leg:1}];
const byId=id=>P.find(p=>p.id===id)||LEG.find(p=>p.id===id);
const tps=p=>'<div class="tp">'+p.t.map(t=>`<span class="t" style="background:${TC[t]}">${t}</span>`).join("")+'</div>';
const img=p=>`<img src="sprites/${p.id}.webp" alt="${p.n}" loading="lazy">`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let view="l";
const TT={1:"CAPTURA",2:"EQUIPO",3:"CARTA DE EVENTO",4:"CARTA DE OBJETO",5:"MOCHILA",6:"GIMNASIOS Y LIGA"};
function show(n){
 view=n;scrollTo(0,0);
 ["l",0,1,2,3,4,5,6].forEach(i=>$("v"+i).classList.toggle("hid",i!==n));
 $("bar").classList.toggle("hid",n===0||n==="l");$("ttl").textContent=TT[n]||"";
 if(n===1)renderRes();if(n===2)renderTeam();if(n===3)enterEv();if(n===4)enterOb();if(n===5)renderBag(true);if(n===6)renderGym();if(n===0)renderMenu();
 renderTurn();
}
$("back").onclick=()=>show(0);
document.querySelector(".menu").onclick=e=>{const b=e.target.closest("[data-v]");if(b)show(+b.dataset.v)};

/* ---------- menú ---------- */
function renderTurn(){
 const b=$("turnb");
 if(view==="l"||!G||!G.turn||!G.players[G.turn]){b.classList.add("hid");return}
 const mine=G.turn===key;
 b.classList.remove("hid");b.classList.toggle("me",mine);
 $("turnt").textContent=mine?"¡ES TU TURNO!":"TURNO DE "+G.players[G.turn].name.toUpperCase();
 $("pass").classList.toggle("hid",!mine);$("sal").classList.toggle("hid",!mine);
 ["roll","draw","odraw"].forEach(i=>$(i).classList.toggle("noturn",!mine));
}
$("sal").onclick=()=>{const b=$("sal");b.disabled=true;setTimeout(()=>b.disabled=false,4000);
 act((d,q)=>{move(d,"bank",key,200);addLog(d,`${q.name} pasa por la Salida y cobra 200 €`)});toast("+200 € de la Salida")};
$("pass").onclick=()=>act((d,q)=>{if(d.turn!==key)return;const o=d.order,nx=o[(o.indexOf(key)+1)%o.length];d.turn=nx;addLog(d,`${q.name} pasa el turno a ${d.players[nx].name}`);if(nx!==key)notice(d,nx,"¡Es tu turno!")});


let dragging=false;
$("plist").addEventListener("pointerdown",e=>{
 const g=e.target.closest(".grip");if(!g)return;e.preventDefault();
 const row=g.closest(".pl"),pl=$("plist");dragging=true;row.classList.add("drag");g.setPointerCapture(e.pointerId);
 const move=ev=>{
  const rows=[...pl.children].filter(r=>r!==row);
  const y=ev.clientY;let before=null;
  for(const r of rows){const b=r.getBoundingClientRect();if(y<b.top+b.height/2){before=r;break}}
  const rb=row.getBoundingClientRect();
  if(before!==row.nextElementSibling){pl.insertBefore(row,before)}
  };
 const up=()=>{
  g.removeEventListener("pointermove",move);g.removeEventListener("pointerup",up);g.removeEventListener("pointercancel",up);
  row.classList.remove("drag");
  const o=[...pl.children].map(r=>r.dataset.k);
  act((d,q)=>{const keep=o.filter(k=>d.players[k]);Object.keys(d.players).forEach(k=>{if(!keep.includes(k))keep.push(k)});d.order=keep;if(!(d.log||[]).length)d.turn=keep[0]}).then(()=>{dragging=false;renderMenu()},()=>{dragging=false;renderMenu()})};
 g.addEventListener("pointermove",move);g.addEventListener("pointerup",up);g.addEventListener("pointercancel",up)});
let delPend=null,joined=false;
$("plist").onclick=e=>{const b=e.target.closest("[data-del]");if(!b)return;const k=b.dataset.del;
 if(delPend!==k){delPend=k;renderMenu();setTimeout(()=>{if(delPend===k){delPend=null;if(view===0)renderMenu()}},4000);return}
 delPend=null;removePlayer(k)};
function removePlayer(k){
 act((d)=>{const v=d.players[k];if(!v)return;
  v.ebag.forEach(i=>insRand(d.edeck,i));if(v.ehand!=null)insRand(d.edeck,v.ehand);
  v.obag.forEach(i=>insRand(d.odeck,i));if(v.ohand!=null)insRand(d.odeck,v.ohand);
  const o=d.order,ix=o.indexOf(k);delete d.players[k];delete d.notices[k];d.order=o.filter(x=>x!==k);
  if(d.turn===k)d.turn=d.order.length?d.order[ix%d.order.length]:null;
  addLog(d,`${v.name} ha sido eliminado de la partida`)});
}
function renderMenu(){
 const p=me();if(!p)return;
 $("cnt").textContent=`(${p.team.length}/6)`;
 const n=p.ebag.length+p.obag.length;$("cnt2").textContent=n?`(${n})`:"";
 const list=(G.order||Object.keys(G.players)).filter(k=>G.players[k]).map(k=>[k,G.players[k]]);
 if(!dragging)$("plist").innerHTML=list.map(([k,q])=>`<div class="pl${k===key?" me":""}" data-k="${esc(k)}"><span class="grip" aria-label="Arrastrar para ordenar">⠿</span><b>${G.turn===k?"▶ ":""}${esc(q.name)}</b><span>${q.team.length}/6 Pokémon</span><em style="${q.money<0?"color:#b3261e":""}">${fmt(q.money)}</em><button class="del${delPend===k?" on":""}" data-del="${esc(k)}" aria-label="Eliminar jugador">${delPend===k?"¿Seguro?":'<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="10" fill="#fff" stroke="#202028" stroke-width="2"/><path d="M2 12a10 10 0 0 1 20 0z" fill="#d6352f" stroke="#202028" stroke-width="2"/><path d="M2 12h20" stroke="#202028" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="#fff" stroke="#202028" stroke-width="2"/><path d="M10.4 10.4l3.2 3.2M13.6 10.4l-3.2 3.2" stroke="#d6352f" stroke-width="1.8" stroke-linecap="round"/></svg>'}</button></div>`).join("");
 $("logl").innerHTML=(G.log||[]).length?G.log.map(t=>`<div class="lgi">${esc(t)}</div>`).join(""):'<div class="emp">Aún no ha pasado nada.</div>';
 $("mode").textContent=(G.pot?"BOTE: "+fmt(G.pot)+" · ":"")+(store.mode==="local"?"MODO LOCAL (sin conexión) · ":"")+"PARTIDA: "+code.toUpperCase();
}

/* ---------- captura ---------- */
let zone="Bosque",rank=1,last=null;
const ranksOf=z=>[1,2,3].filter(r=>P.some(p=>p.z===z&&p.r===r));
function zones(){
 $("zones").innerHTML=Object.keys(ZN).map(z=>`<button class="z${z===zone?" on":""}" data-z="${z}" style="--zb:linear-gradient(120deg,${ZS[z][1]})">${z}<small>${ZN[z]}</small></button>`).join("");
 const ok=ranksOf(zone);if(!ok.includes(rank))rank=ok[0];
 $("ranks").innerHTML=[1,2,3].map(r=>`<button class="rk px${r===rank?" on":""}" data-r="${r}" ${ok.includes(r)?"":"disabled"}>RANGO ${r}</button>`).join("");
}
$("zones").onclick=e=>{const b=e.target.closest("[data-z]");if(b){zone=b.dataset.z;zones()}};
$("ranks").onclick=e=>{const b=e.target.closest("[data-r]");if(b&&!b.disabled){rank=+b.dataset.r;zones()}};
$("roll").onclick=()=>{if(G.turn!==key){toast("Solo puedes capturar en tu turno");return}const pool=P.filter(p=>p.z===zone&&p.r===rank);last=pool[Math.floor(Math.random()*pool.length)];renderRes()};
$("leg").onclick=()=>{if(G.turn!==key){toast("Solo puedes capturar en tu turno");return}
 const own=new Set();Object.values(G.players).forEach(q=>q.team.forEach(t=>own.add(t.id)));
 const pool=LEG.filter(l=>!own.has(l.id));if(!pool.length){toast("Todos los legendarios ya tienen dueño");return}
 last=pool[Math.floor(Math.random()*pool.length)];renderRes();$("res").scrollIntoView({behavior:"smooth",block:"center"})};
function renderRes(){
 if(!last){$("res").innerHTML="";return}
 const p=me(),full=p.team.length>=6,has=p.team.some(t=>t.id===last.id);
 const own=last.leg?Object.values(G.players).find(q=>q!==p&&q.team.some(t=>t.id===last.id)):null;
 $("res").innerHTML=`<div class="say px">¡Un ${last.n.toUpperCase()} salvaje apareció!</div><div class="pk">${img(last)}<div class="info"><h2 class="px">${last.n}</h2>${tps(last)}<span class="rb">${last.leg?"LEGENDARIO":"Rango "+last.r+" · "+last.z}</span></div>
 <div class="act"><button class="p" id="cap" ${full||has||own?"disabled":""}>${has?"Ya en el equipo":own?"Ya lo tiene "+esc(own.name):full?"Equipo lleno":"Añadir al equipo"}</button></div></div>`;
 $("cap").onclick=()=>addPoke(last.id);
}
function addPoke(id){act((d,p)=>{if(p.team.length<6&&!p.team.some(t=>t.id===id))p.team.push({id,f:0})})}

/* ---------- equipo ---------- */
let pend=null;
function renderTeam(){
 const p=me();let h="";
 for(let i=0;i<6;i++){const t=p.team[i],q=t?byId(t.id):null;
  if(!q){h+='<div class="slot e">LIBRE</div>';continue}
  h+=`<div class="slot${t.f?" f":""}"><button class="x" data-x="${q.id}" aria-label="Eliminar">✕</button>${img(q)}<b>${q.n}</b>${tps(q)}${t.f?'<span class="fl">DEBILITADO</span>':""}`+
   (pend===q.id?`<div class="cf">¿Eliminar a ${q.n}?</div><div class="bt"><button class="sm" data-yes="${q.id}">Sí</button><button class="sm" data-no="1">No</button></div>`
   :`<div class="bt"><button class="sm" data-fa="${q.id}" ${t.f?"disabled":""}>Debilitar</button><button class="sm" data-cu="${q.id}" ${t.f?"":"disabled"}>Curar</button></div>`)+'</div>'}
 $("team").innerHTML=h;renderList();
}
$("team").onclick=e=>{const g=k=>{const b=e.target.closest("["+k+"]");return b?+b.getAttribute(k)||1:0};let id;
 if(id=g("data-x")){pend=id;renderTeam()}
 else if(g("data-no")){pend=null;renderTeam()}
 else if(id=g("data-yes")){pend=null;act((d,p)=>{p.team=p.team.filter(t=>t.id!==id)})}
 else if(id=g("data-fa")){act((d,p)=>{const t=p.team.find(t=>t.id===id);if(t)t.f=1})}
 else if(id=g("data-cu")){act((d,p)=>{const t=p.team.find(t=>t.id===id);if(t)t.f=0})}};
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
function renderList(){
 const q=norm($("q").value.trim());if(!q){$("list").innerHTML="";$("msg").textContent="";return}
 const p=me(),full=p.team.length>=6;
 const l=P.filter(x=>norm(x.n).includes(q)).sort((a,b)=>a.id-b.id).slice(0,40);
 $("list").innerHTML=l.map(x=>{const has=p.team.some(t=>t.id===x.id);return `<div class="row">${img(x)}<div><b>${x.n}</b>${tps(x)}</div><button data-add="${x.id}" ${has||full?"disabled":""}>${has?"✓":"Añadir"}</button></div>`}).join("")||'<div class="msg">Sin resultados</div>';
 $("msg").textContent=full?"Equipo lleno: elimina a alguien para añadir otro.":"";
}
$("q").oninput=renderList;
$("list").onclick=e=>{const b=e.target.closest("[data-add]");if(b&&!b.disabled)addPoke(+b.dataset.add)};

/* ---------- cartas de evento ---------- */
const deckHTML='<div class="deck"><i></i><i></i><i></i><div class="cb"></div></div>';
const efaceHTML=c=>{const k=CAT[c[0]];return `<div class="cb"></div><div class="fc${k[3]?" rk":""}" style="--c:${k[1]};--c2:${k[2]}"><div class="hd px">${c[0].toUpperCase()}</div><div class="ic"><svg viewBox="0 0 64 64">${IC[k[0]]}</svg></div><div class="tx">${c[1]}</div><div class="ft px">EVENTO</div></div>`};
const ofaceHTML=o=>`<div class="cb"></div><div class="fc" style="--c:${o.c};--c2:${o.c2}"><div class="hd px">OBJETO</div><div class="ic"><img src="items/${o.img}.png" alt=""></div><div class="tx"><div><b>${o.n}</b><span>${o.d}</span></div></div><div class="ft px">OBJETO</div></div>`;
function bursts(stg){for(let i=0;i<14;i++){const b=document.createElement("i");b.className="burst";const an=Math.random()*6.28,r=110+Math.random()*60;b.style.setProperty("--x",Math.cos(an)*r+"px");b.style.setProperty("--y",Math.sin(an)*r+"px");stg.appendChild(b)}}
function putCard(stg,html,anim){stg.innerHTML="";const d=document.createElement("div");d.className="cd shown"+(anim?" go":"");d.innerHTML=html;stg.appendChild(d);if(anim)bursts(stg)}
const FXL={0:"COBRAR 200 €",1:"IR AL CENTRO POKÉMON",7:"PAGAR 100 € AL BOTE",8:"PERDER UN OBJETO",9:"PERDER UN POKÉMON",11:"COBRAR 100 €",12:"COBRAR 50 €",13:"COBRAR 20 € A CADA JUGADOR",17:"IR A OBJETOS"};
function fillFxp(){const k=($("fxt")||{}).value,q=G.players[k],el=$("fxp");if(!el)return;
 el.innerHTML=q&&q.team.length?q.team.map(t=>`<option value="${t.id}">${byId(t.id).n}${t.f?" (debilitado)":""}</option>`).join(""):'<option value="">Sin Pokémon</option>'}
function eActs(id){
 const i=id%N,a=$("act3");
 if(i in NAMES){a.innerHTML='<button class="g px" data-r="use">USAR AHORA</button><button class="px" data-r="save">GUARDAR EN MOCHILA</button>';return}
 if(i===10){const o=Object.entries(G.players).filter(([k])=>k!==key);
  a.innerHTML=`<div class="fxc"><select id="fxt">${o.map(([k,q])=>`<option value="${esc(k)}">${esc(q.name)} (${q.team.length} Pokémon)</option>`).join("")}</select><select id="fxp"></select><button class="px" data-r="fx">ROBAR POKÉMON</button></div>`;fillFxp();return}
 if(i===14){a.innerHTML='<div class="fxc"><div class="stp"><button data-s="-1">−</button><b id="zn">1</b><button data-s="1">+</button><span>zonas tuyas</span></div><button class="px" data-r="fx" id="fxz">PAGAR 25 €</button></div>';return}
 a.innerHTML=`<button class="px" data-r="fx">${FXL[i]||"HECHO"}</button>`}
// efecto de la carta de evento; devuelve true, un texto informativo o false+mensaje
function applyFx(d,p,i,arg){
 const nm=p.name;
 switch(i){
 case 0:move(d,"bank",key,200);addLog(d,`${nm} cobra 200 € por pasar por la Salida`);return true;
 case 11:move(d,"bank",key,100);addLog(d,`${nm} cobra 100 € del torneo local`);return true;
 case 12:move(d,"bank",key,50);addLog(d,`${nm} encuentra un tesoro: cobra 50 €`);return true;
 case 7:move(d,key,"pot",100);addLog(d,`${nm} pierde 100 € y van al bote`);return true;
 case 13:{const o=Object.keys(d.players).filter(k=>k!==key);o.forEach(k=>{move(d,k,key,20);notice(d,k,`Cumpleaños de ${nm}: le pagas 20 €`)});addLog(d,`Cumpleaños de ${nm}: cobra 20 € a cada jugador`);return true}
 case 14:{const n=Math.max(0,arg|0),t=25*n;move(d,key,"bank",t);addLog(d,`${nm} paga ${t} € de mantenimiento (${n} zonas)`);return true}
 case 8:{if(!p.obag.length){addLog(d,`El Team Rocket intenta robar un objeto a ${nm}, pero no lleva ninguno`);return "No tenías objetos que perder"}
  const id=pick(p.obag);p.obag.splice(p.obag.indexOf(id),1);insRand(d.odeck,id);addLog(d,`El Team Rocket roba ${OB[id].n} a ${nm}`);return `Pierdes: ${OB[id].n}`}
 case 9:{if(!p.team.length){addLog(d,`El Team Rocket intenta robar un Pokémon a ${nm}, pero no tiene`);return "No tenías Pokémon que perder"}
  const t=p.team.splice(Math.floor(Math.random()*p.team.length),1)[0];addLog(d,`El Team Rocket roba ${byId(t.id).n} a ${nm}`);return `Pierdes a ${byId(t.id).n}`}
 case 10:{if(!arg)return false;const v=d.players[arg.k];if(!v||arg.k===key)return false;
  const ix=v.team.findIndex(t=>t.id===arg.id);if(ix<0)return false;
  if(p.team.length>=6)return false;
  const t=v.team.splice(ix,1)[0];p.team.push(t);
  const pn=byId(t.id).n;notice(d,arg.k,`¡${nm} te ha robado a ${pn}!`);addLog(d,`${nm} roba ${pn} a ${v.name}`);return `Has robado a ${pn}`}
 }
 return true}
async function doFx(id){
 const i=id%N;
 if(i===17||i===1){await act((d,q)=>{if(q.ehand!==id)return;q.ehand=null;insRand(d.edeck,id)});$("act3").innerHTML="";$("stage").innerHTML=deckHTML;evMeta("CARTA DEVUELTA AL MAZO");if(i===1)centro();else show(4);return}
 let arg=null;if(i===14)arg=+$("zn").textContent;
 if(i===10){const k=($("fxt")||{}).value,pid=+($("fxp")||{}).value;
  if(!k){toast("No hay otros jugadores");return}
  if(!pid){toast("Ese jugador no tiene Pokémon");return}
  if(me().team.length>=6){toast("Tu equipo está lleno: elimina un Pokémon antes");return}
  arg={k,id:pid}}
 let ok=true,msg=null;
 await act((d,q)=>{ok=true;msg=null;if(q.ehand!==id){ok=false;return}
  const r=applyFx(d,q,i,arg);if(r===false){ok=false;return}if(typeof r==="string")msg=r;
  q.ehand=null;insRand(d.edeck,id)});
 if(!ok){toast("No se pudo aplicar la carta");return}
 $("act3").innerHTML="";$("stage").innerHTML=deckHTML;evMeta("CARTA DEVUELTA AL MAZO");if(msg)toast(msg)}
function evMeta(msg){
 const p=me();if(!p)return;
 $("dk").textContent=msg||("MAZO: "+G.edeck.length+" / "+(N*2-Object.values(G.players).reduce((a,q)=>a+q.ebag.length+(q.ehand!=null?1:0),0)+0));
 $("draw").disabled=p.ehand!=null||!G.edeck.length;
}
function enterEv(){const p=me();
 if(p.ehand!=null){putCard($("stage"),efaceHTML(EV[p.ehand%N]),false);eActs(p.ehand)}else{$("stage").innerHTML=deckHTML;$("act3").innerHTML=""}
 evMeta()}
let drawing=false;
$("draw").onclick=async()=>{
 if(G.turn!==key){toast("Solo puedes robar carta en tu turno");return}if(drawing)return;const p=me();if(p.ehand!=null||!G.edeck.length)return;drawing=true;$("draw").disabled=true;
 let id=null;
 await act((d,q)=>{id=null;if(q.ehand!=null||!d.edeck.length)return;id=d.edeck.pop();q.ehand=id});
 if(id==null){drawing=false;return}
 const c=EV[id%N],stg=$("stage");stg.innerHTML=deckHTML;
 const reveal=()=>{putCard(stg,efaceHTML(c),true);eActs(id);drawing=false;evMeta()};
 if(CAT[c[0]][4]){const o=document.createElement("div");o.className="rkd";o.innerHTML='<img src="rocket-spiral.jpg" alt="">';document.body.appendChild(o);setTimeout(reveal,1500);setTimeout(()=>o.remove(),2700)}else reveal();
};
$("act3").onclick=async e=>{
 const st=e.target.closest("[data-s]");
 if(st){const z=$("zn"),n=Math.max(0,Math.min(20,(+z.textContent)+(+st.dataset.s)));z.textContent=n;$("fxz").textContent="PAGAR "+25*n+" €";return}
 const b=e.target.closest("[data-r]");if(!b)return;const p=me();if(p.ehand==null)return;
 const r=b.dataset.r;
 if(r==="fx"){await doFx(p.ehand);return}
 const save=r==="save";$("act3").innerHTML="";
 await act((d,q)=>{const id=q.ehand;if(id==null)return;q.ehand=null;if(save)q.ebag.push(id);else insRand(d.edeck,id)});
 $("stage").innerHTML=deckHTML;evMeta(save?"GUARDADA EN LA MOCHILA ✓":"CARTA DEVUELTA AL MAZO")};
$("act3").onchange=e=>{if(e.target.id==="fxt")fillFxp()};
function centro(){
 if(G.turn!==key){toast("Solo puedes usar el Centro Pokémon en tu turno");return}
 const pot=G.pot||0;
 modal("CENTRO POKÉMON",`<p>Elige una opción:</p><button data-c="heal">CURAR A TODO MI EQUIPO</button><button data-c="pot" ${pot>0?"":"disabled"} style="${pot>0?"":"opacity:.4"}">COBRAR EL BOTE (${fmt(pot)})</button><button data-c="">CANCELAR</button>`,(b)=>{
  const c=b.dataset.c;if(!c)return true;if(b.disabled)return false;
  act((d,q)=>{if(d.turn!==key)return;if(c==="heal"){q.team.forEach(t=>t.f=0);addLog(d,`${q.name} cura a su equipo en el Centro Pokémon`)}
   else if(d.pot>0){const n=d.pot;move(d,"pot",key,n);addLog(d,`${q.name} cobra el bote en el Centro Pokémon: ${n} €`)}});
  toast(c==="heal"?"Equipo curado":"Has cobrado el bote");return true})}
$("cpk").onclick=centro;
$("shuf").onclick=()=>{if(drawing||me().ehand!=null)return;act(d=>{const u=used(d,"ebag","ehand");d.edeck=shuf(range(N*2).filter(i=>!u.has(i)))});$("stage").innerHTML=deckHTML};

/* ---------- cartas de objeto ---------- */
function obMeta(msg){
 const p=me();if(!p)return;
 $("odk").textContent=msg||("MAZO: "+G.odeck.length+" / "+(M-Object.values(G.players).reduce((a,q)=>a+q.obag.length+(q.ohand!=null?1:0),0)));
 $("odraw").disabled=p.ohand!=null||!G.odeck.length;
}
const oActs=oid=>$("oact3").innerHTML=`<button class="g px" data-r="use">${OB[oid].n==="Pepita de oro"?"VENDER (+150 €)":"USAR AHORA"}</button><button class="px" data-r="save">GUARDAR EN MOCHILA</button>`;
function pickFainted(){return new Promise(res=>{
 const f=me().team.filter(t=>t.f);
 modal("¿A QUÉ POKÉMON CURAS?",f.map(t=>{const q=byId(t.id);return `<button class="pk2" data-p="${q.id}" style="background:#fff"><img src="sprites/${q.id}.webp" alt="" style="width:40px;height:40px"> ${q.n}</button>`}).join("")+'<button data-p="">Cancelar</button>',(b)=>{res(b.dataset.p?+b.dataset.p:null)})})}
// aplica el efecto del objeto y luego lo devuelve al mazo (finalize quita la carta de la mano o de la mochila)
async function useObj(oid,finalize){
 const o=OB[oid],p=me();let arg=null;
 if(o.n==="Poción"){if(!p.team.some(t=>t.f)){toast("No tienes Pokémon debilitados");return false}arg=await pickFainted();if(arg==null)return false}
 if(o.n==="Cura total"&&!p.team.some(t=>t.f)){toast("No tienes Pokémon debilitados");return false}
 let ok=true;
 await act((d,q)=>{ok=true;
  if(o.n==="Poción"){const t=q.team.find(t=>t.id===arg);if(!t){ok=false;return}t.f=0;addLog(d,`${q.name} cura a ${byId(arg).n} con una Poción`)}
  else if(o.n==="Cura total"){q.team.forEach(t=>t.f=0);addLog(d,`${q.name} cura a todo su equipo con Cura total`)}
  else if(o.n==="Pepita de oro"){move(d,"bank",key,150);addLog(d,`${q.name} vende una Pepita de oro por 150 €`)}
  if(!finalize(d,q,oid))ok=false});
 return ok}
function enterOb(){const p=me();
 if(p.ohand!=null){putCard($("ostage"),ofaceHTML(OB[p.ohand]),false);oActs(p.ohand)}else{$("ostage").innerHTML=deckHTML;$("oact3").innerHTML=""}
 obMeta()}
let odrawing=false;
$("odraw").onclick=async()=>{
 if(G.turn!==key){toast("Solo puedes robar carta en tu turno");return}if(odrawing)return;const p=me();if(p.ohand!=null||!G.odeck.length)return;odrawing=true;$("odraw").disabled=true;
 let id=null;
 await act((d,q)=>{id=null;if(q.ohand!=null||!d.odeck.length)return;id=d.odeck.pop();q.ohand=id});
 odrawing=false;if(id==null)return;
 putCard($("ostage"),ofaceHTML(OB[id]),true);oActs(id);obMeta()};
$("oact3").onclick=async e=>{const b=e.target.closest("[data-r]");if(!b)return;const p=me();if(p.ohand==null)return;
 const id=p.ohand,save=b.dataset.r==="save";
 if(save){$("oact3").innerHTML="";
  await act((d,q)=>{if(q.ohand!==id)return;q.ohand=null;q.obag.push(id)});
  $("ostage").innerHTML=deckHTML;obMeta("GUARDADO EN LA MOCHILA ✓");return}
 const done=await useObj(id,(d,q,oid)=>{if(q.ohand!==oid)return false;q.ohand=null;insRand(d.odeck,oid);return true});
 if(done){$("oact3").innerHTML="";$("ostage").innerHTML=deckHTML;obMeta("CARTA DEVUELTA AL MAZO")}};
$("oshuf").onclick=()=>{if(odrawing||me().ohand!=null)return;act(d=>{const u=used(d,"obag","ohand");d.odeck=shuf(range(M).filter(i=>!u.has(i)))});$("ostage").innerHTML=deckHTML};

/* ---------- mochila ---------- */
let pu=null;
/* ---------- gimnasios y liga ---------- */
let gyOpen=null;
const medalImg=i=>`<img class="md" src="badges/${i+1}.png" alt="Medalla ${BD[i]}">`;
function teamHTML(ids){return '<div class="gt">'+ids.map(id=>{const q=byId(id);return `<div class="gp">${img(q)}<b>${q.n}</b>${tps(q)}<small>Rango ${q.r}</small></div>`}).join("")+'</div>'}
function renderGym(){
 const p=me(),md=p.medals||[];
 const row=(k,h,body)=>`<div class="gy${gyOpen===k?" open":""}" data-g="${k}">${h}${gyOpen===k?body:""}</div>`;
 let h=GY.map((g,i)=>row("g"+i,`<div class="gh">${medalImg(g[3])}<div class="gn"><b>${g[0]}</b><small>${g[1]} · ${g[2]}</small></div><span class="gc">${md.includes(g[3])?"✓":"▾"}</span></div>`,teamHTML(g[4]))).join("");
 h+=`<div class="lbl px">LIGA POKÉMON</div><div class="emp">${md.length>=8?"¡Tienes las 8 medallas! Ya puedes retar a la Liga.":"Necesitas las 8 medallas ("+md.length+"/8)."}</div>`;
 h+=LG.map((g,i)=>row("l"+i,`<div class="gh"><img class="tr" src="trainers/${TS[i]}.png" alt="${g[0]}"><div class="gn"><b>${g[0]}</b><small>${g[1]}</small></div><span class="gc">▾</span></div>`,teamHTML(g[2]))).join("");
 $("gyList").innerHTML=h}
$("gyList").onclick=e=>{const b=e.target.closest("[data-g]");if(!b)return;const k=b.dataset.g;gyOpen=gyOpen===k?null:k;renderGym()};
function renderMedals(){
 const md=me().medals||[];
 $("medals").innerHTML=MO.map(i=>{const n=BD[i];return `<button class="mdb${md.includes(i)?" on":""}" data-m="${i}" aria-label="Medalla ${n}">${medalImg(i)}<small>${n}</small></button>`}).join("")}
$("medals").onclick=e=>{const b=e.target.closest("[data-m]");if(!b)return;const i=+b.dataset.m;
 act((d,q)=>{q.medals=q.medals||[];const k=q.medals.indexOf(i);if(k>=0)q.medals.splice(k,1);else{q.medals.push(i);addLog(d,`${q.name} gana la Medalla ${BD[i]}`)}})};
function renderBag(reset){
 if(reset)pu=null;const p=me();renderMoney();renderMedals();
 $("bagList").innerHTML=p.ebag.length?p.ebag.map((id,i)=>{const c=EV[id%N],k=CAT[c[0]];
  return `<div class="it" style="--c:${k[1]};--c2:${k[2]}"><div class="ii"><svg viewBox="0 0 64 64">${IC[k[0]]}</svg></div><div class="tt"><b>${NAMES[id%N]}</b><p>${c[1]}</p></div><button data-u="e${i}">${pu==="e"+i?"¿Seguro?":"Usar"}</button></div>`}).join(""):'<div class="emp">No tienes consumibles guardados.</div>';
 $("objList").innerHTML=p.obag.length?p.obag.map((id,i)=>{const o=OB[id];
  return `<div class="it" style="--c:${o.c};--c2:${o.c2}"><div class="ii"><img src="items/${o.img}.png" alt=""></div><div class="tt"><b>${o.n}</b><p>${o.d}</p></div><button data-u="o${i}">${pu==="o"+i?"¿Seguro?":"Usar"}</button></div>`}).join(""):'<div class="emp">No tienes objetos guardados.</div>';
}
function useItem(e){const b=e.target.closest("[data-u]");if(!b)return;const u=b.dataset.u;
 if(pu!==u){pu=u;renderBag();return}
 pu=null;const i=+u.slice(1);
 if(u[0]==="e")act((d,p)=>{if(i<p.ebag.length)insRand(d.edeck,p.ebag.splice(i,1)[0])});
 else{const oid=me().obag[i];if(oid==null)return;useObj(oid,(d,q,o)=>{const k=q.obag.indexOf(o);if(k<0)return false;q.obag.splice(k,1);insRand(d.odeck,o);return true})}}
$("bagList").onclick=useItem;$("objList").onclick=useItem;
function renderMoney(){
 const p=me();$("bal").textContent=fmt(p.money);$("bal").classList.toggle("neg",p.money<0);
 $("potl").textContent="Bote: "+fmt(G.pot||0);
 const sel=$("dest"),prev=sel.value;
 sel.innerHTML='<option value="bank">Banca</option><option value="pot">Bote</option>'+Object.entries(G.players).filter(([k])=>k!==key).map(([k,q])=>`<option value="${esc(k)}">${esc(q.name)}</option>`).join("");
 if([...sel.options].some(o=>o.value===prev))sel.value=prev;
 $("pn").textContent=Object.keys(G.players).length<2?"Todavía no hay otros jugadores en la partida «"+code.toUpperCase()+"». Deben entrar con ese mismo código.":""
}
const amount=()=>{const n=Math.floor(+$("amt").value);if(!(n>0)){toast("Escribe una cantidad válida");return 0}return n};
$("pay").onclick=()=>{const n=amount();if(!n)return;const to=$("dest").value;
 act((d,q)=>{if(to!=="bank"&&to!=="pot"&&!d.players[to])return;move(d,key,to,n);
  const who=to==="bank"?"la banca":to==="pot"?"el bote":d.players[to].name;addLog(d,`${q.name} paga ${n} € a ${who}`);
  if(to!=="bank"&&to!=="pot")notice(d,to,`${q.name} te ha pagado ${n} €`)});$("amt").value="";toast("Pago realizado")};
$("fromb").onclick=()=>{const n=amount();if(!n)return;act((d,q)=>{move(d,"bank",key,n);addLog(d,`${q.name} cobra ${n} € de la banca`)});$("amt").value="";toast("Cobrado de la banca")};

/* ---------- sesión ---------- */
let unsub=null,confirmNew=false;
let alerting=false;
function onState(d){
 G=d;
 if(!d){act(()=>{});return}
 if(!d.players[key]){
  if(joined){joined=false;leave();modal("AVISO","<p>Has salido de la partida (te han eliminado).</p><button>ACEPTAR</button>",()=>true)}
  else act(()=>{});
  return}
 joined=true;
 if(view==="l"){show(0);return}
 if(view===0)renderMenu();
 if(view===1)renderRes();
 if(view===2)renderTeam();
 if(view===3)evMeta();
 if(view===4)obMeta();
 if(view===5)renderBag();
 if(view===6)renderGym();
 renderMenuCounts();renderTurn();
 const nt=d.notices&&d.notices[key];
 if(nt&&nt.length&&!alerting){alerting=true;
  modal("AVISO",nt.map(t=>`<p>${esc(t)}</p>`).join("")+'<button data-ok="1">ACEPTAR</button>',()=>{act(x=>{x.notices[key]=(x.notices[key]||[]).slice(nt.length)}).then(()=>{alerting=false});return true})}
}
function renderMenuCounts(){const p=me();$("cnt").textContent=`(${p.team.length}/6)`;const n=p.ebag.length+p.obag.length;$("cnt2").textContent=n?`(${n})`:""}
async function join(nm,cd,local){
 joined=false;name=nm.trim();key=name.toLowerCase();code=cd.trim().toLowerCase();
 store=await makeStore(FIREBASE_CONFIG,code,local);
 if(unsub)unsub();unsub=store.sub(onState);
 if(!QP.get("n"))try{localStorage.setItem("ap_name",name);localStorage.setItem("ap_code",code);sessionStorage.setItem("ap_name",name);sessionStorage.setItem("ap_code",code)}catch(e){}
}
const QP=new URLSearchParams(location.search),local=QP.has("local");
$("go").onclick=async()=>{
 const nm=$("nm").value.trim(),cd=$("cd").value.trim();
 if(!nm||!cd||!/^[\wáéíóúñü\s-]+$/i.test(nm)||!/^[\w-]+$/.test(cd)){$("lerr").textContent="Escribe un nombre y un código (solo letras, números o guiones en el código).";return}
 $("lerr").textContent="";$("go").disabled=true;
 try{await join(nm,cd,local)}catch(e){console.error(e);$("lerr").textContent="No se pudo conectar con Firebase. Revisa la conexión.";$("go").disabled=false}
};
function leave(){joined=false;if(unsub)unsub();unsub=null;G=null;try{sessionStorage.removeItem("ap_name")}catch(e){}$("go").disabled=false;show("l")}
$("logout").onclick=leave;
$("newg").onclick=()=>{
 if(!confirmNew){confirmNew=true;$("newg").textContent="¿SEGURO? BORRA TODO";setTimeout(()=>{confirmNew=false;$("newg").textContent="NUEVA PARTIDA"},4000);return}
 confirmNew=false;$("newg").textContent="NUEVA PARTIDA";
 act(d=>{Object.keys(d.players).forEach(k=>{d.players[k]=newPlayer(d.players[k].name)});d.edeck=shuf(range(N*2));d.odeck=shuf(range(M));d.pot=0;d.log=[];d.notices={};d.turn=d.order[0]});toast("Partida reiniciada")};

/* ---------- pantalla completa y fondo ---------- */
(function(){const b=$("fs"),d=document,e=d.documentElement;
const ic=on=>$("fsi").innerHTML=on?'<path d="M7 2v5H2M16 7h-5V2M11 16v-5h5M2 11h5v5"/>':'<path d="M2 7V2h5M11 2h5v5M16 11v5h-5M7 16H2v-5"/>';
const cur=()=>d.fullscreenElement||d.webkitFullscreenElement;
b.onclick=async()=>{try{if(cur()){await(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else{await(e.requestFullscreen||e.webkitRequestFullscreen).call(e)}}catch(x){b.title="Tu navegador no permite pantalla completa aquí";b.style.background="#ffd23f"}};
["fullscreenchange","webkitfullscreenchange"].forEach(n=>d.addEventListener(n,()=>ic(!!cur())));})();
(function(){const c=$("bgb");for(let i=0;i<26;i++){const d=document.createElement("div");d.className="sp";d.style.cssText=`left:${Math.random()*96}%;top:${Math.random()*96}%;animation-duration:${2.5+Math.random()*3.5}s;animation-delay:-${Math.random()*6}s`;c.appendChild(d)}})();

zones();
show("l");
try{const ln=localStorage.getItem("ap_name"),lc=localStorage.getItem("ap_code");if(ln)$("nm").value=ln;if(lc)$("cd").value=lc;
 const n=QP.get("n")||sessionStorage.getItem("ap_name"),c=QP.get("c")||sessionStorage.getItem("ap_code");
 if(n&&c){$("nm").value=n;$("cd").value=c;join(n,c,local).catch(()=>{})}}catch(e){}
