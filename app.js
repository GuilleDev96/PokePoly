import { P } from "./pokes.js?v=1796500203";
import { FIREBASE_CONFIG, START_MONEY } from "./config.js?v=1796500203";
import { makeStore } from "./store.js?v=1796500203";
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
const TT={1:"CAPTURA",2:"EQUIPO",3:"CARTA DE EVENTO",4:"CARTA DE OBJETO",5:"MOCHILA",6:"GIMNASIOS Y LIGA",7:"COMBATE"};
function show(n){
 view=n;scrollTo(0,0);
 ["l",0,1,2,3,4,5,6,7].forEach(i=>$("v"+i).classList.toggle("hid",i!==n));
 $("bar").classList.toggle("hid",n===0||n==="l");$("ttl").textContent=TT[n]||"";
 if(n===1)renderRes();if(n===2)renderTeam();if(n===3)enterEv();if(n===4)enterOb();if(n===5)renderBag(true);if(n===6)renderGym();if(n===7)renderCombat();if(n===0)renderMenu();
 renderTurn();
}
$("back").onclick=()=>show(0);


/* ---------- menú ---------- */
function renderTurn(){
 renderDock();
 const b=$("turnb");
 if(view==="l"||!G||!G.turn||!G.players[G.turn]){b.classList.add("hid");return}
 const mine=G.turn===key;
 b.classList.remove("hid");b.classList.toggle("me",mine);
 $("turnt").textContent=mine?"¡ES TU TURNO!":"TURNO DE "+G.players[G.turn].name.toUpperCase();
 $("pass").classList.toggle("hid",!mine);$("sal").classList.toggle("hid",!mine);$("cen").classList.toggle("hid",!mine);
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
 renderHub();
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
const BALLS={"Poké Ball":1,"Super Ball":2,"Ultra Ball":3};
let ball=null,dd=false;
const ballCount=(p,n)=>p.obag.filter(i=>OB[i].n===n).length;
$("roll").onclick=()=>{if(G.turn!==key){toast("Solo puedes capturar en tu turno");return}const pool=P.filter(p=>p.z===zone&&p.r===rank);last=pool[Math.floor(Math.random()*pool.length)];ball=null;dd=false;renderRes()};
$("leg").onclick=()=>{if(G.turn!==key){toast("Solo puedes capturar en tu turno");return}
 const own=new Set();Object.values(G.players).forEach(q=>q.team.forEach(t=>own.add(t.id)));
 const pool=LEG.filter(l=>!own.has(l.id));if(!pool.length){toast("Todos los legendarios ya tienen dueño");return}
 last=pool[Math.floor(Math.random()*pool.length)];ball=null;dd=false;renderRes();$("res").scrollIntoView({behavior:"smooth",block:"center"})};
function renderRes(){
 if(!last){$("res").innerHTML="";return}
 const p=me(),full=p.team.length>=6,has=p.team.some(t=>t.id===last.id);
 const own=last.leg?Object.values(G.players).find(q=>q!==p&&q.team.some(t=>t.id===last.id)):null;
 if(ball&&!ballCount(p,ball))ball=null;
 const hasDD=p.ebag.some(i=>i%N===16),hasED=!last.leg&&p.ebag.some(i=>i%N===15);if(dd&&!hasDD)dd=false;
 const base=last.leg?5:({1:3,2:4,3:5}[last.r]||5),need=Math.max(2,base-(ball?BALLS[ball]:0));
 const chips=Object.keys(BALLS).map(n=>`<button class="bl${ball===n?" on":""}" data-b="${n}" ${ballCount(p,n)?"":"disabled"}>${n} ×${ballCount(p,n)} (+${BALLS[n]})</button>`).join("");
 $("res").innerHTML=`<div class="say px">¡Un ${last.n.toUpperCase()} salvaje apareció!</div><div class="pk">${img(last)}<div class="info"><h2 class="px">${last.n}</h2>${tps(last)}<span class="rb">${last.leg?"LEGENDARIO":"Rango "+last.r+" · "+last.z}</span></div>
 <div class="need px">NECESITAS ${need} O MÁS</div><div class="chips2">${chips}${hasDD?`<button class="bl${dd?" on":""}" data-dd="1">Dado doble: tira 2 y elige el mejor</button>`:""}${hasED?'<button class="bl" data-ed="1">Encuentro doble: otro Pokémon</button>':""}</div>
 <div class="act"><button class="p" id="cap" ${full||has||own?"disabled":""}>${has?"Ya en el equipo":own?"Ya lo tiene "+esc(own.name):full?"Equipo lleno":"¡CAPTURADO!"}</button><button id="miss">HA FALLADO</button></div></div>`}
function resolveCap(ok){const id=last.id;const bl=ball,d2=dd;
 act((d,q)=>{if(ok&&q.team.length<6&&!q.team.some(t=>t.id===id))q.team.push({id,f:0,w:0});
  if(bl){const k=q.obag.findIndex(i=>OB[i].n===bl);if(k>=0)insRand(d.odeck,q.obag.splice(k,1)[0])}
  if(d2){const k=q.ebag.findIndex(i=>i%N===16);if(k>=0)insRand(d.edeck,q.ebag.splice(k,1)[0])}
  addLog(d,ok?`${q.name} captura a ${byId(id).n}`:`${byId(id).n} se escapa de ${q.name}`)});
 last=null;ball=null;dd=false;renderRes();toast(ok?"¡Capturado!":"Se ha escapado…")}
$("res").onclick=e=>{const b=e.target.closest("button");if(!b||b.disabled)return;
 if(b.dataset.b){ball=ball===b.dataset.b?null:b.dataset.b;renderRes();return}
 if(b.dataset.dd){dd=!dd;renderRes();return}
 if(b.dataset.ed){act((d,q)=>{const k=q.ebag.findIndex(i=>i%N===15);if(k>=0)insRand(d.edeck,q.ebag.splice(k,1)[0])});
  const pool=P.filter(p=>p.z===zone&&p.r===rank);last=pool[Math.floor(Math.random()*pool.length)];ball=null;renderRes();return}
 if(b.id==="cap"){resolveCap(true);return}
 if(b.id==="miss"){resolveCap(false)}};
function addPoke(id){act((d,p)=>{if(p.team.length<6&&!p.team.some(t=>t.id===id))p.team.push({id,f:0,w:0})})}

const EVO={"1":[2],"2":[3],"4":[5],"5":[6],"7":[8],"8":[9],"10":[11],"11":[12],"13":[14],"14":[15],"16":[17],"17":[18],"19":[20],"21":[22],"23":[24],"25":[26],"27":[28],"29":[30],"30":[31],"32":[33],"33":[34],"35":[36],"37":[38],"39":[40],"41":[42],"43":[44],"44":[45],"46":[47],"48":[49],"50":[51],"52":[53],"54":[55],"56":[57],"58":[59],"60":[61],"61":[62],"63":[64],"64":[65],"66":[67],"67":[68],"69":[70],"70":[71],"72":[73],"74":[75],"75":[76],"77":[78],"79":[80],"81":[82],"84":[85],"86":[87],"88":[89],"90":[91],"92":[93],"93":[94],"96":[97],"98":[99],"100":[101],"102":[103],"104":[105],"109":[110],"111":[112],"116":[117],"118":[119],"120":[121],"129":[130],"133":[134,135,136,471],"138":[139],"140":[141],"147":[148],"148":[149],"228":[229],"363":[364],"364":[365]};
const nextEvos=id=>(EVO[id]||[]).filter(i=>byId(i));
const winsNeed=q=>q.r===1?1:q.r===2?2:99;
const canEvo=t=>{const q=byId(t.id);return !!q&&!q.leg&&q.r<3&&nextEvos(t.id).length>0&&(t.w||0)>=winsNeed(q)};
function evolveIn(d,p,id,to){const t=p.team.find(x=>x.id===id);if(!t||!nextEvos(id).includes(to)||p.team.some(x=>x.id===to))return false;
 const a=byId(id),b=byId(to);t.id=to;t.w=0;addLog(d,`${p.name} evoluciona a ${a.n} en ${b.n}`);return true}
function chooseEvo(id){return new Promise(res=>{const o=nextEvos(id),q=byId(id);
 modal("EVOLUCIONAR A "+q.n.toUpperCase(),o.map(i=>{const e=byId(i);return `<button class="pk2" data-e="${i}" style="background:#fff">${img(e)} ${e.n} · Rango ${e.r}</button>`}).join("")+'<button data-e="">Cancelar</button>',b=>{res(b.dataset.e?+b.dataset.e:null)})})}
function evoFx(a,b){const x=byId(a),y=byId(b);const o=document.createElement("div");o.className="evfx";
 o.innerHTML=`<div class="evb"><div class="evt px">¡${x.n.toUpperCase()} ESTÁ EVOLUCIONANDO!</div><div class="evs">${img(x)}${img(y)}</div></div>`;document.body.appendChild(o);
 setTimeout(()=>{const e=o.querySelector(".evt");if(e)e.textContent="¡"+x.n.toUpperCase()+" EVOLUCIONÓ A "+y.n.toUpperCase()+"!"},1400);setTimeout(()=>o.remove(),3400);o.onclick=()=>o.remove()}
// elige un Pokémon que pueda evolucionar (para la Piedra evolutiva)
function pickEvo(){return new Promise(res=>{
 const l=me().team.filter(t=>{const q=byId(t.id);return q&&!q.leg&&nextEvos(t.id).length});
 if(!l.length){toast("Ninguno de tus Pokémon puede evolucionar");res(null);return}
 modal("¿QUÉ POKÉMON EVOLUCIONA?",l.map(t=>{const q=byId(t.id);return `<button class="pk2" data-p="${q.id}" style="background:#fff">${img(q)} ${q.n}</button>`}).join("")+'<button data-p="">Cancelar</button>',async b=>{
  if(!b.dataset.p){res(null);return}const id=+b.dataset.p;const to=await chooseEvo(id);res(to?{id,to}:null)})})}
let ficDel=false;
function openFicha(id){document.querySelectorAll(".mdl.fi").forEach(m=>m.remove());
 const p=me(),t=p.team.find(x=>x.id===id);if(!t)return;const q=byId(id),w=t.w||0,ev=nextEvos(id),need=winsNeed(q),canE=ev.length&&q.r<3&&!q.leg;
 const txt=!canE?"Este Pokémon ya no puede evolucionar.":w>=need?"¡Listo para evolucionar!":`Evoluciona con ${need} victoria${need>1?"s":""}.`;
 const m=modal(q.n.toUpperCase(),`<div class="fch">${img(q)}${tps(q)}<span class="rb">${q.leg?"Legendario":"Rango "+q.r}${t.f?" · DEBILITADO":""}</span></div>
 <div class="wins"><span>Victorias: <b>${canE?w+"/"+need:w}</b></span><span><button data-w="-1">−</button><button data-w="1">+</button></span></div><p>${txt}</p>
 ${canE?`<button data-a="evo" ${w>=need?"":'disabled style="opacity:.4"'}>EVOLUCIONAR</button>`:""}
 <button data-a="${t.f?"cu":"fa"}">${t.f?"CURAR":"DEBILITAR"}</button>
 <button data-a="del" style="background:${ficDel?"#d6352f;color:#fff":"#fff"}">${ficDel?"¿SEGURO? ELIMINAR":"ELIMINAR DEL EQUIPO"}</button><button data-a="">CERRAR</button>`,b=>{
  const re=()=>setTimeout(()=>openFicha(id),180);
  if(b.dataset.w){const dl=+b.dataset.w;act((d,pp)=>{const tt=pp.team.find(x=>x.id===id);if(tt)tt.w=Math.max(0,(tt.w||0)+dl)}).then(re);return false}
  const a=b.dataset.a;if(!a){ficDel=false;return true}
  if(b.disabled)return false;
  if(a==="evo"){ficDel=false;(async()=>{const to=await chooseEvo(id);if(!to)return;let ok=false;await act((d,pp)=>{ok=evolveIn(d,pp,id,to)});if(ok)evoFx(id,to);else toast("No se pudo evolucionar")})();return true}
  if(a==="fa"||a==="cu"){act((d,pp)=>{const tt=pp.team.find(x=>x.id===id);if(tt)tt.f=a==="fa"?1:0}).then(re);return false}
  if(a==="del"){if(!ficDel){ficDel=true;openFicha(id);return false}ficDel=false;act((d,pp)=>{pp.team=pp.team.filter(x=>x.id!==id)});return true}
  return true});
 m.classList.add("fi")}

function payModal(){const o=Object.entries(G.players).filter(([k])=>k!==key);
 modal("DINERO · "+fmt(me().money),`<label>Cantidad (€)</label><input id="qa" type="number" inputmode="numeric" min="1" step="1" placeholder="Ej: 100"><div class="chips"><button data-q="50">50</button><button data-q="100">100</button><button data-q="150">150</button><button data-q="200">200</button><button data-q="300">300</button></div>
 <label>Pagar a</label><select id="qd"><option value="bank">Banca</option><option value="pot">Bote</option>${o.map(([k,q])=>`<option value="${esc(k)}">${esc(q.name)}</option>`).join("")}</select>
 <button data-a="pay" style="background:#4ab14a;color:#fff">PAGAR</button><button data-a="bank">COBRAR DE LA BANCA</button><button data-a="">CERRAR</button>`,b=>{
  if(b.dataset.q){$("qa").value=b.dataset.q;return false}
  const a=b.dataset.a;if(!a)return true;
  const n=Math.floor(+$("qa").value);if(!(n>0)){toast("Escribe una cantidad válida");return false}
  const to=$("qd").value;
  if(a==="pay"){act((d,q)=>{if(to!=="bank"&&to!=="pot"&&!d.players[to])return;move(d,key,to,n);
   const who=to==="bank"?"la banca":to==="pot"?"el bote":d.players[to].name;addLog(d,`${q.name} paga ${n} € a ${who}`);
   if(to!=="bank"&&to!=="pot")notice(d,to,`${q.name} te ha pagado ${n} €`)});toast("Pago realizado")}
  else{act((d,q)=>{move(d,"bank",key,n);addLog(d,`${q.name} cobra ${n} € de la banca`)});toast("Cobrado de la banca")}
  return true})}
function renderDock(){const dk=$("dock");
 if(view==="l"||!G||!me()){dk.classList.add("hid");document.body.classList.remove("hasdock");return}
 dk.classList.remove("hid");document.body.classList.add("hasdock");const p=me();let h="";
 for(let i=0;i<6;i++){const t=p.team[i];if(!t){h+='<span class="tm e"></span>';continue}const q=byId(t.id);
  h+=`<button class="tm${t.f?" f":""}" data-fi="${q.id}" aria-label="${q.n}">${img(q)}${canEvo(t)?'<i class="ev">↑</i>':""}</button>`}
 $("strip").innerHTML=h+`<button id="eur" class="eur">${fmt(p.money)}</button>`;
 [...$("tabs").children].forEach(b=>{b.classList.toggle("on",+b.dataset.v===view||(view===7&&+b.dataset.v===0));if(+b.dataset.v===0)b.textContent=G.combat&&(G.combat.a===key||G.combat.b===key)?"Inicio ⚔":"Inicio"})}
$("strip").onclick=e=>{const f=e.target.closest("[data-fi]");if(f){openFicha(+f.dataset.fi);return}if(e.target.closest("#eur"))payModal()};
$("tabs").onclick=e=>{const b=e.target.closest("[data-v]");if(b)show(+b.dataset.v)};
/* ---------- equipo ---------- */
let pend=null;
function renderTeam(){
 const p=me();let h="";
 for(let i=0;i<6;i++){const t=p.team[i],q=t?byId(t.id):null;
  if(!q){h+='<div class="slot e">LIBRE</div>';continue}
  h+=`<div class="slot${t.f?" f":""}"><button class="x" data-x="${q.id}" aria-label="Eliminar">✕</button>${img(q)}<b>${q.n}</b>${tps(q)}${t.f?'<span class="fl">DEBILITADO</span>':""}`+
   (pend===q.id?`<div class="cf">¿Eliminar a ${q.n}?</div><div class="bt"><button class="sm" data-yes="${q.id}">Sí</button><button class="sm" data-no="1">No</button></div>`
   :`<div class="bt"><button class="sm" data-fa="${q.id}" ${t.f?"disabled":""}>Debilitar</button><button class="sm" data-cu="${q.id}" ${t.f?"":"disabled"}>Curar</button></div><button class="sm fb${canEvo(t)?" ev":""}" data-fi="${q.id}">${canEvo(t)?"EVOLUCIONAR ↑":"FICHA"}</button>`)+'</div>'}
 $("team").innerHTML=h;renderList();
}
$("team").onclick=e=>{const g=k=>{const b=e.target.closest("["+k+"]");return b?+b.getAttribute(k)||1:0};let id;
 if(id=g("data-fi")){openFicha(id)}
 else if(id=g("data-x")){pend=id;renderTeam()}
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
$("cpk").onclick=centro;$("cen").onclick=centro;
$("shuf").onclick=()=>{if(drawing||me().ehand!=null)return;act(d=>{const u=used(d,"ebag","ehand");d.edeck=shuf(range(N*2).filter(i=>!u.has(i)))});$("stage").innerHTML=deckHTML};

/* ---------- cartas de objeto ---------- */
function obMeta(msg){
 const p=me();if(!p)return;
 $("odk").textContent=msg||("MAZO: "+G.odeck.length+" / "+(M-Object.values(G.players).reduce((a,q)=>a+q.obag.length+(q.ohand!=null?1:0),0)));
 $("odraw").disabled=p.ohand!=null||!G.odeck.length;
}
const oActs=oid=>$("oact3").innerHTML=(BALLS[OB[oid].n]?"":`<button class="g px" data-r="use">${OB[oid].n==="Pepita de oro"?"VENDER (+150 €)":"USAR AHORA"}</button>`)+`<button class="px" data-r="save">GUARDAR EN MOCHILA</button>`;
function pickFainted(){return new Promise(res=>{
 const f=me().team.filter(t=>t.f);
 modal("¿A QUÉ POKÉMON CURAS?",f.map(t=>{const q=byId(t.id);return `<button class="pk2" data-p="${q.id}" style="background:#fff"><img src="sprites/${q.id}.webp" alt="" style="width:40px;height:40px"> ${q.n}</button>`}).join("")+'<button data-p="">Cancelar</button>',(b)=>{res(b.dataset.p?+b.dataset.p:null)})})}
// aplica el efecto del objeto y luego lo devuelve al mazo (finalize quita la carta de la mano o de la mochila)
async function useObj(oid,finalize){
 const o=OB[oid],p=me();let arg=null;
 if(BALLS[o.n]){toast("Las balls se usan en la pantalla de Captura");return false}
 if(o.n==="X Ataque"&&p.xa){toast("Ya tienes un X Ataque activo");return false}
 if(o.n==="Piedra evolutiva"){arg=await pickEvo();if(!arg)return false}
 if(o.n==="Poción"){if(!p.team.some(t=>t.f)){toast("No tienes Pokémon debilitados");return false}arg=await pickFainted();if(arg==null)return false}
 if(o.n==="Cura total"&&!p.team.some(t=>t.f)){toast("No tienes Pokémon debilitados");return false}
 let ok=true;
 await act((d,q)=>{ok=true;
  if(o.n==="Poción"){const t=q.team.find(t=>t.id===arg);if(!t){ok=false;return}t.f=0;addLog(d,`${q.name} cura a ${byId(arg).n} con una Poción`)}
  else if(o.n==="Cura total"){q.team.forEach(t=>t.f=0);addLog(d,`${q.name} cura a todo su equipo con Cura total`)}
  else if(o.n==="Piedra evolutiva"){if(!evolveIn(d,q,arg.id,arg.to)){ok=false;return}addLog(d,`${q.name} usa una Piedra evolutiva`)}
  else if(o.n==="X Ataque"){q.xa=1;addLog(d,`${q.name} usa un X Ataque (+1 en su próximo combate)`)}
  else if(o.n==="Pepita de oro"){move(d,"bank",key,150);addLog(d,`${q.name} vende una Pepita de oro por 150 €`)}
  if(!finalize(d,q,oid))ok=false});
 if(ok&&o.n==="Piedra evolutiva")evoFx(arg.id,arg.to);
 if(ok&&o.n==="X Ataque")toast("X Ataque activo: +1 en tu próximo combate");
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


/* ---------- combate ---------- */
const TCH={"Fuego":["Planta","Hielo","Bicho","Acero"],"Agua":["Fuego","Tierra","Roca"],"Planta":["Agua","Tierra","Roca"],"Eléctrico":["Agua","Volador"],"Hielo":["Planta","Tierra","Volador","Dragón"],"Lucha":["Normal","Hielo","Roca","Siniestro","Acero"],"Veneno":["Planta","Hada"],"Tierra":["Fuego","Eléctrico","Veneno","Roca","Acero"],"Volador":["Planta","Lucha","Bicho"],"Psíquico":["Lucha","Veneno"],"Bicho":["Planta","Psíquico","Siniestro"],"Roca":["Fuego","Hielo","Volador","Bicho"],"Fantasma":["Psíquico","Fantasma"],"Dragón":["Dragón"],"Siniestro":["Psíquico","Fantasma"],"Acero":["Hielo","Roca","Hada"],"Hada":["Lucha","Dragón","Siniestro"]};
const eff=(a,b)=>b.reduce((s,t)=>s+(a.some(x=>(TCH[x]||[]).includes(t))?2:0),0);
const rkb=q=>q.leg?3:q.r===2?1:q.r===3?2:0;
const leadTeam=c=>c.kind==="gym"?GY[c.li][4]:LG[c.li][2];
const leadName=c=>c.kind==="gym"?GY[c.li][0]:LG[c.li][0];
const cmbTitle=c=>c.kind==="duel"?`DUELO POR UNA ZONA`:c.kind==="gym"?`GIMNASIO DE ${leadName(c).toUpperCase()}`:`LIGA · ${leadName(c).toUpperCase()} (${c.li+1}/${LG.length})`;
const inCmb=(c,k)=>c&&(c.a===k||c.b===k);
function cmbCalc(d,c){
 const pa=d.players[c.a],pb=c.b?d.players[c.b]:null;
 const A=c.am?byId(c.am):null,B=c.kind==="duel"?(c.bm?byId(c.bm):null):byId(leadTeam(c)[c.bi]);
 if(!A||!B||!pa||(c.kind==="duel"&&!pb))return null;
 const sa={r:rkb(A),t:eff(A.t,B.t),x:pa.xa?1:0},sb={r:rkb(B),t:eff(B.t,A.t),x:pb&&pb.xa?1:0};
 const ta=c.da==null?null:c.da+sa.r+sa.t+sa.x,tb=c.db==null?null:c.db+sb.r+sb.t+sb.x;
 let w=null;if(ta!=null&&tb!=null)w=ta>tb?"a":tb>ta?"b":(c.kind==="duel"?null:"b");
 return {A,B,sa,sb,ta,tb,w,tie:ta!=null&&ta===tb,pa,pb}}
function startFight(kind,i){
 if(G.combat){toast("Ya hay un combate en curso");show(7);return}
 const p=me();if(!p.team.some(t=>!t.f)){toast("No tienes Pokémon sanos");return}
 if(kind==="liga"&&(p.medals||[]).length<8)toast("Aviso: aún no tienes las 8 medallas");
 act((d,q)=>{if(d.combat)return;d.combat={id:Date.now(),kind,a:key,li:kind==="liga"?Math.min(q.lg||0,LG.length-1):+i,bi:0,am:null,da:null,db:null};addLog(d,`${q.name} inicia el combate: ${cmbTitle(d.combat)}`)});show(7)}
function startDuel(){
 if(G.combat){toast("Ya hay un combate en curso");show(7);return}
 const o=Object.entries(G.players).filter(([k,q])=>k!==key);if(!o.length){toast("No hay más jugadores");return}
 if(!me().team.some(t=>!t.f)){toast("No tienes Pokémon sanos");return}
 modal("¿A QUIÉN RETAS?",o.map(([k,q])=>`<button data-k="${esc(k)}" style="background:#fff">${esc(q.name)}</button>`).join("")+'<button data-k="">Cancelar</button>',b=>{
  const k=b.dataset.k;if(!k)return;
  act((d,q)=>{if(d.combat||!d.players[k])return;d.combat={id:Date.now(),kind:"duel",a:key,b:k,am:null,bm:null,da:null,db:null};
   notice(d,k,`${q.name} te ha retado a un duelo por tu zona. Elige tu Pokémon en la pantalla de combate.`);addLog(d,`${q.name} reta a ${d.players[k].name} a un duelo`)});show(7)})}
let cmbSeen=0;
function cmbWatch(d){const c=d.combat;if(!c||c.id===cmbSeen||!inCmb(c,key))return;cmbSeen=c.id;if(view!==7)show(7)}
function renderHub(){
 const c=G.combat,mine=G.turn===key;let h="";
 if(c){const inn=inCmb(c,key),rv=c.b===key&&!c.done;
  h+=`<div class="hubc"><b>⚔ ${rv?esc(G.players[c.a].name)+" te ha retado · ":""}${cmbTitle(c)}</b><button data-open="1">${inn?"ABRIR COMBATE":"VER COMBATE"}</button></div>`}
 h+=`<button class="mi${mine?"":" noturn"}" id="h-duel" style="--c:#d6352f">Retar a un jugador</button><button class="mi" id="h-lead" style="--c:#7a6bd6">Gimnasios y Liga</button>`;
 $("hub").innerHTML=h}
$("hub").onclick=e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.open)show(7);else if(b.id==="h-duel"){if(G.turn!==key){toast("Solo puedes retar en tu turno");return}startDuel()}else if(b.id==="h-lead")show(6)};
function cmbMon(q){return `${img(q)}<div class="nm">${q.n}</div>${tps(q)}`}
function renderCombat(){
 const root=$("cmb"),c=G.combat,p=me();
 if(!c){root.innerHTML=`<div class="emp" style="color:#fff">No hay ningún combate en curso.</div><button class="cm-a y" id="cm-duel">RETAR A UN JUGADOR</button><button class="cm-a g" id="cm-lead">GIMNASIOS Y LIGA</button>`;return}
 const mine=inCmb(c,key),r=cmbCalc(G,c),duel=c.kind==="duel";
 const nameA=G.players[c.a].name,nameB=duel?G.players[c.b].name:leadName(c);
 let h=`<div class="cm-t px">${cmbTitle(c)}</div>`;
 if(c.last&&!c.done)h+=`<div class="cm-last">${esc(c.last)}</div>`;
 if(c.done){h+=`<div class="cm-r">${c.done.lines.map(t=>`<small>${esc(t)}</small>`).join("")}</div><button class="cm-a y" data-x="close">CERRAR</button>`;root.innerHTML=h;return}
 const ready=duel?!!(c.am&&c.bm):!!c.am;
 const ownPick=c.a===key?c.am:c.b===key?c.bm:null;
 const monFor=s=>{ // lo que se ve de cada lado
  if(duel){const id=s==="a"?c.am:c.bm,k=s==="a"?c.a:c.b;if(!id)return `<div class="cm-q">?</div><small>Eligiendo…</small>`;
   if(ready||k===key)return cmbMon(byId(id));return `<div class="cm-q">✔</div><small>Elegido</small>`}
  if(s==="a")return c.am?cmbMon(byId(c.am)):`<div class="cm-q">?</div><small>Eligiendo…</small>`;
  return ready?cmbMon(r.B):`<div class="cm-q">?</div><small>Queda${leadTeam(c).length-c.bi>1?"n":""} ${leadTeam(c).length-c.bi}</small>`};
 const bon=(sd,t)=>ready&&r?`<div class="cm-b"><div><span>Rango</span><span>+${sd.r}</span></div><div><span>Tipo</span><span>+${sd.t}</span></div>${sd.x?'<div><span>X Ataque</span><span>+1</span></div>':""}</div>${t!=null?`<div class="cm-tot">TOTAL<b>${t}</b></div>`:""}`:"";
 const win=r&&r.w;
 h+=`<div class="cm-g"><div class="cm-s${win==="a"?" w":""}"><div class="cm-n">${esc(nameA)}</div>${monFor("a")}${bon(r?r.sa:{},r?r.ta:null)}</div><div class="cm-s${win==="b"?" w":""}"><div class="cm-n">${esc(nameB)}</div>${monFor("b")}${bon(r?r.sb:{},r?r.tb:null)}</div></div>`;
 const canPick=mine&&c.da==null&&c.db==null&&(duel||!ownPick||c.sw);
 if(canPick){const t=p.team;h+=`<div class="cm-d"><b>${ownPick?"CAMBIAR TU POKÉMON":"ELIGE TU POKÉMON"}</b><div class="cm-p">${t.map(x=>{const q=byId(x.id);return `<button data-pk="${q.id}" class="${ownPick===q.id?"on":""}" ${x.f?"disabled":""}>${img(q)}${q.n}</button>`}).join("")}</div></div>`}
 const dice=(s,lbl,cur)=>`<div class="cm-d"><b>${lbl}</b><div class="cm-dg">${range(11).map(i=>`<button data-d="${s}" data-n="${i+2}" class="${cur===i+2?"on":""}">${i+2}</button>`).join("")}</div></div>`;
 if(ready&&mine){
  if(duel){const s=c.a===key?"a":"b";h+=dice(s,"TU TIRADA (suma de los 2 dados)",s==="a"?c.da:c.db)}
  else h+=dice("a","TU TIRADA (2 dados)",c.da)+dice("b","TIRADA DEL LÍDER (2 dados)",c.db)}
 if(r&&r.ta!=null&&r.tb!=null){
  if(r.tie)h+=`<div class="cm-r">EMPATE (${r.ta} - ${r.tb})<small>Repetid la tirada</small></div>${mine?'<button class="cm-a y" data-x="redo">REPETIR TIRADA</button>':""}`;
  else h+=`<div class="cm-r">GANA ${esc(r.w==="a"?nameA:nameB).toUpperCase()}<small>${r.ta} - ${r.tb}${!duel&&r.ta===r.tb?" · el líder gana los empates":""}</small></div>${mine?'<button class="cm-a" data-x="apply">APLICAR RESULTADO</button>':""}`}
 else if(ready&&mine)h+=`<div class="cm-r"><small>Cada uno introduce el total de sus 2 dados y la app suma los bonus.</small></div>`;
 if(mine)h+=`<button class="cm-a g" data-x="cancel">CANCELAR COMBATE</button>`;
 root.innerHTML=h}
$("cmb").onclick=e=>{const b=e.target.closest("button");if(!b||b.disabled)return;
 if(b.id==="cm-duel"){startDuel();return}if(b.id==="cm-lead"){show(6);return}
 if(b.dataset.pk){const id=+b.dataset.pk;act((d)=>{const c=d.combat;if(!c||c.done)return;if(c.a===key)c.am=id;else if(c.b===key)c.bm=id;else return;c.da=c.db=null;c.sw=0});return}
 if(b.dataset.d){const s=b.dataset.d,n=+b.dataset.n;act((d)=>{const c=d.combat;if(!c||c.done)return;const ok=c.kind==="duel"?c[s]===key:c.a===key;if(!ok)return;c["d"+s]=c["d"+s]===n?null:n});return}
 const x=b.dataset.x;
 if(x==="redo"){act(d=>{const c=d.combat;if(c&&!c.done)c.da=c.db=null});return}
 if(x==="cancel"){act((d,q)=>{if(!d.combat||d.combat.done)return;addLog(d,`${q.name} cancela el combate`);d.combat=null});return}
 if(x==="close"){act(d=>{if(d.combat&&d.combat.done)d.combat=null});return}
 if(x==="apply"){act(d=>cmbApply(d))}};
function cmbApply(d){
 const c=d.combat;if(!c||c.done)return;const r=cmbCalc(d,c);if(!r||r.w==null)return;
 const pa=r.pa,pb=r.pb,tm=(p,id)=>p&&p.team.find(t=>t.id===id),lines=[];
 const evn=(p,id)=>{const t=tm(p,id);if(t&&canEvo(t))lines.push(`¡${byId(id).n} de ${p.name} ya puede evolucionar!`)};
 if(c.kind==="duel"){
  const wa=r.w==="a",W=wa?pa:pb,L=wa?pb:pa,wm=wa?c.am:c.bm,lm=wa?c.bm:c.am;
  const t1=tm(W,wm),t2=tm(L,lm);if(t1)t1.w=(t1.w||0)+1;if(t2)t2.f=1;
  lines.push(`${W.name} gana: ${byId(wm).n} derrota a ${byId(lm).n}`);
  lines.push(wa?`${pa.name} se queda con la zona de ${pb.name}: entregad la casilla`:`${pb.name} conserva su zona`);
  lines.push(`${byId(lm).n} de ${L.name} queda debilitado. Termina el turno de ${pa.name}`);
  evn(W,wm);pa.xa=0;pb.xa=0;addLog(d,lines[0]);c.done={lines};return}
 const lm=leadTeam(c)[c.bi],len=leadTeam(c).length;let done=false;pa.xa=0;
 if(r.w==="a"){
  const t1=tm(pa,c.am);if(t1)t1.w=(t1.w||0)+1;
  addLog(d,`${pa.name}: ${byId(c.am).n} derrota a ${byId(lm).n} de ${leadName(c)}`);
  c.bi++;
  if(c.bi>=len){
   if(c.kind==="gym"){const m=GY[c.li][3];pa.medals=pa.medals||[];
    if(!pa.medals.includes(m)){pa.medals.push(m);move(d,"bank",c.a,300);lines.push(`¡${pa.name} gana la Medalla ${BD[m]}! +300 € y su equipo se cura`)}else lines.push(`Vences a ${leadName(c)}. Ya tenías esa medalla y tu equipo se cura`);
    pa.team.forEach(t=>t.f=0);addLog(d,lines[0]);done=true}
   else if(c.li<LG.length-1){pa.lg=c.li+1;lines.push(`¡${pa.name} vence a ${leadName(c)} en la Liga! Su próximo reto será ${LG[c.li+1][0]}, sin curación entre combates. Termina su turno`);addLog(d,lines[0]);done=true}
   else{pa.lg=0;lines.push(`¡${pa.name} vence al Campeón y GANA LA PARTIDA!`);addLog(d,lines[0]);done=true}}
  else c.last=`¡Derrotas a ${byId(lm).n}! ${leadName(c)} saca a su siguiente Pokémon. Puedes cambiar de Pokémon.`;c.sw=1;
  if(done){evn(pa,c.am);c.done={lines}}else{evn(pa,c.am);if(lines.length)c.last+=" "+lines.join(" ");c.da=c.db=null}
  return}
 const t2=tm(pa,c.am);if(t2)t2.f=1;
 if(pa.team.some(t=>!t.f)){addLog(d,`${leadName(c)}: ${byId(lm).n} derrota a ${byId(c.am).n} de ${pa.name}`);c.last=`${byId(c.am).n} queda debilitado. Elige otro Pokémon: ${byId(lm).n} sigue en combate.`;c.am=null;c.da=c.db=null;c.sw=0;return}
 if(c.kind==="liga")pa.lg=0;
 lines.push(`${leadName(c)} gana: ${byId(lm).n} derrota a ${byId(c.am).n}`);
 lines.push(`${byId(c.am).n} queda debilitado y ya no te quedan Pokémon sanos. ${leadName(c)} recupera su equipo y termina tu turno`+(c.kind==="liga"?". En la Liga vuelves al primer combate":""));
 lines.push(`${pa.name} debe curar a algún Pokémon o queda eliminado`);
 addLog(d,lines[0]);c.done={lines}}
/* ---------- mochila ---------- */
let pu=null;
/* ---------- gimnasios y liga ---------- */
let gyOpen=null;
const medalImg=i=>`<img class="md" src="badges/${i+1}.png" alt="Medalla ${BD[i]}">`;
function teamHTML(ids){return '<div class="gt">'+ids.map(id=>{const q=byId(id);return `<div class="gp">${img(q)}<b>${q.n}</b>${tps(q)}<small>Rango ${q.r}</small></div>`}).join("")+'</div>'}
function renderGym(){
 const p=me(),md=p.medals||[];
 const row=(k,h,body)=>`<div class="gy${gyOpen===k?" open":""}" data-g="${k}">${h}${gyOpen===k?body:""}</div>`;
 let h=GY.map((g,i)=>row("g"+i,`<div class="gh">${medalImg(g[3])}<div class="gn"><b>${g[0]}</b><small>${g[1]} · ${g[2]}</small></div><span class="gc">${md.includes(g[3])?"✓":"▾"}</span></div>`,teamHTML(g[4])+`<button class="fight" data-f="gym:${i}">¡COMBATIR CONTRA ${g[0].toUpperCase()}!</button>`)).join("");
 h+=`<div class="lbl px">LIGA POKÉMON</div><div class="emp">${md.length>=8?"¡Tienes las 8 medallas! Ya puedes retar a la Liga.":"Necesitas las 8 medallas ("+md.length+"/8)."}</div>`;
 h+=LG.map((g,i)=>row("l"+i,`<div class="gh"><img class="tr" src="trainers/${TS[i]}.png" alt="${g[0]}"><div class="gn"><b>${g[0]}</b><small>${g[1]}</small></div><span class="gc">▾</span></div>`,teamHTML(g[2])+(i===Math.min(p.lg||0,LG.length-1)?`<button class="fight" data-f="liga:${i}">¡RETAR A ${g[0].toUpperCase()}!</button>`:`<div class="emp">${i<(p.lg||0)?"Ya lo has vencido.":"Se llega a "+g[0]+" venciendo antes a los anteriores."}</div>`))).join("");
 $("gyList").innerHTML=h}
$("gyList").onclick=e=>{const f=e.target.closest("[data-f]");if(f){startFight(...f.dataset.f.split(":"));return}const b=e.target.closest("[data-g]");if(!b)return;const k=b.dataset.g;gyOpen=gyOpen===k?null:k;renderGym()};
function renderMedals(){
 const md=me().medals||[];
 $("medals").innerHTML=MO.map(i=>{const n=BD[i];return `<button class="mdb${md.includes(i)?" on":""}" data-m="${i}" aria-label="Medalla ${n}">${medalImg(i)}<small>${n}</small></button>`}).join("")}
$("medals").onclick=e=>{const b=e.target.closest("[data-m]");if(!b)return;const i=+b.dataset.m;
 act((d,q)=>{q.medals=q.medals||[];const k=q.medals.indexOf(i);if(k>=0)q.medals.splice(k,1);else{q.medals.push(i);addLog(d,`${q.name} gana la Medalla ${BD[i]}`)}})};
function renderBag(reset){
 if(reset)pu=null;const p=me();renderMoney();renderMedals();
 $("bagList").innerHTML=(p.xa?'<div class="emp" style="color:#b3261e;font-weight:800">X Ataque activo: +1 en tu próximo combate</div>':"")+(p.ebag.length?p.ebag.map((id,i)=>{const c=EV[id%N],k=CAT[c[0]];
  return `<div class="it" style="--c:${k[1]};--c2:${k[2]}"><div class="ii"><svg viewBox="0 0 64 64">${IC[k[0]]}</svg></div><div class="tt"><b>${NAMES[id%N]}</b><p>${c[1]}</p></div><button data-u="e${i}">${pu==="e"+i?"¿Seguro?":"Usar"}</button></div>`}).join(""):'<div class="emp">No tienes consumibles guardados.</div>');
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
 if(view===7)renderCombat();
 cmbWatch(d);
 renderMenuCounts();renderTurn();
 const nt=d.notices&&d.notices[key];
 if(nt&&nt.length&&!alerting){alerting=true;
  modal("AVISO",nt.map(t=>`<p>${esc(t)}</p>`).join("")+'<button data-ok="1">ACEPTAR</button>',()=>{act(x=>{x.notices[key]=(x.notices[key]||[]).slice(nt.length)}).then(()=>{alerting=false});return true})}
}
function renderMenuCounts(){}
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
