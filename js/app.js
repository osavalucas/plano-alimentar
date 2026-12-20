'use strict';
{
let SUBS=[],BOOK=[],REC_FIT={};
// =====================================================================
// Utilidades
// =====================================================================
const I={
hoje:'<path d="M12 3v2M12 19v2M5 12H3M21 12h-2M6.3 6.3 4.9 4.9M19.1 19.1l-1.4-1.4M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/><circle cx="12" cy="12" r="4"/>',
cardapio:'<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M8 14h3M8 17h6"/>',
preparo:'<path d="M4 11h16v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM2 11h20M9 7.5c0-1.2 1.2-1.8 1.2-3M14 7.5c0-1.2 1.2-1.8 1.2-3"/>',
compras:'<path d="M3 4h2.2l2.3 11h10.8L20.5 7H6.3"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>',
guia:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M9 8h6"/>',
trocas:'<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
user:'<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
bottle:'<path d="M10 2.5h4M10.5 2.5v3.2c0 .5-.3 1-.7 1.3A4 4 0 0 0 8 10.4V19a2.5 2.5 0 0 0 2.5 2.5h3A2.5 2.5 0 0 0 16 19v-8.6a4 4 0 0 0-1.8-3.4c-.4-.3-.7-.8-.7-1.3V2.5M8 13h8"/>',
check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',back:'<path d="M15 5l-7 7 7 7"/>',chev:'<path d="m9 5 7 7-7 7"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',auto:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor"/>',
dice:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
repeat:'<path d="M17 2.5l3 3-3 3"/><path d="M4 11.5v-1a5 5 0 0 1 5-5h11M7 21.5l-3-3 3-3"/><path d="M20 12.5v1a5 5 0 0 1-5 5H4"/>',
hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-6.5V4a1.5 1.5 0 0 1 3 0v7m0-5.5a1.5 1.5 0 0 1 3 0V12m0-3.5a1.5 1.5 0 0 1 3 0V15a6.5 6.5 0 0 1-6.5 6.5h-1A6.5 6.5 0 0 1 7.3 18L5 14.3a1.5 1.5 0 0 1 2.4-1.8L8 13.5"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
send:'<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
leaf:'<path d="M20 4C10 4 4 9 4 16c0 1.5.4 2.8 1 4 2-5 6-8 11-9-4 2-7.5 5-9 9.5 1 .3 2 .5 3 .5 7 0 10-7 10-17z"/>',
drop:'<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/>',
bowl:'<path d="M3 11h18a9 9 0 0 1-18 0zM8 11c0-3 2-5 4-6M14 11c0-2 1.5-3.5 3-4"/>',
trash:'<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
piggy:'<path d="M5 11a7 6 0 0 1 12-3h2l-.5 3 1.5 1v3l-2 .5-1.5 2.5V20h-3v-1.5H10V20H7v-2.5A6 6 0 0 1 5 11z"/><circle cx="15" cy="11" r=".8" fill="currentColor"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
fire:'<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-1.5-2-1.5-3C7 9.5 6 12 6 15a6 6 0 0 0 6 6z"/>',
snow:'<path d="M12 2.5v19M4 7l16 10M20 7 4 17M9 4.5l3 2 3-2M9 19.5l3-2 3 2"/>',
fridge:'<rect x="5.5" y="2.5" width="13" height="19" rx="2.5"/><path d="M5.5 10h13M9 6v2M9 13v3"/>',
tag:'<path d="M3 12V4.5A1.5 1.5 0 0 1 4.5 3H12l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
play:'<path d="M7 4.5v15l12-7.5z"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
box:'<path d="M3.5 8 12 3.5 20.5 8v8L12 20.5 3.5 16z"/><path d="M3.5 8 12 12.5 20.5 8M12 12.5v8"/>'
};
const ic=(n,c='')=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="${c}" aria-hidden="true">${I[n]||''}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const on=(sel,fn)=>$$(sel).forEach(x=>x.onclick=e=>fn(x,e));
const clone=o=>JSON.parse(JSON.stringify(o));
const nf=(n,d=0)=>n.toLocaleString('pt-BR',{maximumFractionDigits:d});
const brl=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const brl0=v=>'R$ '+Math.round(v).toLocaleString('pt-BR');
const fmtMin=m=>{m=Math.round(m);const h=Math.floor(m/60),r=m%60;return h?`${h}h${r?pad(r):''}`:`${r} min`};
const pad=n=>String(n).padStart(2,'0');
const rnd=n=>Math.floor(Math.random()*n);

// =====================================================================
// Estado (salvo no aparelho)
// =====================================================================
const KEY='meu-plano-alimentar-v1';
let S;
try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
S={theme:'auto',menu:null,prices:{},custom:{},done:{},water:{},bought:{},pantry:{},shopWeek:0,
   kit:{bocas:4,forno:true,air:true,pressao:true},prepFreq:2,prepDone:{},prepRun:{},prepDates:{},bottle:600,...S};
S.kit={bocas:4,forno:true,air:true,pressao:true,...S.kit};
S.plans??={};S.prof??={};
if(!Object.keys(S.plans).length&&!S.planId&&typeof DEFAULT_PLAN!=='undefined'&&DEFAULT_PLAN){S.plans[DEFAULT_PLAN.id]=clone(DEFAULT_PLAN);S.planId=DEFAULT_PLAN.id}
if(typeof DEFAULT_PLAN!=='undefined'&&DEFAULT_PLAN&&S.plans[DEFAULT_PLAN.id]){const b=S.plans[DEFAULT_PLAN.id];b.subs??=clone(DEFAULT_PLAN.subs);b.book??=clone(DEFAULT_PLAN.book);b.prep??=clone(DEFAULT_PLAN.prep);b.batchV??=clone(DEFAULT_PLAN.batchV)}
if(!S.plans[S.planId])S.planId=Object.keys(S.plans)[0]||null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

// =====================================================================
// Datas
// =====================================================================
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const addDays=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return ymd(d)};
const diffDays=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const today=()=>ymd(new Date());
const DOW=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const DOWL=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const MON=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MONL=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const dShort=s=>{const d=parse(s);return `${d.getDate()} ${MON[d.getMonth()]}`};
const dDow=s=>`${DOW[parse(s).getDay()]}, ${dShort(s)}`;
const dLong=s=>{const d=parse(s);return `${DOWL[d.getDay()]}, ${d.getDate()} de ${MONL[d.getMonth()]}`};
const clock=ms=>{const d=new Date(ms);return `${pad(d.getHours())}:${pad(d.getMinutes())}`};

// =====================================================================
// Produtos, quantidades e preços
// =====================================================================
const grp=n=>SUBS.find(g=>g.n===n);
const GSEC={1:'m',2:'h',3:'h',4:'c',5:'m',6:'m',7:'m',8:'l',9:'h',10:'h',11:'m',12:'p',13:'l',14:'m',15:'m'};
function rawOf(g,name){
 const n=name.toLowerCase();
 if(g===5&&/cozid/.test(n)&&/arroz|macarr|quinoa|painço|amaranto/.test(n))return .4;
 if(g===6&&/cozid/.test(n))return .45;
 if(g===4&&!/ovo|presunto|atum sólido|sashimi|clara de ovo past/.test(n)&&/grelhad|assad|cozid|refogad|frit|ensopad|desfiad|moído/.test(n))return 1.35;
 return 1;
}
function prod(id){
 if(P[id])return P[id];
 if(id.startsWith('r:'))return[id.slice(2),'h','g'];
 const m=/^x(\d+)_(\d+)$/.exec(id);
 if(!m)return[id,'m','g'];
 const g=+m[1],it=grp(g)?.it[+m[2]];
 if(!it)return[id,'m','g'];
 let s=GSEC[g];
 if(g===5&&/batata|mandioca|inhame|cará|yacon|mandioquinha/i.test(it[0]))s='h';
 if(g===4&&/ovo/i.test(it[0]))s='o';
 let n=it[0];
 if(rawOf(g,n)!==1)n=n.replace(/\s+(cozid[oa]s?|grelhad[oa]s?|assad[oa]s?(\/grelhad[oa])?|refogad[oa]|frit[oa]|ensopad[oa]|desfiad[oa])\b/gi,'')+' (cru)';
 return[n,s,it[3]==='ml'?'ml':'g'];
}
function fmtQ(q,u){
 if(u==='un'){const n=Math.ceil(q-.01);return `${n} ${n===1?'unidade':'unidades'}`}
 const big=u==='ml'?'L':'kg';
 if(q>=1000)return `${nf(q/1000,q>=10000?1:2)} ${big}`;
 const r=q<20?Math.round(q*2)/2:q<100?Math.round(q):Math.round(q/10)*10;
 return `${nf(r,1)} ${u}`;
}
const packQ=(p,q)=>!p[3]||q<=0?'':`${Math.max(1,Math.ceil(q/p[3]-.08))} × ${p[4]}`;

// --- preços: o usuário escolhe a unidade (kg, unidade, dúzia, litro, embalagem)
const UNITL={kg:'kg',un:'unidade',dz:'dúzia',c30:'cartela c/ 30',L:'litro'};
function unitsFor(id){
 const p=prod(id),w=UW[id],o=[];
 if(p[2]==='g'){o.push('kg');if(w)o.push('un');if(p[3])o.push('pk')}
 else if(p[2]==='un'){if(w)o.push('kg');o.push('un');if(id==='ovos')o.push('dz','c30');else if(p[3])o.push('pk')}
 else{o.push('L');if(p[3]&&p[3]!==1000)o.push('pk')}
 return o;
}
const unitLabel=(id,u)=>u==='pk'?prod(id)[4]:UNITL[u];
function toBase(id,v,u){ // converte para R$ por kg (g), por litro (ml) ou por unidade (un)
 const p=prod(id),w=UW[id]||1;
 switch(u){
  case'kg':return p[2]==='un'?v*w/1000:v;
  case'un':return p[2]==='un'?v:v/w*1000;
  case'dz':return v/12;case'c30':return v/30;case'L':return v;
  case'pk':return p[2]==='un'?v/p[3]:v/p[3]*1000;
 }return v;
}
const fromBase=(id,b,u)=>b/toBase(id,1,u);
function customPrice(g,n){
 n=n.toLowerCase();
 if(g===4){if(/salm|camar|bacalhau|picanha|mignon|polvo|truta|caranguejo|sashimi|cupim|maminha|alcatra|contra/.test(n))return 90;if(/ovo|clara/.test(n))return 18;if(/frango|coração|asa/.test(n))return 20;if(/porco|bisteca|pernil|costela|lombo/.test(n))return 28;if(/sardinha|atum|merluza|pescada|tilápia/.test(n))return 40;return 45}
 if(g===9)return/framboesa|mirtilo|cereja|amora|kiwi|tâmara|damasco|pitanga|nêspera|figo|cupua|mangaba|bacuri/.test(n)?60:10;
 return({1:40,2:20,3:8,5:10,6:12,7:40,8:40,10:30,11:80,12:20,13:45,14:150,15:20})[g]||20;
}
function estBase(id){
 if(PRICE[id]!=null)return PRICE[id];
 if(id.startsWith('r:'))return 12;
 const m=/^x(\d+)_(\d+)$/.exec(id);
 return m?customPrice(+m[1],grp(+m[1])?.it[+m[2]]?.[0]||''):20;
}
function priceInfo(id){
 const s=S.prices[id];
 if(s&&typeof s==='object')return{v:s.v,u:s.u,own:true};
 const u=DU[id]||unitsFor(id)[0];
 if(typeof s==='number')return{v:fromBase(id,s,u),u,own:true}; // formato antigo
 return{v:fromBase(id,estBase(id),u),u,own:false};
}
function priceOf(id){const i=priceInfo(id);return toBase(id,i.v,i.u)}
const costOf=(id,q)=>prod(id)[2]==='un'?q*priceOf(id):q/1000*priceOf(id);
const optCost=o=>o[2].reduce((a,[id,q])=>a+costOf(id,q),0);

// =====================================================================
// Cardápio: seleções, sorteio e modo econômico
// =====================================================================
// plano ativo (editável): refeições, metas e receitas
let PLAN=null,MEALS=[],MM={},MARMITA=new Set(),GOALS={water:3000},ALLREC=[];
function loadPlan(){
 PLAN=S.plans[S.planId]||null;
 MEALS=PLAN?PLAN.meals.slice().sort((a,b)=>toM(a.h)-toM(b.h)):[];
 MM=Object.fromEntries(MEALS.map(m=>[m.id,m]));MARMITA=new Set(MEALS.filter(m=>m.mar).map(m=>m.id));
 GOALS={water:3000,...(PLAN?.goals||{})};
 SUBS=PLAN?.subs||[];BOOK=PLAN?.book||[];
 REC_FIT=Object.fromEntries(BOOK.map((r,i)=>['x'+i,r.fit]).filter(x=>x[1]));
 ALLREC=[...(PLAN?.recipes||[]).map(r=>({...r,cat:'plano'})),...BOOK.map((r,i)=>({...r,id:'x'+i,cat:rcat(r.t)}))];
 planCache=null;
}
const defSel=m=>({v:0,o:m.v[0].s.map(()=>0)});
function menuDates(m){
 if(!m)return[];const out=[];
 for(let i=0;i<m.weeks*7;i++){const d=addDays(m.start,i),w=parse(d).getDay();if(m.weekend||(w>0&&w<6))out.push(d)}
 return out;
}
let DATES=menuDates(S.menu);
const inMenu=d=>DATES.includes(d);
const weekOf=d=>Math.floor(diffDays(S.menu.start,d)/7);
function getSel(d,mid){
 const m=S.menu;let s;
 if(m&&inMenu(d))s=m.mode==='modelo'?m.tpl?.[parse(d).getDay()]?.[mid]:m.days?.[d]?.[mid];
 else s=S.custom[d]?.[mid];
 return s||defSel(MM[mid]);
}
function setSel(d,mid,sel){
 const m=S.menu;
 if(m&&inMenu(d)){
  if(m.mode==='modelo'){const w=parse(d).getDay();(m.tpl[w]??={})[mid]=sel}
  else(m.days[d]??={})[mid]=sel;
 }else(S.custom[d]??={})[mid]=sel;
 save();
}
// alimentos da lista de substituição que já existem na lista de compras do plano
const SUB2P={'Patinho moído refogado':'moida','Acém moído cozido':'moida','Filé de frango grelhado':'frango','Peito de frango desfiado':'frango','Arroz branco cozido':'arroz','Macarrão cozido':'macarrao','Batata inglesa cozida':'batata','Batata doce cozida':'batatad','Mandioca/Aipim cozido':'mandioca','Inhame cozido':'inhame','Lombo de porco assado':'lombo','Sobrecoxa de frango sem pele assada':'sobrecoxa','Sobrecoxa de frango com pele assada':'sobrecoxa','Coxa de frango sem pele grelhada':'coxa','Patinho sem gordura grelhado':'patinho','Filé de tilápia cozido':'peixe','Ovo de galinha cozido':'ovos'};
function customOpt(slot,c){
 if(c.r)return recOpt(slot,c.r);
 const it=grp(c.g).it[c.k];const q=slot.eq[1]*it[2];const pid=SUB2P[it[0]];
 const raw=q*rawOf(c.g,it[0]);
 return[it[0],`${fmtQ(q,it[3])} · equivalente da lista`,[[pid||`x${c.g}_${c.k}`,pid==='ovos'?raw/(UW.ovos||55):raw]],null,c.g];
}
function resolve(meal,sel){
 const v=meal.v[sel.v]||meal.v[0];
 return{v,picks:v.s.map((s,i)=>{const c=sel.o?.[i];const o=c&&typeof c==='object'?customOpt(s,c):(s.o[c|0]||s.o[0]);return{s,o}})};
}
const mealCost=(meal,sel)=>resolve(meal,sel).picks.reduce((a,p)=>a+optCost(p.o),0);
const dayCost=d=>MEALS.reduce((a,m)=>a+mealCost(m,getSel(d,m.id)),0);
const summary=(meal,sel)=>resolve(meal,sel).picks.map(p=>p.o[0]).join(' · ');
const mOpts=()=>S.menu?{eco:!!S.menu.eco,excl:S.menu.excl||[]}:{};
function allowed(s,opts={}){
 let idx=s.o.map((_,i)=>i);
 if(opts.excl?.length){const f=idx.filter(i=>!opts.excl.includes(s.o[i][0]));if(f.length)idx=f}
 if(opts.eco&&idx.length>1){const c=idx.map(i=>optCost(s.o[i]));const mn=Math.min(...c);const f=idx.filter((i,j)=>c[j]<=mn+Math.max(1.5,mn*.6));if(f.length)idx=f}
 return idx;
}
const vMin=v=>v.s.reduce((a,s)=>a+Math.min(...s.o.map(optCost)),0);
function allowedV(meal,opts={}){
 let v=meal.v.map((_,i)=>i);
 if(opts.excl?.length)v=v.filter(i=>i===0||!opts.excl.includes('v:'+meal.v[i].n));
 if(opts.eco){const base=vMin(meal.v[0]);v=v.filter(i=>i===0||vMin(meal.v[i])<=base*1.25+1)}
 return v;
}
const okSel=(meal,sel,opts)=>allowedV(meal,opts).includes(sel.v)&&meal.v[sel.v].s.every((s,i)=>{const c=sel.o[i];return typeof c==='object'||allowed(s,opts).includes(c|0)});
const startSel=(m,opts)=>({v:0,o:m.v[0].s.map(s=>allowed(s,opts)[0])});
function randSel(meal,prev,opts={}){
 const alts=allowedV(meal,opts).filter(i=>i>0);let v=0;
 if(alts.length&&Math.random()<(meal.id==='jantar'?.28:.45)){
  v=alts[rnd(alts.length)];
  if(prev&&prev.v===v&&alts.length>1)v=alts[(alts.indexOf(v)+1)%alts.length];
 }
 const o=meal.v[v].s.map((s,i)=>{
  const idx=allowed(s,opts);if(idx.length<2)return idx[0];
  let k=idx[rnd(idx.length)];
  const pk=prev&&prev.v===v?prev.o[i]:null;
  if(typeof pk==='number'&&k===pk)k=idx[(idx.indexOf(k)+1+rnd(idx.length-1))%idx.length];
  return k;
 });
 return{v,o};
}
function simCost(opts,n=7){
 let t=0;const R=4;
 for(let r=0;r<R;r++){const prev={};for(let i=0;i<n;i++)for(const m of MEALS){const s=randSel(m,prev[m.id],opts);prev[m.id]=s;t+=mealCost(m,s)}}
 return t/R/n;
}
function ecoLeftOut(){
 const out=[];
 for(const m of MEALS){
  const av=allowedV(m,{eco:true});
  m.v.forEach((v,i)=>{if(i>0&&!av.includes(i))out.push(v.n)});
  for(const s of m.v[0].s){const a=allowed(s,{eco:true});s.o.forEach((o,k)=>{if(!a.includes(k))out.push(o[0])})}
 }
 return[...new Set(out)];
}

// =====================================================================
// Preparo: sessões, tarefas e cronograma otimizado
// =====================================================================
const RES={boca:'Fogão',forno:'Forno',pressao:'Pressão',air:'Airfryer',none:'Bancada'};
const fixDate=se=>{const v=S.prepDates?.[se.id];se.auto=se.date;if(v&&v<=se.dates[0]&&v>=addDays(se.dates[0],-6))se.date=v;return se};
function sessions(){return buildSessions().map(fixDate)}
function buildSessions(){
 const m=S.menu;if(!m)return[];
 const f=S.prepFreq,out=[];
 if(f===.5){ // uma sessão a cada 2 semanas
  for(let w=0;w<m.weeks;w+=2){const ds=DATES.filter(d=>{const x=weekOf(d);return x===w||x===w+1});if(ds.length)out.push({id:`${ds[0]}~q`,date:addDays(ds[0],-1),dates:ds})}
  return out;
 }
 for(let w=0;w<m.weeks;w++){
  const wd=DATES.filter(d=>weekOf(d)===w);if(!wd.length)continue;
  const size=Math.ceil(wd.length/f);
  for(let i=0;i<wd.length;i+=size){const ds=wd.slice(i,i+size);out.push({id:`${ds[0]}~${f}`,date:addDays(ds[0],-1),dates:ds})}
 }
 return out;
}
function eqFor(eq){
 const k=S.kit;
 if(eq==='pressao'&&!k.pressao)return['boca',1.8];
 if(eq==='air'&&!k.air)return[k.forno?'forno':'boca',1.2];
 if(eq==='forno'&&!k.forno)return[k.air?'air':'boca',1.1];
 return[eq,1];
}
// fluxo de cozinha profissional: grupos de tarefas e fases
const TG={patinhoCozido:'carne',lombo:'carne',assado:'carne',coxaCozida:'carne',peixe:'carne',musculo:'carne',frangoDesf:'carne',protGen:'carne',
 batata:'veg',pure:'veg',batataAssada:'veg',batatad:'veg',mandioca:'veg',inhame:'veg',vapor:'veg',legCoz:'veg',beterraba:'veg',congelado:'veg',carbGen:'veg',vegGen:'veg',receita:'veg',
 arroz:'grao',arrozcen:'grao',macarrao:'grao',strogonoff:'ativo',moida:'ativo',grelhado:'ativo',salada:'banc',hamb:'banc',pastel:'banc',fricasse:'comp',escond:'comp',ovos:'ovo'};
const BASE_NEED=new Set(['arroz','arrozcen','patinhoCozido','coxaCozida','musculo','frangoDesf','strogonoff','moida','fricasse','lombo','assado','grelhado','hamb']);
const PH={org:'Organizar',base:'Base',carne:'Carnes',grao:'Arroz e massas',veg:'Legumes',ativo:'Fogão',comp:'Montagem',ovo:'Ovos',banc:'Bancada',fin:'Finalizar',pack:'Marmitas'};
const PH_T={carne:'Temperar as carnes e levar ao fogo',grao:'Arroz e massas',veg:'Cortar os legumes e cozinhar',ativo:'No fogão, mexendo',comp:'Montar os pratos',ovo:'Ovos',banc:'Na bancada, enquanto o resto cozinha'};
const PH_HINT={carne:'Comece pelo que demora mais. Depois, lave as mãos e a tábua de carne.',veg:'Corte primeiro o que leva mais tempo para cozinhar, ponha no fogo e siga cortando o resto.',grao:'Arroz e massa usam a água que já está fervendo.',banc:'Feito nos intervalos, sem ocupar o fogão.'};
const CAP={arroz:1000,arrozcen:1000,macarrao:1000,patinhoCozido:2000,musculo:2000,frangoDesf:2000,mandioca:2500,beterraba:2000};
function recTK(id){
 const f=REC_FIT[id],r=ALLREC.find(x=>x.id===id),cold=f.k==='salada'||f.k==='molho';
 const eq=f.e==='none'?'none':f.e;
 return{n:r.t,eq,pr:[8,12],ck:eq==='none'?null:eq==='forno'?[30,5]:eq==='air'?[18,8]:[12,4],fn:eq==='none'?null:[2,0],keep:cold?3:4,frz:cold?0:1,
  how:x=>eq==='none'?[`${r.t} (${x.qs}): lave, corte e monte como na receita do Guia. Guarde o molho à parte e tempere só na hora.`]:
   [`${r.t}: lave e corte os ingredientes (${x.qs}), como na receita do Guia.`,eq==='forno'?'Asse a 200 °C como indica a receita.':eq==='air'?'Leve à airfryer como indica a receita, em levas.':'Cozinhe como indica a receita.','Deixe esfriar destampado.']};
}
// alimento trocado pela lista de substituição -> preparo mais parecido
function genTask(g,n){
 n=n.toLowerCase();
 if(g===4){if(/moíd/.test(n))return'moida';if(/desfiad/.test(n))return'frangoDesf';if(/grelhad|frit/.test(n))return'grelhado';return'protGen'}
 if(g===5){if(/^arroz/.test(n))return'arroz';if(/macarr/.test(n))return'macarrao';if(/batata doce/.test(n))return'batatad';if(/batata inglesa/.test(n))return'batata';if(/mandioca/.test(n))return'mandioca';if(/inhame/.test(n))return'inhame'}
 return GEN_TASK[g];
}
function sessionPlan(se){
 const inst={},marm=[],dayMeals=[];
 const add=(tk,pid,q,use,rid)=>{
  const T=tk==='receita'?recTK(rid):TK[tk];const key=tk==='receita'?'rec|'+rid:tk+(T.byp?'|'+pid:'');
  const x=inst[key]??={key,tk,pid,rid,q:0,n:0,uses:{}};
  x.q+=q;x.n++;x.uses[use]=(x.uses[use]||0)+1;
  return key;
 };
 for(const d of se.dates)for(const meal of MEALS){
  const sel=getSel(d,meal.id);const r=resolve(meal,sel);
  const cost=r.picks.reduce((a,p)=>a+optCost(p.o),0);
  const age=diffDays(se.date,d);
  let fish=false;const keys=[];
  for(const p of r.picks){
   const o=p.o;let map=(PLAN.prep||{})[o[0]];
   if(o[4]&&GEN_TASK[o[4]])map=[[genTask(o[4],o[0]),o[2][0][0]]];
   if(o[3]&&REC_FIT[o[3]]){keys.push(add('receita',null,o[2].reduce((a,it)=>a+(prod(it[0])[2]==='un'?it[1]*(UW[it[0]]||100):it[1]),0),meal.n,o[3]));continue}
   if(!map)continue;
   for(const[tk,pid]of map){
    const q=pid?o[2].filter(it=>it[0]===pid).reduce((a,it)=>a+it[1],0):0;
    keys.push(add(tk,pid||tk,q,meal.n));if(tk==='peixe')fish=true;
   }
  }
  if(MARMITA.has(meal.id)){
   const fresh=sel.v>0&&!(PLAN.batchV||[]).includes(r.v.n);
   const frz=!fresh&&(age>3||(fish&&age>2));
   (fresh?dayMeals:marm).push({d,meal,r,cost,frz,keys});
  }
 }
 const tasks=Object.values(inst).map(x=>{
  const T=x.tk==='receita'?recTK(x.rid):TK[x.tk];const p=x.tk==='receita'?['Receita']:prod(x.pid);
  const isUn=P[x.pid]?.[2]==='un';
  const[eq,mul]=eqFor(T.eq);
  const n=CAP[x.tk]&&x.q>CAP[x.tk]?Math.ceil(x.q/CAP[x.tk]):1;
  const sc=(isUn?x.q/10:x.q/1000)/(eq==='pressao'?n:1);
  const dur=a=>a?Math.max(0,Math.round(a[0]+a[1]*sc)):0;
  const qs=x.q?fmtQ(x.q,isUn?'un':(P[x.pid]?.[2]||'g')).replace(/ unidades?$/,''):'';
  const how=T.how({qs:isUn?Math.ceil(x.q-.01):qs,w:fmtQ(x.q*2,'ml'),pn:p[0]}).slice();
  if(n>1&&how[1])how[1]+=eq==='pressao'?` Faça em ${n} levas.`:` Divida em ${n} panelas.`;
  let grp=TG[x.tk]||'veg';if(grp==='veg'&&T.eq==='none')grp='banc';
  return{...x,T,eq,grp,pr:dur(T.pr),ck:Math.round(dur(T.ck)*mul*(eq==='pressao'?n:1)),fn:dur(T.fn),how,
   name:x.tk==='receita'?T.n:T.byp?(T.n==='No vapor'?`${p[0]} no vapor`:T.n==='Cozido'?`${p[0]} (cozimento)`:p[0]):T.n,
   qty:x.q?fmtQ(x.q,isUn?'un':(P[x.pid]?.[2]||'g')):'',act:!!T.act,after:(T.after||[])};
 });
 const frzBad=[...new Set(marm.filter(x=>x.frz).flatMap(x=>x.keys).map(k=>tasks.find(t=>t.key===k)).filter(t=>t&&t.T.frz===0).map(t=>t.name))];
 const sc=schedule(tasks,{nMarm:marm.length,nFrz:marm.filter(x=>x.frz).length,frzBad,salad:tasks.some(t=>t.tk==='salada'||(t.tk==='receita'&&t.eq==='none'))});
 return{tasks,marm,dayMeals,...sc};
}
function schedule(tasks,ctx){
 const k=S.kit;
 const person=[];
 const res={boca:Array.from({length:Math.max(1,k.bocas)},()=>[]),forno:[[],[]],pressao:[[]],air:[[]]};
 const gap=(iv,t,d)=>{let s=t;for(const[a,b]of[...iv].sort((x,y)=>x[0]-y[0])){if(s+d<=a)break;if(b>s)s=b}return s};
 const best=(units,t,d)=>{let s=1e9,u=null;for(const iv of units){const x=gap(iv,t,d);if(x<s){s=x;u=iv}}return[s,u]};
 const book=(iv,s,d)=>{if(d>0)iv.push([s,s+d])};
 const cards=[];
 // 1. organizar
 const forno=tasks.some(t=>t.eq==='forno'&&t.ck>0);
 const boil=tasks.some(t=>/^(batata|pure|batatad|inhame|macarrao|legCoz|ovos|congelado|carbGen|arroz|arrozcen)$/.test(t.tk));
 const orgD=4+Math.ceil(ctx.nMarm/10);
 book(person,0,orgD);
 cards.push({id:'org',ph:'org',t:0,dur:orgD,title:'Organize a cozinha',lines:[
  ctx.nMarm?`Separe ${ctx.nMarm} potes com tampa, etiquetas e uma caneta.`:'',
  'Use uma tábua só para carne crua e outra para os vegetais.',
  '@forno',
  boil?'Ponha uma panela grande de água para ferver: ela acelera o arroz, as massas e os cozimentos.':'',
  'Deixe uma vasilha na bancada para cascas e restos.'].filter(Boolean)});
 // 2. base aromática
 let t0=orgD;
 const nb=tasks.filter(x=>BASE_NEED.has(x.tk));
 if(nb.length){
  const d=3+2*Math.min(nb.length,6);book(person,t0,d);
  cards.push({id:'base',ph:'base',t:t0,dur:d,title:'Base de temperos',lines:[
   `Descasque e pique de uma vez toda a cebola e o alho que vai usar (${nb.map(x=>x.name.toLowerCase()).join(', ')}).`,
   'Separe em potinhos: um para as carnes e outro para arroz e refogados.',
   'Esprema limões e lave as ervas agora, se for usar.']});
  t0+=d;
  nb.forEach(x=>{x.pr=Math.max(1,x.pr-1);x.how[0]=x.how[0].replace(/^Pique cebola e alho\.\s*/,'Use a cebola e o alho já picados. ')});
 }
 // 3. ordem do chef: carnes (mais demoradas primeiro), grãos, legumes, ovos, montagens, fogão ativo, bancada
 const rank={carne:1,grao:2,veg:3,ovo:4,ativo:5,comp:6,banc:7};
 const pend=[...tasks].sort((a,b)=>rank[a.grp]-rank[b.grp]||(b.ck-a.ck));
 const done={},steps=[];
 const keysPresent=new Set(tasks.map(t=>t.tk));
 const ready=t=>t.after.every(a=>!keysPresent.has(a)||tasks.filter(o=>o.tk===a).every(o=>done[o.key]!=null));
 // acabamentos (desfiar, amassar, fatiar) ficam para depois do bloco de cortes, como faz um chef;
 // só são antecipados quando outra tarefa depende deles ou antes das tarefas de bancada
 const stepOf={},fins=[];
 const bookFin=st=>{const fs=gap(person,st.cookEnd,st.task.fn);book(person,fs,st.task.fn);st.fin={t:fs,dur:st.task.fn,text:st.task.how[2]};done[st.task.key]=fs+st.task.fn;fins.splice(fins.indexOf(st),1)};
 const flush=()=>[...fins].sort((x,y)=>x.cookEnd-y.cookEnd).forEach(bookFin);
 const ready2=t=>t.after.every(a=>!keysPresent.has(a)||tasks.filter(o=>o.tk===a).every(o=>stepOf[o.key]));
 let guard=0;
 while(pend.length&&guard++<500){
  const i=pend.findIndex(ready2);const t=pend.splice(i<0?0:i,1)[0];
  if(t.grp==='banc')flush();
  let s0=BASE_NEED.has(t.tk)?t0:orgD;
  for(const a of t.after)for(const o of tasks)if(o.tk===a&&stepOf[o.key]){const so=stepOf[o.key];if(fins.includes(so))bookFin(so);s0=Math.max(s0,done[o.key])}
  const ps=gap(person,s0,t.pr);book(person,ps,t.pr);let end=ps+t.pr;
  const st={task:t,prep:{t:ps,dur:t.pr,text:t.how[0]}};
  if(t.ck>0&&t.eq!=='none'){
   const groups=[];
   if(t.eq==='pressao')groups.push(res.pressao,res.boca);else groups.push(res[t.eq]);
   if(t.act)groups.push([person]);
   let s=end,ok=false,g2=0,pick=[];
   while(!ok&&g2++<80){ok=true;pick=[];for(const g of groups){const[x,u]=best(g,s,t.ck);if(x>s){s=x;ok=false;break}pick.push(u)}}
   pick.forEach(u=>book(u,s,t.ck));
   st.cook={t:s,dur:t.ck,text:t.how[1],res:t.eq};end=s+t.ck;
  }
  st.cookEnd=end;done[t.key]=end;stepOf[t.key]=st;steps.push(st);
  if(t.fn>0){if(t.act)bookFin(fins[fins.push(st)-1]);else fins.push(st)}
 }
 flush();
 // 4. cartões por fase: tarefas seguidas do mesmo grupo viram um cartão só
 steps.sort((a,b)=>a.prep.t-b.prep.t);
 let cur=null;
 for(const st of steps){
  const big=st.fin&&st.fin.dur>=3;
  const item={task:st.task,prep:st.prep,cook:st.cook,fin:big?null:st.fin};
  const pEnd=st.prep.t+st.prep.dur+(st.task.act&&st.cook?st.cook.dur:0);
  if(cur&&cur.ph===st.task.grp&&st.task.grp!=='ativo'&&st.prep.t<=cur.end+2){cur.items.push(item);cur.end=Math.max(cur.end,pEnd);cur.dur+=st.prep.dur}
  else{cur={id:'ph:'+st.task.key,ph:st.task.grp,t:st.prep.t,end:pEnd,dur:st.prep.dur+(st.task.act&&st.cook?st.cook.dur:0),title:PH_T[st.task.grp],items:[item]};cards.push(cur)}
  if(big)cards.push({id:'fin:'+st.task.key,ph:'fin',t:st.fin.t,dur:st.fin.dur,name:st.task.name,title:'Volte: '+st.task.name,lines:[st.fin.text],sub:true});
 }
 // acabamentos seguidos viram um cartão "Finalizar"
 {const F=cards.filter(c=>c.ph==='fin').sort((a,b)=>a.t-b.t);let g=null;
  for(const c of F){if(g&&c.t<=g.end+2){g.lines.push(c.lines[0]);g.names.push(c.name);g.dur+=c.dur;g.end=c.t+c.dur;cards.splice(cards.indexOf(c),1)}else{g=c;g.end=c.t+c.dur;g.names=[c.name];g.lines=[c.lines[0]]}}
  F.forEach(c=>{if(cards.includes(c)&&c.names.length>1){c.title='Finalizar';c.lines=c.names.map((n,i)=>`${n}: ${c.lines[i]}`)}});}
 const fStart=steps.filter(s=>s.cook?.res==='forno').map(s=>s.cook.t);
 const org=cards.find(c=>c.id==='org');org.lines=org.lines.flatMap(l=>l!=='@forno'?[l]:fStart.length&&Math.min(...fStart)<=25?['Ligue o forno a 200 °C para pré-aquecer.']:[]);
 if(fStart.length&&Math.min(...fStart)>25)cards.push({id:'forno',ph:'note',t:Math.min(...fStart)-12,dur:0,title:'Forno',lines:['Ligue o forno a 200 °C agora para pré-aquecer.'],note:true});
 // 5. resfriar e montar
 const lastCook=Math.max(0,...steps.map(s=>s.cook?s.cook.t+s.cook.dur:0));
 const pEnd=Math.max(0,...person.map(i=>i[1]),...Object.values(done));
 let total=Math.max(pEnd,lastCook);
 if(ctx.nMarm){
  const packT=Math.max(total,lastCook+10);
  if(packT>total)cards.push({id:'cool',ph:'note',t:total,dur:packT-total,title:'Esfriando',lines:['Espalhe o que acabou de sair em assadeiras ou potes rasos. Enquanto esfria, lave a louça.'],note:true});
  const d=Math.round(4+ctx.nMarm*1.2);
  cards.push({id:'pack',ph:'pack',t:packT,dur:d,title:`Montar as ${ctx.nMarm} marmitas`,lines:[
   `Linha de montagem: enfileire os ${ctx.nMarm} potes abertos e coloque um item por vez em todos (carboidrato, proteína e legumes). Pese o primeiro pote e use como referência.`,
   ctx.salad?'Salada fica para a hora de comer: as folhas já higienizadas duram até 5 dias na geladeira. Tomate e cebola, corte na hora.':'',
   'Use potes que vão ao freezer e ao micro-ondas (vidro ou plástico sem BPA).',
   `Tampe ainda morno, etiquete com dia e refeição${ctx.nFrz?`, e leve direto ao freezer os ${ctx.nFrz} potes marcados com floco de neve. O resto vai para a geladeira`:' e leve à geladeira'}. Tudo deve estar refrigerado até 2 horas depois de pronto.`,
   ctx.frzBad.length?`Não congela bem: ${ctx.frzBad.join(', ').toLowerCase()}. Nas marmitas do freezer, prefira arroz, mandioca, batata-doce ou macarrão.`:''].filter(Boolean)});
  total=packT+d;
 }
 // intervalos livres viram dicas (não contam como etapa)
 const iv=[...person].sort((a,b)=>a[0]-b[0]);let last=0;
 for(const[a,b]of iv){if(a-last>=8)cards.push({id:'gap'+last,ph:'note',t:last,dur:a-last,title:`Tempo livre de ${a-last} min`,lines:['Lave a louça usada e limpe a bancada. Cozinha limpa acelera o resto do preparo.'],note:true,gap:true});last=Math.max(last,b)}
 cards.sort((a,b)=>a.t-b.t||(a.note?-1:b.note?1:0));
 cards.forEach(c=>c.chk=!c.note);
 const active=person.reduce((a,[x,y])=>a+(y-x),0);
 return{cards,total,active};
}
let planCache=null;
function allPlans(){
 const key=JSON.stringify([S.menu,S.prepFreq,S.kit,S.prices,S.custom,S.prepDates]);
 if(planCache?.key===key)return planCache.v;
 const v=sessions().map(se=>({se,...sessionPlan(se)}));
 planCache={key,v};return v;
}

// =====================================================================
// Tema, toast e navegação
// =====================================================================
const rootTheme=document.documentElement.getAttribute('data-theme');
const THEME_N={auto:'automático',light:'claro',dark:'escuro'};
function applyTheme(){
 const t=S.theme;
 if(t==='auto'){rootTheme?document.documentElement.setAttribute('data-theme',rootTheme):document.documentElement.removeAttribute('data-theme')}
 else document.documentElement.setAttribute('data-theme',t);
 $('#themeBtn').innerHTML=ic(t==='light'?'sun':t==='dark'?'moon':'auto');
 $('#themeBtn').setAttribute('aria-label',`Tema ${THEME_N[t]}. Toque para mudar`);
}
$('#themeBtn').onclick=()=>{S.theme=({auto:'light',light:'dark',dark:'auto'})[S.theme];save();applyTheme();toast('Tema '+THEME_N[S.theme])};
let tt;
function toast(m,undo){
 const t=$('#toast');t.innerHTML=`<span>${esc(m)}</span>${undo?'<button id="tUndo">Desfazer</button>':''}`;t.classList.add('on');
 if(undo)$('#tUndo').onclick=()=>{undo();t.classList.remove('on')};
 clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),undo?4500:2000);
}
const TABS=[['hoje','Hoje'],['cardapio','Cardápio'],['preparo','Preparo'],['compras','Compras'],['guia','Guia']];
const ROUTE_TAB={precos:'compras',receitas:'guia',trocas:'guia',plano:'guia'};
let route='hoje',tick=null;
function go(){
 if(stack.length)hideSheet();
 clearInterval(tick);tick=null;
 const h=location.hash.slice(1);
 route=TABS.some(t=>t[0]===h)||ROUTE_TAB[h]?h:'hoje';
 if(route==='guia')route='receitas';
 const tab=ROUTE_TAB[route]||route;
 $('#tabs').innerHTML=TABS.map(([k,n])=>`<a href="#${k==='guia'?'receitas':k}" ${k===tab?'aria-current="page"':''}><span class="pill">${ic(k)}</span>${n}</a>`).join('');
 $('#ttl').textContent=TABS.find(t=>t[0]===tab)[1];
 render(true);
}
function render(top){
 const v=$('#view');
 if(!PLAN&&route!=='trocas'&&route!=='receitas')vWelcome();
 else ({hoje:vHoje,cardapio:vCard,preparo:vPreparo,compras:vCompras,precos:vPrecos,receitas:vRec,trocas:vTrocas,plano:vPlano})[route]();
 if(top){window.scrollTo(0,0);v.classList.remove('in');void v.offsetWidth;v.classList.add('in')}
}
window.addEventListener('hashchange',go);
const segNav=(items,cur)=>`<div class="seg seg-nav" role="tablist">${items.map(([k,n])=>`<a role="tab" href="#${k}" aria-selected="${k===cur}">${n}</a>`).join('')}</div>`;

// =====================================================================
// HOJE
// =====================================================================
const toM=h=>{const[a,b]=h.split(':').map(Number);return a*60+b};
function mealRow(d,m,o={}){
 const done=S.done[d]?.[m.id];const sel=getSel(d,m.id);const r=resolve(m,sel);
 return `<div class="meal ${done&&o.check?'done':''}">
  <button class="mb" data-open="${m.id}" data-d="${d}">
   <span class="t">${m.h}</span>
   <span class="b"><span class="n">${m.n}${sel.v>0?`<span class="tag">${esc(r.v.n)}</span>`:''}${sel.rc||sel.o?.some(c=>c?.r)?'<span class="tag rtag">Receita</span>':''}</span><span class="s">${esc(summary(m,sel))}</span></span>
   ${o.price?`<span class="mp">${brl(mealCost(m,sel))}${MARMITA.has(m.id)?'<small>marmita</small>':''}</span>`:''}
  </button>
  ${o.check?`<button class="chk ${done?'on':''}" data-chk="${m.id}" aria-label="${done?'Desmarcar':'Marcar'} ${m.n} como feita">${ic('check')}</button>`:ic('chev','chev')}
 </div>`;
}
function mkFind(dd,id){for(const p of allPlans()){const x=p.marm.find(m=>m.d===dd&&m.meal.id===id);if(x)return x}return null}
function vHoje(){
 const d=today();const now=new Date();const mins=now.getHours()*60+now.getMinutes();
 const done=S.done[d]||{};
 const next=MEALS.filter(m=>m.v[0].s.length).find(m=>!done[m.id]&&toM(m.h)+90>mins)||MEALS.find(m=>!done[m.id]);
 const nDone=MEALS.filter(m=>done[m.id]).length;
 const w=S.water[d]||0;
 const hi=now.getHours();const greet=hi<12?'Bom dia':hi<18?'Boa tarde':'Boa noite';
 let hero;
 if(!MEALS.some(m=>m.v[0].s.length)){hero=`<section class="hero">${ic('leaf','leaf')}<div class="k">${esc(PLAN.name)}</div><h2>Monte as refeições</h2><p style="margin:6px 0 14px;opacity:.85">Seu plano ainda não tem opções. Copie as refeições do plano da nutricionista.</p><div class="row"><a class="btn" href="#plano">${ic('gear')}Editar plano</a></div></section>`}
 else if(next){
  const sel=getSel(d,next.id);const r=resolve(next,sel);
  const dt=toM(next.h)-mins;const hm=S.menu?mkFind(d,next.id):null;
  const when=dt>60?`às ${next.h} · em ${Math.floor(dt/60)}h${dt%60?pad(dt%60):''}`:dt>0?`às ${next.h} · em ${dt} min`:`às ${next.h} · agora`;
  hero=`<section class="hero">${ic('leaf','leaf')}
   <div class="k">Próxima refeição</div><h2>${next.n}</h2><div class="time">${when}${sel.v>0?' · '+esc(r.v.n):''}${hm?` · marmita ${hm.frz?'do freezer':'da geladeira'}`:''}</div>
   <ul>${r.picks.map(p=>`<li><div><b>${esc(p.o[0])}</b> <span>${esc(p.o[1])}</span></div></li>`).join('')}</ul>
   <div class="row"><button class="btn" data-chk="${next.id}">${ic('check')}Feito</button><button class="btn ghost" data-open="${next.id}" data-d="${d}">Ver opções e trocar</button></div>
  </section>`;
 }else hero=`<section class="hero">${ic('leaf','leaf')}<div class="k">Hoje</div><h2>Tudo feito!</h2><p style="margin:6px 0 0;opacity:.8">Você completou as ${MEALS.length} refeições do dia.</p></section>`;
 const plans=S.menu?allPlans():[];
 const ps=plans.find(p=>p.se.date===d)||plans.find(p=>p.se.date===addDays(d,1));
 const mk=(dd,id)=>S.menu?mkFind(dd,id):null;
 const fzT=[...MARMITA].map(id=>mk(addDays(d,1),id)).filter(x=>x&&x.frz);
 const fzH=[...MARMITA].filter(id=>!done[id]).map(id=>mk(d,id)).filter(x=>x&&x.frz);
 $('#view').innerHTML=`
 <p class="greet"><b>${greet}!</b> <span>${dLong(d)}</span></p>
 ${hero}
 <div class="card prog-card" style="margin-top:12px"><div class="secH"><b>${nDone} de ${MEALS.length} refeições</b><span class="sub">${Math.round(nDone/MEALS.length*100)}%</span></div><div class="prog" style="margin-top:10px"><i style="width:${nDone/MEALS.length*100}%"></i></div></div>
 ${fzT.length||fzH.length?`<div class="card link-card frz-card"><span class="lic">${ic('snow')}</span><span style="flex:1"><b>${fzT.length?`Passe para a geladeira: ${fzT.map(x=>x.meal.n.toLowerCase()).join(' e ')} de amanhã`:'Marmita do freezer hoje'}</b><span class="sub" style="display:block">${fzT.length?'Assim descongela até amanhã, sem pressa.':''}${fzH.length?`${fzT.length?' ':''}O ${fzH.map(x=>x.meal.n.toLowerCase()).join(' e o ')} de hoje ${fzH.length>1?'estão':'está'} no freezer: se não descongelou, use a função descongelar do micro-ondas.`:''}</span></span></div>`:''}
 ${ps?`<a class="card link-card" href="#preparo" data-ps="${ps.se.id}"><span class="lic">${ic('preparo')}</span><span style="flex:1"><b>Preparo ${ps.se.date===d?'hoje':'amanhã'}</b><span class="sub" style="display:block">${ps.marm.length} marmitas · cerca de ${fmtMin(ps.total)}</span></span>${ic('chev')}</a>`:''}
 ${S.menu&&inMenu(d)?'':`<div class="note" style="margin-top:12px">Hoje está fora do seu cardápio, então aparecem as opções padrão. Toque numa refeição para trocar, ou monte um cardápio na aba Cardápio.</div>`}
 <h3 class="lbl">Refeições de hoje</h3>
 <div class="list">${MEALS.map(m=>mealRow(d,m,{check:1})).join('')}</div>
 <h3 class="lbl">Água</h3>
 <div class="card"><div class="water"><span class="wic">${ic('drop')}</span><div style="flex:1"><div class="big">${nf(w/1000,2)} L <small>de ${nf(GOALS.water/1000,2)} L</small></div><div class="prog" style="margin-top:8px"><i style="width:${Math.min(100,w/GOALS.water*100)}%"></i></div></div></div>
  <p class="sub wsub">${nf(w/S.bottle,1)} de ${nf(GOALS.water/S.bottle,1)} garrafas de ${S.bottle} ml</p>
  <div class="wbtns"><button class="wbig" data-w="${S.bottle}">${ic('bottle')}<span>+ 1 garrafa<small>${S.bottle} ml</small></span></button><button class="wbig" data-w="${Math.round(S.bottle/2)}">${ic('bottle')}<span>+ ½ garrafa<small>${Math.round(S.bottle/2)} ml</small></span></button></div>
  <div class="wbtns"><button data-w="250">+ 250 ml</button><button data-w="-250" aria-label="Tirar 250 ml">− 250 ml</button><button id="wCfg" class="wcfg" aria-label="Mudar o tamanho da garrafa">${ic('gear')}Garrafa</button></div></div>
 ${GOALS.kcal?`<h3 class="lbl">Seu plano por dia</h3>
 <div class="card"><div class="macros"><div><b>${nf(GOALS.kcal)}</b><span>kcal</span></div><div><b>${GOALS.prot} g</b><span>proteína</span></div><div><b>${GOALS.carb} g</b><span>carboidrato</span></div><div><b>${GOALS.fat} g</b><span>gordura</span></div></div>
 </div>`:''}
 <p class="foot">Seus dados ficam salvos neste aparelho · versão 1.0</p>`;
 on('[data-ps]',x=>{openSess=x.dataset.ps});
 $('#wCfg').onclick=()=>openSheet(bottleSheet);
}
function bottleSheet(){
 const cur=S.bottle;
 return{sub:'Água',title:'Sua garrafa',body:`<p class="sub" style="margin:0 0 12px">Quantos ml cabem na garrafa que você usa? Os botões de garrafa somam esse valor.</p>
  <div class="chips wrap">${[350,500,600,750,1000,1500].map(v=>`<button class="chip" data-bt="${v}" aria-pressed="${v===cur}">${v>=1000?nf(v/1000,1)+' L':v+' ml'}</button>`).join('')}</div>
  <label class="field" style="margin-top:14px"><span class="sub" style="font-weight:600">Ou digite em ml</span><input type="number" inputmode="numeric" id="btv" value="${cur}" min="50" max="3000"></label>
  <button class="btn" id="btOk" style="width:100%;margin-top:16px">${ic('check')}Salvar</button>`,
  bind(){on('#sbdy [data-bt]',x=>{$('#btv').value=x.dataset.bt;$$('#sbdy [data-bt]').forEach(c=>c.setAttribute('aria-pressed',c===x))});
   $('#btOk').onclick=()=>{const v=Math.round(parseFloat($('#btv').value));if(v>=50&&v<=3000){S.bottle=v;save();closeSheet();toast(`Garrafa de ${v} ml salva`)}else toast('Use um valor entre 50 e 3000 ml')}}};
}

// =====================================================================
// CARDÁPIO (assistente + visualização)
// =====================================================================
let cDay=null,builder=null,cView='dia',cWeek=0;
function newBuilder(){
 const d=new Date();const w=d.getDay();const nm=new Date(d);nm.setDate(d.getDate()+((8-w)%7||7));
 return{step:1,start:w===1?today():ymd(nm),weeks:1,weekend:true,mode:'auto',eco:false,excl:[],batch:true};
}
function prefGroups(){
 const set=f=>[...new Set(MEALS.flatMap(m=>m.v.flatMap(v=>v.s).filter(f).flatMap(s=>s.o.map(o=>o[0]))))];
 const G=g=>s=>s.eq?.[0]===g;
 return[['Proteínas',set(G(4))],['Carboidratos',set(s=>s.eq?.[0]===5||s.eq?.[0]===12)],['Legumes',set(G(3))],
  ['Frutas',set(G(9))],['Versões especiais',MEALS.flatMap(m=>m.v.slice(1).map(v=>'v:'+v.n))]].filter(x=>x[1].length);
}
function calHTML(b){
 const dates=menuDates(b);const set=new Set(dates);
 const off=(parse(b.start).getDay()+6)%7;const first=addDays(b.start,-off);const end=addDays(b.start,b.weeks*7-1);
 let cells='';
 for(let d=first;d<=end||(parse(d).getDay()+6)%7!==0;d=addDays(d,1)){
  const inR=d>=b.start&&d<=end;cells+=`<span class="cd ${set.has(d)?'on':inR?'off':'out'}">${parse(d).getDate()}</span>`;
 }
 return `<div class="cal" aria-hidden="true">${['S','T','Q','Q','S','S','D'].map(x=>`<span class="ch">${x}</span>`).join('')}${cells}</div>
  <p class="sub" style="margin:10px 0 0;text-align:center"><b style="color:var(--ink)">${dates.length} dias</b> · ${dShort(dates[0])} a ${dShort(dates[dates.length-1])}</p>`;
}
function vBuilder(){
 const b=builder,N=4;
 const head=(icn,t,s)=>`<div class="wz-top"><div class="dots" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=b.step?'on':''}"></i>`).join('')}</div><span class="sub" style="font-weight:700">Passo ${b.step} de ${N}</span></div>
  <div class="wz-h"><span class="wz-ic">${ic(icn)}</span><div><h2>${t}</h2><p class="sub" style="margin:4px 0 0">${s}</p></div></div>`;
 let body='';
 if(b.step===1){
  body=head('cardapio','Quando?','Escolha o início, quantas semanas e se entra o fim de semana.')+`
  <div class="card stack" style="gap:16px">
   <label class="field"><span>Começa em</span><input type="date" id="bStart" value="${b.start}"></label>
   <div class="field"><span>Duração</span><div class="wkpick">${[1,2,3,4].map(n=>`<button data-wk="${n}" aria-pressed="${b.weeks===n}"><b>${n}</b><span>${n>1?'semanas':'semana'}</span></button>`).join('')}</div></div>
   <button class="sw" role="switch" aria-checked="${b.weekend}" id="bWe"><span><b style="display:block">Incluir sábado e domingo</b><span class="sub">${b.weekend?'Todos os dias da semana':'Só de segunda a sexta'}</span></span><i></i></button>
  </div><div class="card" style="margin-top:12px">${calHTML(b)}</div>`;
 }else if(b.step===2){
  const modes=[['auto','dice','Sortear variado','O app monta tudo, variando as opções todo dia.','Mais rápido'],['modelo','repeat','Semana modelo','Monta uma semana que se repete nas próximas.','Rotina fixa'],['manual','hand','Dia a dia','Começa no padrão e você escolhe cada refeição.','Controle total']];
  body=head('dice','Como montar?','Você pode trocar qualquer refeição depois, em qualquer modo.')+`<div class="stack">${modes.map(([k,i,t,s,tag])=>`<button class="bigopt" data-md="${k}" aria-pressed="${b.mode===k}"><span class="bi">${ic(i)}</span><span style="flex:1"><span class="tag">${tag}</span><b>${t}</b><span class="sub">${s}</span></span><span class="radio"></span></button>`).join('')}</div>
  ${b.mode!=='manual'?`<button class="sw card" role="switch" aria-checked="${b.batch}" id="bBatch" style="margin-top:12px"><span><b style="display:block">Pensado para marmitas</b><span class="sub">${b.batch?'Poucos pratos diferentes em cada sessão de preparo: cozinha mais rápida.':'Máxima variedade: mais pratos diferentes para preparar.'}</span></span><i></i></button>`:''}`;
 }else if(b.step===3){
  const ex={excl:b.excl};const n=b.weekend?7:5;
  const cN=simCost(ex)*n,cE=simCost({...ex,eco:true})*n;const left=ecoLeftOut();
  body=head('piggy','Qual orçamento?','Estimativa de gasto por semana, com os preços da aba Compras.')+`
  <div class="stack">
   <button class="bigopt" data-eco="0" aria-pressed="${!b.eco}"><span class="bi">${ic('leaf')}</span><span style="flex:1"><b>Normal</b><span class="sub">Todas as opções do plano entram no sorteio.</span><span class="price">≈ ${brl0(cN)} <small>por semana</small></span></span><span class="radio"></span></button>
   <button class="bigopt" data-eco="1" aria-pressed="${b.eco}"><span class="bi">${ic('piggy')}</span><span style="flex:1"><span class="tag">Economiza ≈ ${brl0(Math.max(0,cN-cE))} por semana</span><b>Econômico</b><span class="sub">Prioriza as opções mais baratas de cada refeição.</span><span class="price">≈ ${brl0(cE)} <small>por semana</small></span></span><span class="radio"></span></button>
  </div>
  <div class="card" style="margin-top:12px"><b style="font-size:14px">O econômico deixa de fora</b><div class="pills">${left.slice(0,12).map(x=>`<span>${esc(x)}</span>`).join('')}${left.length>12?`<span class="more">+ ${left.length-12} outros</span>`:''}</div><p class="sub" style="margin:10px 0 0;font-size:13px">Você ainda pode escolher esses itens manualmente quando quiser.</p></div>`;
 }else{
  body=head('hand','O que entra?','Desmarque o que você não quer. O sorteio evita esses itens.')+prefGroups().map(([t,L])=>`<h3 class="lbl">${t}</h3><div class="pref">${L.map(x=>{const off=b.excl.includes(x);return `<button data-ex="${esc(x)}" aria-pressed="${!off}">${off?'':ic('check')}${esc(x.replace(/^v:/,''))}</button>`}).join('')}</div>`).join('')+
  `<div class="card" style="margin-top:16px"><b>Resumo</b><p class="sub" style="margin:6px 0 0">${menuDates(b).length} dias a partir de ${dShort(b.start)} · ${({auto:'sorteado',modelo:'semana modelo',manual:'dia a dia'})[b.mode]} · ${b.eco?'econômico':'orçamento normal'}${b.batch&&b.mode!=='manual'?' · pensado para marmitas':''}${b.excl.length?` · ${b.excl.length} ${b.excl.length>1?'itens evitados':'item evitado'}`:''}</p></div>`;
 }
 $('#view').innerHTML=`<div class="wz">${body}
  <div class="wz-nav">${b.step>1?`<button class="btn line" id="bPrev">${ic('back')}Voltar</button>`:S.menu?'<button class="btn line" id="bCancel">Cancelar</button>':''}<button class="btn" id="bNext">${b.step<N?'Continuar':ic('check')+'Criar cardápio'}</button></div></div>`;
 const re=()=>{const y=window.scrollY;vBuilder();window.scrollTo(0,y)};
 if($('#bStart'))$('#bStart').onchange=e=>{if(e.target.value){b.start=e.target.value;re()}};
 on('[data-wk]',x=>{b.weeks=+x.dataset.wk;re()});
 if($('#bWe'))$('#bWe').onclick=()=>{b.weekend=!b.weekend;re()};
 on('[data-md]',x=>{b.mode=x.dataset.md;re()});
 if($('#bBatch'))$('#bBatch').onclick=()=>{b.batch=!b.batch;re()};
 on('[data-eco]',x=>{b.eco=x.dataset.eco==='1';re()});
 on('[data-ex]',x=>{const k=x.dataset.ex;b.excl=b.excl.includes(k)?b.excl.filter(y=>y!==k):[...b.excl,k];re()});
 if($('#bPrev'))$('#bPrev').onclick=()=>{b.step--;render(true)};
 if($('#bCancel'))$('#bCancel').onclick=()=>{builder=null;render(true)};
 $('#bNext').onclick=()=>{if(b.step<N){b.step++;render(true)}else createMenu(b)};
}
function mainOf(m,sel){
 const r=resolve(m,sel);
 if(sel.v>0)return[r.v.n,''];
 const f=n=>r.picks.find(p=>p.s.n===n);const pr=f('Proteína'),cb=f('Carboidrato');
 if(pr)return[pr.o[0],cb?cb.o[0]:''];
 const x=r.picks.find(p=>p.s.o.length>1)||r.picks[0];
 return[x.o[0],r.picks.filter(p=>p!==x).map(p=>p.o[0]).slice(0,2).join(', ')];
}
function vCard(){
 const m=S.menu;
 if(!m||builder){builder||=newBuilder();vBuilder();return}
 const isT=m.mode==='modelo';
 const list=isT?DATES.filter((d,i)=>DATES.findIndex(x=>parse(x).getDay()===parse(d).getDay())===i):DATES;
 if(!cDay||!DATES.includes(cDay))cDay=DATES.includes(today())?today():DATES[0];
 if(isT&&!list.includes(cDay))cDay=list.find(d=>parse(d).getDay()===parse(cDay).getDay())||list[0];
 const t=today();
 const modeTxt={auto:'Sorteado',modelo:'Semana modelo',manual:'Dia a dia'}[m.mode];
 const wk=list.slice(0,isT?list.length:Math.min(list.length,m.weekend?7:5));
 const weekCost=wk.reduce((a,d)=>a+dayCost(d),0);
 const mar=wk.flatMap(d=>MEALS.filter(x=>MARMITA.has(x.id)).map(x=>mealCost(x,getSel(d,x.id))));
 const avgM=mar.reduce((a,b)=>a+b,0)/(mar.length||1);
 let html=`<div class="card mhead">
  <div class="secH" style="gap:12px;align-items:flex-start"><div><b style="font-size:18px">${dShort(DATES[0])} – ${dShort(DATES[DATES.length-1])}</b><div class="tagrow"><span class="tag">${modeTxt}</span><span class="tag">${m.weeks} ${m.weeks>1?'semanas':'semana'}</span><span class="tag">${m.weekend?'Com':'Sem'} fim de semana</span>${m.eco?'<span class="tag">Econômico</span>':''}</div></div><button class="ib" id="cNew" aria-label="Apagar e criar novo cardápio">${ic('trash')}</button></div>
  <div class="kpi kpi3"><div><b>${brl0(weekCost)}</b><span>por semana</span></div><div><b>${brl(avgM)}</b><span>por marmita, em média</span></div><div><b>${DATES.length}</b><span>dias</span></div></div>
  <button class="sw" role="switch" aria-checked="${!!m.eco}" id="cEco" style="margin-top:6px"><span><b style="display:block">Modo econômico</b><span class="sub">${m.eco?'Opções mais baratas no sorteio':'Ligue para trocar as opções caras'}</span></span><i></i></button>
  <div class="tools" style="margin-top:12px"><a class="btn" href="#preparo">${ic('preparo')}Preparo</a><a class="btn ghost" href="#compras">${ic('compras')}Compras</a></div></div>
 ${isT?'<div class="note" style="margin-top:12px">Semana modelo: o que você muda num dia vale para esse dia da semana em todas as semanas.</div>':''}
 <div class="seg" style="margin:16px 0 4px"><button data-cv="dia" aria-pressed="${cView==='dia'}">Por dia</button><button data-cv="semana" aria-pressed="${cView==='semana'}">Semana inteira</button></div>`;
 if(cView==='dia'){
  let strip='',lastW=-1;
  list.forEach(d=>{const wi=weekOf(d);
   if(!isT&&m.weeks>1&&wi!==lastW){strip+=`<span class="wk">Semana ${wi+1}</span>`;lastW=wi}
   strip+=`<button class="day ${d===t&&!isT?'today':''}" data-day="${d}" aria-pressed="${d===cDay}" aria-label="${dLong(d)}"><small>${DOW[parse(d).getDay()]}</small><b>${isT?DOW[parse(d).getDay()].slice(0,1):parse(d).getDate()}</b></button>`});
  html+=`<div class="chips" style="padding-top:10px;padding-bottom:8px">${strip}</div>
  <div class="secH" style="margin:14px 4px 8px"><b style="font-size:15px">${isT?DOWL[parse(cDay).getDay()]+' (toda semana)':dLong(cDay)}</b><span class="sub">Dia: <b style="color:var(--ink)">${brl(dayCost(cDay))}</b></span></div>
  <div class="list">${MEALS.map(x=>mealRow(cDay,x,{price:1})).join('')}</div>
  <div class="tools" style="margin-top:12px"><button class="btn ghost" id="cRnd">${ic('dice')}Sortear este dia</button></div>`;
 }else{
  const nW=isT?1:m.weeks;if(cWeek>=nW)cWeek=0;
  const wd=isT?list:list.filter(d=>weekOf(d)===cWeek);
  html+=`${nW>1?`<div class="chips" style="margin-top:10px">${Array.from({length:nW},(_,i)=>`<button class="chip" data-cw="${i}" aria-pressed="${cWeek===i}">Semana ${i+1}</button>`).join('')}</div>`:''}
  <p class="sub" style="margin:10px 4px">Deslize para o lado e toque em qualquer refeição para trocar.</p>
  <div class="wgrid" style="--n:${wd.length}"><span class="wc0"></span>${wd.map(d=>`<span class="wh ${d===t&&!isT?'today':''}"><small>${DOW[parse(d).getDay()]}</small>${isT?'':`<b>${parse(d).getDate()}</b>`}</span>`).join('')}
  ${MEALS.map(x=>`<span class="wc0"><b>${x.n}</b><small>${x.h}</small></span>${wd.map(d=>{const sel=getSel(d,x.id);const[a,b2]=mainOf(x,sel);return `<button class="wcell ${sel.v>0?'alt':''}" data-open="${x.id}" data-d="${d}"><b>${esc(a)}</b>${b2?`<small>${esc(b2)}</small>`:''}${MARMITA.has(x.id)?`<em>${brl(mealCost(x,sel))}</em>`:''}</button>`}).join('')}`).join('')}
  <span class="wc0"><b>Total do dia</b></span>${wd.map(d=>`<span class="wcost">${brl0(dayCost(d))}</span>`).join('')}</div>`;
 }
 $('#view').innerHTML=html;
 on('[data-day]',x=>{cDay=x.dataset.day;render()});
 on('[data-cv]',x=>{cView=x.dataset.cv;render()});
 on('[data-cw]',x=>{cWeek=+x.dataset.cw;render()});
 const sd=$('[data-day][aria-pressed=true]');if(sd)sd.scrollIntoView({inline:'center',block:'nearest'});
 $('#cNew').onclick=()=>openConfirm('Começar um novo cardápio?','O cardápio atual, o progresso dos preparos e as marcações da lista de compras serão apagados.','Apagar e criar novo',()=>{builder=newBuilder();S.menu=null;S.bought={};S.prepDone={};S.prepRun={};DATES=[];save();render(true)});
 if($('#cRnd'))$('#cRnd').onclick=()=>{const before=MEALS.map(x=>clone(getSel(cDay,x.id)));const pd=addDays(cDay,-1);MEALS.forEach(x=>setSel(cDay,x.id,randSel(x,getSel(pd,x.id),mOpts())));render();toast('Dia sorteado',()=>{MEALS.forEach((x,i)=>setSel(cDay,x.id,before[i]));render()})};
 $('#cEco').onclick=()=>{
  m.eco=!m.eco;let n=0;
  if(m.eco){const o=mOpts();const fix=obj=>{for(const k in obj){const day=obj[k];for(const x of MEALS){const s=day[x.id]||defSel(x);if(!okSel(x,s,o)){day[x.id]=randSel(x,null,o);n++}}}};
   if(isT){list.forEach(d=>{m.tpl[parse(d).getDay()]??={}});fix(m.tpl)}else{DATES.forEach(d=>{m.days[d]??={}});fix(m.days)}}
  save();render();toast(m.eco?(n?`Modo econômico: ${n} ${n>1?'refeições trocadas':'refeição trocada'}`:'Modo econômico ligado'):'Modo econômico desligado');
 };
}
function createMenu(b){
 const m={start:b.start,weeks:b.weeks,weekend:b.weekend,mode:b.mode,eco:b.eco,excl:b.excl,batch:b.batch,days:{},tpl:{}};
 S.menu=m;DATES=menuDates(m);S.bought={};S.shopWeek=0;S.prepDone={};S.prepRun={};
 const o=mOpts();const prev={};
 const gen=()=>{const r={};MEALS.forEach(x=>{const s=randSel(x,prev[x.id],o);r[x.id]=s;prev[x.id]=s});return r};
 if(b.mode==='modelo'){for(const d of DATES.slice(0,7)){const w=parse(d).getDay();if(!m.tpl[w])m.tpl[w]=gen()}}
 else if(b.mode==='auto'){for(const d of DATES)m.days[d]=gen()}
 else{for(const d of DATES){m.days[d]={};MEALS.forEach(x=>m.days[d][x.id]=startSel(x,o))}}
 if(b.batch&&b.mode!=='manual')sessions().forEach(se=>applySels(simplifyMap(se)));
 builder=null;cDay=null;cView='dia';planCache=null;save();render(true);toast('Cardápio criado');
}

// =====================================================================
// PREPARO
// =====================================================================
// simplifica as marmitas de uma sessão: no máximo 2 opções por parte (alternando)
function simplifyMap(se){
 const o=mOpts(),out={};
 const meals=MEALS.filter(m=>MARMITA.has(m.id));
 const key=n=>n.toLowerCase().split(/[ ,]/)[0];
 const cat=n=>/^Legumes/.test(n)?'Legumes':n;
 const freq={};
 for(const d of se.dates)for(const m of meals){const sel=getSel(d,m.id);if(sel.v)continue;resolve(m,sel).picks.forEach(p=>{if(p.s.o.length>1){const f=(freq[cat(p.s.n)]??={});f[key(p.o[0])]=(f[key(p.o[0])]||0)+1}})}
 const chosen={};
 for(const c of ['Carboidrato','Proteína','Legumes']){
  const cand={};
  for(const m of meals)for(const s of m.v[0].s)if(cat(s.n)===c)for(const i of allowed(s,o)){const k=key(s.o[i][0]);(cand[k]??={n:0,meals:new Set()}).meals.add(m.id)}
  chosen[c]=Object.entries(cand).map(([k,v])=>[k,(freq[c]?.[k]||0)+v.meals.size*1.5+Math.random()]).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>x[0]);
 }
 const pick={};
 for(const m of meals)pick[m.id]=m.v[0].s.map(s=>{
  if(s.o.length<2)return[0];
  const al=allowed(s,o);const ch=chosen[cat(s.n)]||[];
  const L=ch.map(k=>al.find(i=>key(s.o[i][0])===k)).filter(i=>i!=null);
  return L.length?L:al.slice(0,1);
 });
 se.dates.forEach((d,i)=>{for(const m of meals){const sel=getSel(d,m.id);if(sel.v||sel.rc)continue;const n={v:0,o:pick[m.id].map((L,j)=>sel.o[j]&&typeof sel.o[j]==='object'?sel.o[j]:L[(i+(m.id==='jantar'?1:0))%L.length])};if(sel.rc)n.rc=sel.rc;(out[d]??={})[m.id]=n}});
 return out;
}
function withSels(map,fn){
 const bk=clone({menu:S.menu,custom:S.custom});
 for(const d in map)for(const k in map[d])setSel(d,k,map[d][k]);
 const r=fn();S.menu=bk.menu;S.custom=bk.custom;save();return r;
}
function applySels(map){const before={};for(const d in map)for(const k in map[d]){(before[d]??={})[k]=clone(getSel(d,k));setSel(d,k,map[d][k])}return before}

let openSess=null,sessTab='passos';
function vPreparo(){
 if(!S.menu){$('#view').innerHTML=empty('preparo','Monte um cardápio primeiro','Com o cardápio pronto, o app organiza as sessões de cozinha: a ordem mais rápida para preparar tudo, o tempo de cada sessão e o que vai para o freezer.','#cardapio','Montar cardápio');return}
 const plans=allPlans();
 if(openSess){const p=plans.find(x=>x.se.id===openSess);if(p)return vSession(p);openSess=null}
 const total=plans.reduce((a,p)=>a+p.total,0);
 const nM=plans.reduce((a,p)=>a+p.marm.length,0);
 const cM=plans.reduce((a,p)=>a+p.marm.reduce((b,x)=>b+x.cost,0),0);
 const k=S.kit;
 $('#view').innerHTML=`
 <section class="hero hero-sm">${ic('preparo','leaf')}
  <div class="k">Tempo total de preparo do cardápio</div><h2>${fmtMin(total)}</h2>
  <div class="hstats"><span><b>${plans.length}</b> ${plans.length>1?'sessões':'sessão'}</span><span><b>${nM}</b> marmitas</span><span><b>${brl(nM?cM/nM:0)}</b> por marmita</span></div>
 </section>
 <h3 class="lbl">Com que frequência você quer cozinhar?</h3>
 <div class="seg seg4">${[[.5,'A cada 2 semanas'],[1,'1× na semana'],[2,'2× na semana'],[3,'3× na semana']].map(([n,t])=>`<button data-fq="${n}" aria-pressed="${S.prepFreq===n}">${t}</button>`).join('')}</div>
 <p class="sub" style="margin:8px 4px 0;font-size:13.5px">${S.prepFreq===.5?'Uma sessão grande a cada 2 semanas: as marmitas a partir do 4º dia vão para o freezer. Reserve espaço para cerca de 20 potes congelados.':S.prepFreq===1?'Uma sessão longa: as marmitas a partir do 4º dia vão para o freezer.':S.prepFreq===2?'Equilíbrio entre tempo na cozinha e comida fresca: quase tudo fica na geladeira.':'Sessões curtas e comida sempre fresca.'}</p>
 <button class="card link-card" id="kitBtn" style="margin-top:12px;width:100%"><span class="lic">${ic('gear')}</span><span style="flex:1;text-align:left"><b>Sua cozinha</b><span class="sub" style="display:block">${k.bocas} bocas${k.forno?' · forno':''}${k.pressao?' · panela de pressão':''}${k.air?' · airfryer':''}</span></span>${ic('chev')}</button>
 ${(()=>{let map={};plans.forEach(p=>Object.assign(map,simplifyMap(p.se)));const t2=withSels(map,()=>sessions().reduce((a,se)=>a+sessionPlan(se).total,0));window.__sm=map;return t2<total-15?`<button class="card link-card simp" id="allSimp"><span class="lic">${ic('dice')}</span><span style="flex:1;text-align:left"><b>Simplificar todos os preparos</b><span class="sub" style="display:block">Menos pratos diferentes por sessão: de ${fmtMin(total)} para cerca de ${fmtMin(t2)}</span></span>${ic('chev')}</button>`:''})()}
 <h3 class="lbl">Sessões de preparo</h3>
 <div class="stack">${plans.map(p=>{const ids=p.cards.filter(c=>c.chk).map(s=>s.id);const dn=ids.filter(i=>S.prepDone[p.se.id+'#'+i]).length;const pct=ids.length?dn/ids.length:0;const frz=p.marm.filter(x=>x.frz).length;
  return `<button class="sess" data-sess="${p.se.id}">
   <span class="sd"><small>${DOW[parse(p.se.date).getDay()]}</small><b>${parse(p.se.date).getDate()}</b><small>${MON[parse(p.se.date).getMonth()]}</small></span>
   <span style="flex:1;text-align:left"><b>Para ${p.se.dates.length>1?`${dDow(p.se.dates[0])} a ${dDow(p.se.dates[p.se.dates.length-1])}`:dDow(p.se.dates[0])}</b>
    <span class="srow"><span>${ic('clock')}${fmtMin(p.total)}</span><span>${ic('box')}${p.marm.length} marmitas</span>${frz?`<span>${ic('snow')}${frz} no freezer</span>`:''}</span>
    ${pct>0?`<span class="prog" style="margin-top:8px"><i style="width:${pct*100}%"></i></span>`:''}</span>${ic('chev')}</button>`}).join('')}</div>
 <h3 class="lbl">Boas práticas</h3>
 <div class="card tips"><p>${ic('clock')}<span>Deixe a comida esfriar por no máximo 2 horas antes de guardar. Potes rasos esfriam mais rápido.</span></p><p>${ic('fridge')}<span>Na geladeira, consuma em até 3 dias (peixe em até 2). No freezer, até 3 meses.</span></p><p>${ic('snow')}<span>Do freezer: passe para a geladeira na véspera. Esqueceu? Use a função descongelar do micro-ondas antes de aquecer.</span></p><p>${ic('fire')}<span>No micro-ondas: tampa entreaberta, 2 a 3 minutos, mexendo na metade, até ficar bem quente por dentro. No arroz e no macarrão, pingue 1 colher de água antes.</span></p></div>`;
 on('[data-fq]',x=>{S.prepFreq=+x.dataset.fq;save();render()});
 on('[data-sess]',x=>{openSess=x.dataset.sess;sessTab='passos';render(true)});
 $('#kitBtn').onclick=()=>openSheet(kitSheet);
 if($('#allSimp'))$('#allSimp').onclick=()=>{const b=applySels(window.__sm);planCache=null;render();toast('Preparos simplificados',()=>{applySels(b);planCache=null;render()})};
}
function vSession(p){
 const se=p.se,run=S.prepRun[se.id];const now=Date.now();
 const doneK=c=>se.id+'#'+c.id;
 const cards=p.cards,chk=cards.filter(c=>c.chk);
 const dn=chk.filter(c=>S.prepDone[doneK(c)]).length;
 const cur=chk.find(c=>!S.prepDone[doneK(c)]);
 const cost=p.marm.reduce((a,x)=>a+x.cost,0);
 const sMap=simplifyMap(se);
 const sTime=withSels(sMap,()=>sessionPlan(se).total);
 const canS=sTime<p.total-10;
 let body='';
 if(sessTab==='passos'){
  const phs=[];cards.filter(c=>c.chk).forEach(c=>{if(!phs.includes(c.ph))phs.push(c.ph)});
  const curPh=cur?.ph;
  const timer=(t,cook)=>{const tk=se.id+'#tm:'+t.key;const ts=S.prepDone[tk];
   if(ts){const left=Math.ceil((ts+cook.dur*6e4-now)/6e4);return left>0?`<span class="timer">${ic('clock')}faltam ${left} min · pronto às ${clock(ts+cook.dur*6e4)}</span>`:`<span class="timer ok">${ic('check')}Pronto!</span>`}
   return `<button class="tbtn" data-tm="${esc(t.key)}">${ic('play')}Timer de ${cook.dur} min</button>`};
  body=`${canS?`<button class="card link-card simp" id="sSimp"><span class="lic">${ic('dice')}</span><span style="flex:1;text-align:left"><b>Simplificar este preparo</b><span class="sub" style="display:block">Usa no máximo 2 opções de cada parte, alternando: de ${fmtMin(p.total)} para cerca de ${fmtMin(sTime)}</span></span>${ic('chev')}</button>`:''}
  <div class="road" aria-label="Fases do preparo">${phs.map((ph,i)=>{const L=cards.filter(c=>c.chk&&c.ph===ph);const ok=L.every(c=>S.prepDone[doneK(c)]);return `<button data-jump="${ph}" class="${ok?'ok':ph===curPh?'cur':''}"><i>${ok?ic('check'):i+1}</i>${PH[ph]}</button>`}).join('')}</div>
  <ol class="tl">${cards.map(c=>{
   const d=S.prepDone[doneK(c)];const isCur=c===cur;
   const tm=run?clock(run+c.t*6e4):`+${fmtMin(c.t).replace(' min','min')}`;
   let inner;
   if(c.items){
    inner=`<div class="sh"><span class="phc">${PH[c.ph]}</span><span class="rb">${ic('hand')}${c.dur} min</span></div><b class="ct">${esc(c.title)}</b>
     ${c.items.map(it=>{const t=it.task,k=it.cook;
      return `<div class="pi"><div class="pin"><b>${esc(t.name)}</b>${t.qty&&!/^(Folhas|Hambúrgueres|Mini|Escondidinho|Fricassé|Strogonoff)/.test(t.name)?`<span class="sub">${esc(t.qty)}</span>`:''}</div>
       <p>${esc(it.prep.text)}</p>
       ${k?`<p class="ck"><span class="rb ${k.res}">${ic(k.res==='pressao'?'clock':'fire')}${RES[k.res]} · ${k.dur} min</span>${esc(k.text)}</p>${timer(t,k)}`:''}
       ${it.fin?`<p class="fn">Depois: ${esc(it.fin.text)}</p>`:''}</div>`}).join('')}
     ${PH_HINT[c.ph]?`<span class="hint">${esc(PH_HINT[c.ph])}</span>`:''}`;
   }else inner=`<div class="sh">${c.note?'':`<span class="phc">${PH[c.ph]}</span>`}${c.dur?`<span class="rb">${ic(c.note?'clock':'hand')}${c.dur} min</span>`:''}</div><b class="ct">${esc(c.title)}</b>${c.lines.length>1?`<ul class="ln">${c.lines.map(l=>`<li>${esc(l)}</li>`).join('')}</ul>`:`<p>${esc(c.lines[0])}</p>`}`;
   return `<li class="st ${d?'done':''} ${isCur?'cur':''} ${c.note?'k-note':''} ${c.sub?'k-back':''}" id="c-${esc(c.id)}" data-ph="${c.ph}"><span class="tm">${tm}</span><span class="dot"></span><div class="sc">${inner}</div>
    ${c.chk?`<button class="chk ${d?'on':''}" data-st="${esc(c.id)}" aria-label="${d?'Desmarcar':'Concluir'} ${esc(c.title)}">${ic('check')}</button>`:'<span></span>'}</li>`}).join('')}</ol>`;
 }else if(sessTab==='marmitas'){
  const byD={};p.marm.forEach(x=>(byD[x.d]??=[]).push(x));
  body=Object.entries(byD).map(([d,L])=>`<h3 class="lbl">${dLong(d)}</h3><div class="stack">${L.map(x=>`<div class="card marm"><div class="secH"><b>${x.meal.n}</b><span class="mtag ${x.frz?'frz':''}">${ic(x.frz?'snow':'fridge')}${x.frz?'Freezer':'Geladeira'}</span></div>
   <ul class="ing" style="margin-top:10px">${x.r.picks.map(pk=>`<li><span style="flex:1"><b style="font-weight:700">${esc(pk.o[0])}</b> <span class="sub">${esc(pk.o[1])}</span></span><span class="sub">${brl(optCost(pk.o))}</span></li>`).join('')}</ul>
   <div class="secH mtot"><span class="sub">Custo da marmita</span><b>${brl(x.cost)}</b></div></div>`).join('')}</div>`).join('')+
  (p.dayMeals.length?`<h3 class="lbl">Feitos na hora, no dia</h3><div class="list">${p.dayMeals.map(x=>`<div class="item"><span class="b"><span class="n">${esc(x.r.v.n)}</span><span class="p">${dDow(x.d)} · ${x.meal.n}${(PLAN.prep||{})[x.r.picks[0].o[0]]?' · adiantado nesta sessão':''}</span></span><span class="q">${brl(x.cost)}</span></div>`).join('')}</div>`:'');
 }else{
  body=`<div class="list">${p.tasks.slice().sort((a,b)=>a.name.localeCompare(b.name,'pt')).map(t=>{const pr=P[t.pid];const isUn=pr?.[2]==='un';const y=t.T.yld&&t.q?` → rende ≈ ${fmtQ(t.q*t.T.yld,'g')}`:'';
   return `<div class="item"><span class="b"><span class="n">${esc(t.name)}</span><span class="p">${t.q?`${fmtQ(t.q,isUn?'un':(pr?.[2]||'g'))}${pr&&!isUn?' (cru)':''}${y} · `:''}${Object.entries(t.uses).map(([k,v])=>`${v}× ${k.toLowerCase()}`).join(', ')}</span></span><span class="q">${RES[t.eq]}</span></div>`}).join('')}</div>
   <div class="card" style="margin-top:12px"><div class="secH"><span class="sub">Potes de marmita</span><b>${p.marm.length}</b></div><div class="secH" style="margin-top:6px"><span class="sub">Tempo ativo (mão na massa)</span><b>${fmtMin(p.active)}</b></div></div>`;
 }
 $('#view').innerHTML=`
 <button class="backlink" id="sBackTo">${ic('back')}Sessões de preparo</button>
 <section class="hero hero-sm">${ic('preparo','leaf')}
  <div class="k kday">${dLong(se.date)}<button class="kbtn" id="sDay">${ic('cardapio')}Mudar dia</button></div><h2>${fmtMin(p.total)}</h2>
  <div class="hstats"><span><b>${p.marm.length}</b> marmitas</span><span><b>${brl(cost)}</b> no total</span><span><b>${dn}/${chk.length}</b> etapas</span></div>
  <div class="prog dark" style="margin-top:12px"><i style="width:${chk.length?dn/chk.length*100:0}%"></i></div>
  <div class="row" style="margin-top:14px">${run?`<span class="runinfo">Começou às ${clock(run)} · termina por volta de ${clock(run+p.total*6e4)}</span><button class="btn ghost" id="sStop">Zerar</button>`:`<button class="btn" id="sGo">${ic('play')}Começar agora</button>`}</div>
 </section>
 <div class="seg" style="margin:14px 0 4px">${[['passos','Passo a passo'],['marmitas','Marmitas'],['qtd','Quantidades']].map(([k2,n])=>`<button data-stab="${k2}" aria-pressed="${sessTab===k2}">${n}</button>`).join('')}</div>
 ${body}`;
 $('#sBackTo').onclick=()=>{openSess=null;render(true)};
 $('#sDay').onclick=()=>openSheet(daySheet(se));
 on('[data-stab]',x=>{sessTab=x.dataset.stab;render()});
 if($('#sGo'))$('#sGo').onclick=()=>{S.prepRun[se.id]=Date.now();save();render();toast('Bom preparo! Os horários foram ajustados')};
 if($('#sStop'))$('#sStop').onclick=()=>openConfirm('Zerar esta sessão?','Os passos concluídos e o horário de início serão apagados.','Zerar',()=>{delete S.prepRun[se.id];for(const k in S.prepDone)if(k.startsWith(se.id+'#'))delete S.prepDone[k];save()});
 on('[data-st]',x=>{const k=se.id+'#'+x.dataset.st;if(S.prepDone[k])delete S.prepDone[k];else S.prepDone[k]=Date.now();save();render()});
 on('[data-tm]',x=>{S.prepDone[se.id+'#tm:'+x.dataset.tm]=Date.now();save();render()});
 on('[data-jump]',(x,e)=>{const L=$$(`#view .st[data-ph="${x.dataset.jump}"]`);const el=L.find(e=>!e.classList.contains('done'))||L[0];if(el)el.scrollIntoView({behavior:'smooth',block:'center'})});
 if($('#sSimp'))$('#sSimp').onclick=()=>{const b=applySels(sMap);planCache=null;render();toast(`Preparo simplificado: cerca de ${fmtMin(sTime)}`,()=>{applySels(b);planCache=null;render()})};
 if(run&&(!tick))tick=setInterval(()=>{if(route==='preparo'&&openSess&&!stack.length&&sessTab==='passos')render()},30000);
}
// escolher o dia do preparo: mostra quantas marmitas vão para o freezer em cada opção
function daySheet(se){
 return()=>{
  const first=se.dates[0];
  const opts=[6,5,4,3,2,1,0].map(i=>addDays(first,-i)).filter(x=>x>=today()||x===se.date);
  const nm=x=>x===first?'No próprio dia, de manhã':x===addDays(first,-1)?'Na véspera':`${diffDays(x,first)} dias antes`;
  return{sub:`Sessão para ${dDow(first)} a ${dDow(se.dates[se.dates.length-1])}`,title:'Quando vai cozinhar?',body:`
   <p class="sub" style="margin:0 0 12px">Quanto antes do primeiro dia, mais marmitas precisam ir para o freezer.</p>
   <div class="list" role="radiogroup">${opts.map(x=>{const pl=sessionPlan({...se,date:x});const f=pl.marm.filter(m=>m.frz).length;
    return `<button class="opt" role="radio" aria-checked="${x===se.date}" data-pd="${x}"><span class="rd"></span><span class="b"><span class="n">${DOWL[parse(x).getDay()]}, ${dShort(x)}</span><span class="q">${nm(x)}${x===se.auto?' · sugerido':''}</span></span><span class="pr">${f?`${ic('snow')}${f} no freezer`:`${ic('fridge')}tudo na geladeira`}</span></button>`}).join('')}</div>`,
  bind(){on('#sbdy [data-pd]',x=>{const v=x.dataset.pd;if(v===se.auto)delete S.prepDates[se.id];else S.prepDates[se.id]=v;planCache=null;save();closeSheet();toast('Preparo em '+DOWL[parse(v).getDay()].toLowerCase()+', '+dShort(v))})}};
 };
}
function kitSheet(){
 const k=S.kit;
 return{title:'Sua cozinha',sub:'Usado para calcular a ordem e o tempo',body:`
  <div class="card stack"><div class="field"><span>Bocas do fogão</span><div class="stepper"><button id="kM" aria-label="Menos uma boca">−</button><output>${k.bocas}</output><button id="kP" aria-label="Mais uma boca">+</button></div></div>
  ${[['forno','Forno'],['pressao','Panela de pressão'],['air','Airfryer']].map(([id,n])=>`<button class="sw" role="switch" aria-checked="${k[id]}" data-kt="${id}"><b>${n}</b><i></i></button>`).join('')}</div>
  <p class="sub" style="margin:12px 4px 0">Sem panela de pressão, o cozimento vai para o fogão comum e demora mais. Sem airfryer, o peixe vai para o forno.</p>
  <button class="btn full" id="kOk" style="margin-top:16px">Pronto</button>`,keep:true,bind(){
  $('#kM').onclick=()=>{k.bocas=Math.max(1,k.bocas-1);save();drawSheet()};$('#kP').onclick=()=>{k.bocas=Math.min(8,k.bocas+1);save();drawSheet()};
  on('#sbdy [data-kt]',x=>{k[x.dataset.kt]=!k[x.dataset.kt];save();drawSheet()});$('#kOk').onclick=closeSheet}};
}

// =====================================================================
// COMPRAS + PREÇOS
// =====================================================================
function shopData(){
 const m=S.menu;if(!m)return null;
 let dates=DATES;
 if(S.shopWeek>0)dates=DATES.filter(d=>weekOf(d)===S.shopWeek-1);
 const tot={},use={};
 for(const d of dates)for(const meal of MEALS){
  for(const p of resolve(meal,getSel(d,meal.id)).picks)for(const[id,q]of p.o[2]){tot[id]=(tot[id]||0)+q;(use[id]??={})[meal.n]=(use[id][meal.n]||0)+1}
 }
 return{dates,tot,use};
}
const empty=(icn,t,s,href,cta)=>`<div class="card empty">${ic(icn)}<h3>${t}</h3><p class="sub" style="margin:0 0 18px">${s}</p><a class="btn" href="${href}">${cta}</a></div>`;
function vCompras(){
 const nav=segNav([['compras','Lista de compras'],['precos','Preços']],'compras');
 const sd=shopData();
 if(!sd){$('#view').innerHTML=nav+empty('compras','Nenhum cardápio ainda','Monte seu cardápio e a lista de compras aparece aqui, com as quantidades somadas.','#cardapio','Montar cardápio');return}
 const m=S.menu;const rows={};let n=0,got=0,est=0;
 for(const id in sd.tot){const p=prod(id);const need=Math.max(0,sd.tot[id]-(S.pantry[id]||0));if(need<=.01&&!S.pantry[id])continue;(rows[p[1]]??=[]).push({id,p,need});n++;if(S.bought[id]||need<=.01)got++;est+=costOf(id,need)}
 const weeks=m.weeks>1?`<div class="chips" style="margin:12px -16px 0">${['Tudo',...Array.from({length:m.weeks},(_,i)=>'Semana '+(i+1))].map((t,i)=>`<button class="chip" data-sw="${i}" aria-pressed="${S.shopWeek===i}">${t}</button>`).join('')}</div>`:'';
 let html=`${nav}${weeks}<div class="card" style="margin-top:12px"><div class="kpi" style="margin:0 0 14px"><div><b>${brl0(est)}</b><span>estimativa de gasto</span></div><div><b>${n}</b><span>itens · ${sd.dates.length} dias</span></div></div>
 <div class="secH"><b>${got} de ${n} comprados</b><span class="sub">${dShort(sd.dates[0])} – ${dShort(sd.dates[sd.dates.length-1])}</span></div><div class="prog" style="margin-top:10px"><i style="width:${n?got/n*100:0}%"></i></div>
 <div class="tools" style="margin-top:14px"><button class="btn ghost" id="shCopy">${ic('copy')}Copiar</button><a class="btn ghost" id="shWa" href="#" target="_blank" rel="noopener">${ic('send')}WhatsApp</a></div></div>
 <p class="sub" style="margin:12px 4px 0;font-size:13.5px">Carnes, arroz e massas aparecem em peso cru. Toque num item para informar o que já tem em casa ou mudar o preço.</p>`;
 for(const s of SEC_ORDER){const L=rows[s];if(!L)continue;L.sort((a,b)=>a.p[0].localeCompare(b.p[0],'pt'));
  html+=`<h3 class="lbl">${SEC[s]}</h3><div class="list">${L.map(({id,p,need})=>{const b=S.bought[id]||need<=.01;const has=S.pantry[id];
   return `<div class="item ${b?'got':''}"><button class="chk ${b?'on':''}" data-b="${esc(id)}" aria-label="${b?'Desmarcar':'Marcar'} ${esc(p[0])}">${ic('check')}</button>
   <button class="b" data-pi="${esc(id)}"><span class="n">${esc(p[0])}</span><span class="p">${need<=.01?'Você já tem o suficiente':[packQ(p,need),brl(costOf(id,need))].filter(Boolean).join(' · ')}${has&&need>.01?` · <span class="acc">já tem ${fmtQ(has,p[2])}</span>`:''}</span></button>
   <span class="q">${need<=.01?'—':fmtQ(need,p[2])}</span></div>`}).join('')}</div>`}
 html+=`<div class="tools" style="margin-top:18px"><button class="btn line" id="shClr">Desmarcar tudo</button></div>`;
 $('#view').innerHTML=html;
 let txt=`*Lista de compras* (${dShort(sd.dates[0])} – ${dShort(sd.dates[sd.dates.length-1])})\n`;
 for(const s of SEC_ORDER){const L=(rows[s]||[]).filter(r=>r.need>.01&&!S.bought[r.id]);if(!L.length)continue;txt+=`\n*${SEC[s]}*\n`;L.forEach(({p,need})=>{const pk=packQ(p,need);txt+=`• ${p[0]}: ${fmtQ(need,p[2])}${pk?` (${pk})`:''}\n`})}
 txt+=`\nEstimativa: ${brl0(est)}`;
 $('#shWa').href='https://wa.me/?text='+encodeURIComponent(txt);
 $('#shCopy').onclick=async()=>{try{await navigator.clipboard.writeText(txt);toast('Lista copiada')}catch(e){openSheet(()=>({title:'Copie a lista',body:`<p class="sub" style="margin:0 0 10px">Selecione o texto e copie.</p><textarea readonly class="ta">${esc(txt)}</textarea>`}))}};
 on('[data-sw]',x=>{S.shopWeek=+x.dataset.sw;save();render()});
 on('[data-b]',x=>{const id=x.dataset.b;S.bought[id]=!S.bought[id];save();render()});
 on('[data-pi]',x=>openSheet(itemSheet(x.dataset.pi)));
 $('#shClr').onclick=()=>{const b=S.bought;S.bought={};save();render();toast('Marcações apagadas',()=>{S.bought=b;save();render()})};
}
let pq='';
function vPrecos(){
 const nav=segNav([['compras','Lista de compras'],['precos','Preços']],'precos');
 const q=pq.toLowerCase().trim();
 const ids=Object.keys(P);
 const used=S.menu?Object.keys(shopData().tot).filter(id=>!P[id]):[];
 const all=[...ids,...used].filter(id=>!q||prod(id)[0].toLowerCase().includes(q));
 const own=Object.keys(S.prices).length;
 const by={};all.forEach(id=>(by[prod(id)[1]]??=[]).push(id));
 $('#view').innerHTML=`${nav}
 <div class="card hint-card" style="margin-top:12px"><span class="lic">${ic('tag')}</span><div><b>Coloque os preços do seu mercado</b><p class="sub" style="margin:4px 0 0">Toque num item e escolha a unidade: kg, unidade, dúzia, litro ou embalagem. O app converte e recalcula os custos do cardápio, das marmitas e da lista.</p>${own?`<p class="sub" style="margin:8px 0 0"><b class="acc">${own} ${own>1?'preços ajustados':'preço ajustado'}</b> por você</p>`:''}</div></div>
 <div class="search" style="margin-top:12px">${ic('search')}<input type="search" id="pq" placeholder="Buscar item" value="${esc(pq)}" aria-label="Buscar item"></div>
 ${SEC_ORDER.split('').filter(s=>by[s]).map(s=>`<h3 class="lbl">${SEC[s]}</h3><div class="list">${by[s].sort((a,b)=>prod(a)[0].localeCompare(prod(b)[0],'pt')).map(id=>{const i=priceInfo(id);
  return `<button class="item prow" data-pp="${esc(id)}"><span class="b"><span class="n">${esc(prod(id)[0])}</span>${i.own?'<span class="p acc">seu preço</span>':'<span class="p">estimativa</span>'}</span><span class="q">${brl(i.v)}<small>/ ${esc(unitLabel(id,i.u))}</small></span>${ic('chev')}</button>`}).join('')}</div>`).join('')||'<p class="sub" style="text-align:center;padding:20px">Nada encontrado.</p>'}`;
 const inp=$('#pq');inp.oninput=e=>{pq=e.target.value;const c=e.target.selectionStart;render();const n=$('#pq');n.focus();n.setSelectionRange(c,c)};
 on('[data-pp]',x=>openSheet(priceSheet(x.dataset.pp)));
}
function priceSheet(id){
 let st=null;
 return()=>{
  const p=prod(id);const units=unitsFor(id);
  st??={...priceInfo(id)};
  const base=toBase(id,st.v||0,st.u);
  const eqs=units.filter(u=>u!==st.u).map(u=>`<span>${brl(fromBase(id,base,u))} / ${esc(unitLabel(id,u))}</span>`).join('');
  return{sub:SEC[p[1]],title:esc(p[0]),keep:true,body:`
   <div class="card stack">
    <div class="field"><span>Unidade do preço</span><div class="uchips">${units.map(u=>`<button data-u="${u}" aria-pressed="${st.u===u}">${esc(unitLabel(id,u))}</button>`).join('')}</div></div>
    <label class="field"><span>Preço por ${esc(unitLabel(id,st.u))}</span><div class="money"><span>R$</span><input type="number" inputmode="decimal" min="0" step="0.01" id="pv" value="${Math.round(st.v*100)/100}"></div></label>
    ${eqs?`<div class="eqs"><span class="sub">Equivale a</span>${eqs}</div>`:''}
    ${UW[id]?`<p class="sub" style="margin:0;font-size:13px">Peso médio considerado: ${UW[id]} g por unidade.</p>`:''}
   </div>
   <div class="tools" style="margin-top:16px">${priceInfo(id).own?'<button class="btn line" id="pR">Usar estimativa</button>':''}<button class="btn" id="pS">${ic('check')}Salvar preço</button></div>`,
   bind(){
    on('#sbdy [data-u]',x=>{const b=toBase(id,st.v,st.u);st.u=x.dataset.u;st.v=Math.round(fromBase(id,b,st.u)*100)/100;drawSheet()});
    $('#pv').oninput=e=>{const v=parseFloat(String(e.target.value).replace(',','.'));if(v>=0){st.v=v;const b=toBase(id,v,st.u);const box=$('#sbdy .eqs');if(box)box.innerHTML='<span class="sub">Equivale a</span>'+units.filter(u=>u!==st.u).map(u=>`<span>${brl(fromBase(id,b,u))} / ${esc(unitLabel(id,u))}</span>`).join('')}};
    $('#pS').onclick=()=>{S.prices[id]={v:st.v,u:st.u,at:today()};save();closeSheet();toast('Preço salvo. Custos atualizados')};
    if($('#pR'))$('#pR').onclick=()=>{delete S.prices[id];save();closeSheet();toast('Voltou para a estimativa')};
   }};
 };
}
function itemSheet(id){
 return()=>{
  const p=prod(id);const sd=shopData();const tot=sd.tot[id]||0;const u=sd.use[id]||{};const has=S.pantry[id]||0;const pi=priceInfo(id);
  return{sub:SEC[p[1]],title:esc(p[0]),body:`
   <div class="card"><div class="secH"><span class="sub">Total no período</span><b>${fmtQ(tot,p[2])}</b></div>${p[3]?`<div class="secH" style="margin-top:6px"><span class="sub">Em embalagens</span><b>${esc(packQ(p,tot))}</b></div>`:''}<div class="secH" style="margin-top:6px"><span class="sub">Custo estimado</span><b>${brl(costOf(id,tot))}</b></div></div>
   <button class="card link-card" id="iPrice" style="margin-top:12px;width:100%"><span class="lic">${ic('tag')}</span><span style="flex:1;text-align:left"><b>${brl(pi.v)} / ${esc(unitLabel(id,pi.u))}</b><span class="sub" style="display:block">${pi.own?'Seu preço':'Estimativa do app'} · toque para mudar</span></span>${ic('chev')}</button>
   <h3 class="lbl">Usado em</h3><div class="list">${Object.entries(u).map(([k,v])=>`<div class="item"><span class="b n">${esc(k)}</span><span class="sub">${v}×</span></div>`).join('')}</div>
   <h3 class="lbl">Já tenho em casa</h3>
   <div class="card stack"><label class="field"><span class="sub" style="font-weight:600">Quantidade (${p[2]==='un'?'unidades':p[2]})</span><input type="number" inputmode="decimal" min="0" id="pq2" value="${has||''}" placeholder="0"></label>
   <div class="tools"><button class="btn line" id="hClr">Zerar</button><button class="btn" id="hOk">Salvar</button></div></div>`,
   bind(){
    $('#iPrice').onclick=()=>openSheet(priceSheet(id));
    $('#hOk').onclick=()=>{const v=parseFloat(String($('#pq2').value).replace(',','.'))||0;if(v>0)S.pantry[id]=v;else delete S.pantry[id];save();closeSheet()};
    $('#hClr').onclick=()=>{delete S.pantry[id];save();closeSheet()};
   }};
 };
}

// =====================================================================
// GUIA: receitas e trocas
// =====================================================================
const guiaNav=cur=>segNav([['receitas','Receitas'],['trocas','Substituições'],['plano','Meu plano']],cur);
let rq='',rf='plano';
const rcat=t=>/^Molho/.test(t)?'molhos':/^Salada/.test(t)?'saladas':/^(Legumes|Ragu|Rolinho)/.test(t)?'legumes':'pratos';
function vRec(){
 if(!ALLREC.length){$('#view').innerHTML=`${guiaNav('receitas')}<div class="card empty" style="margin-top:12px">${ic('bowl')}<h3>Sem receitas neste plano</h3><p class="sub" style="margin:0">As receitas vêm junto quando você importa um plano que já tem as receitas da nutricionista.</p></div>`;return}
 if(rf==='plano'&&!ALLREC.some(r=>r.cat==='plano'))rf='cabe';
 const F=[['plano','Do seu plano'],['cabe','Cabem no plano'],['todas','Todas'],['saladas','Saladas'],['legumes','Legumes'],['pratos','Bowls e pratos'],['molhos','Molhos']];
 const q=rq.toLowerCase().trim();
 const L=ALLREC.filter(r=>(rf==='todas'||r.cat===rf||(rf==='cabe'&&REC_FIT[r.id]&&REC_FIT[r.id].v!=='consulte'))&&(!q||r.t.toLowerCase().includes(q)||r.ing.join(' ').toLowerCase().includes(q)));
 $('#view').innerHTML=`${guiaNav('receitas')}
 <div class="search" style="margin-top:12px">${ic('search')}<input type="search" id="rq" placeholder="Buscar receita ou ingrediente" value="${esc(rq)}" aria-label="Buscar receita"></div>
 ${rf==='cabe'?`<p class="sub" style="margin:12px 4px 0;font-size:13.5px">Receitas que entram no almoço ou no jantar usando as porções do plano e a lista de substituição. Abra uma receita para ver como usar e o que ajustar.</p>`:''}
 <div class="chips" style="margin-top:12px">${F.map(([k,t])=>`<button class="chip" data-f="${k}" aria-pressed="${rf===k}">${t}</button>`).join('')}</div>
 <div class="list" style="margin-top:8px">${L.map(r=>`<button class="rc" data-id="${r.id}"><span class="ic">${ic(r.cat==='molhos'?'drop':r.cat==='saladas'||r.cat==='legumes'?'leaf':r.cat==='plano'?'preparo':'bowl')}</span><span style="flex:1"><b>${esc(r.t)}</b><span>${esc(r.y)} · ${r.ing.length} ingredientes</span>${REC_FIT[r.id]?`<em class="fb fb-${REC_FIT[r.id].v}">${REC_FIT[r.id].v==='consulte'?FIT_L.consulte:KIND_L[REC_FIT[r.id].k]}</em>`:''}</span>${ic('chev')}</button>`).join('')||'<p class="sub" style="text-align:center;padding:20px">Nenhuma receita encontrada.</p>'}</div>`;
 const inp=$('#rq');inp.oninput=e=>{rq=e.target.value;const c=e.target.selectionStart;if(rq&&rf==='plano')rf='todas';render();const n=$('#rq');n.focus();n.setSelectionRange(c,c)};
 on('[data-f]',x=>{rf=x.dataset.f;render()});
 on('[data-id]',x=>openSheet(recipeSheet(ALLREC.find(r=>r.id===x.dataset.id))));
}
let tq='';
function vTrocas(){
 if(!SUBS.length){$('#view').innerHTML=`${guiaNav('trocas')}<div class="card empty" style="margin-top:12px">${ic('trocas')}<h3>Sem lista de substituição</h3><p class="sub" style="margin:0">A lista vem junto quando você importa um plano que já tem a lista da nutricionista.</p></div>`;return}
 const q=tq.toLowerCase().trim();
 const gs=SUBS.map(g=>({g,it:g.it.map((it,k)=>({it,k})).filter(x=>!q||x.it[0].toLowerCase().includes(q))})).filter(x=>x.it.length);
 $('#view').innerHTML=`${guiaNav('trocas')}
 <p class="sub" style="margin:12px 4px">Lista de substituição da nutricionista. Dentro de cada grupo, cada alimento vale 1 porção. Toque num alimento para calcular equivalências.</p>
 <div class="search">${ic('search')}<input type="search" id="tq" placeholder="Buscar alimento (ex.: frango, arroz)" value="${esc(tq)}" aria-label="Buscar alimento"></div>
 <div class="stack" style="margin-top:12px">${gs.map(({g,it})=>`<details class="grp" ${q?'open':''}><summary><b>${esc(g.t)}</b><span class="sub">${it.length}</span>${ic('chev')}</summary>${it.map(({it,k})=>`<button class="it" data-g="${g.n}" data-k="${k}"><b>${esc(it[0])}</b><span>${esc(it[1])} (${nf(it[2],1)} ${it[3]})</span></button>`).join('')}</details>`).join('')||'<p class="sub" style="text-align:center">Nada encontrado.</p>'}</div>`;
 const inp=$('#tq');inp.oninput=e=>{tq=e.target.value;const c=e.target.selectionStart;render();const n=$('#tq');n.focus();n.setSelectionRange(c,c)};
 on('[data-g]',x=>openSheet(calcSheet(+x.dataset.g,+x.dataset.k)));
}

// =====================================================================
// Receitas no plano: como cada receita entra usando a lista de substituição
// =====================================================================
const FIT_L={ok:'Cabe no plano',ajuste:'Cabe com ajuste',consulte:'Fora do plano'};
const KIND_L={salada:'Troca a salada',legumes:'Troca os legumes',molho:'Tempera a salada',prato:'Prato completo',consulte:'Fale com a nutri'};
const GRP_L={4:'proteína',5:'carboidrato',6:'leguminosa',8:'gordura',9:'fruta',10:'gordura',11:'oleaginosa',12:'pão ou farinha',13:'laticínio',14:'suplemento',15:'açúcar'};
const isSal=s=>s.n==='Salada',isLeg=s=>s.eq?.[0]===3,isProt=s=>s.eq?.[0]===4,isCarb=s=>s.eq?.[0]===5;
const RMAP=[[/iogurte/i,'iogurte'],[/ricota/i,'ricota']];
// opção personalizada vinda de uma receita: só os vegetais (e a base do molho) entram nas compras
function recOpt(slot,id){
 const r=ALLREC.find(x=>x.id===id),f=REC_FIT[id];
 let veg=f.veg.filter(([k])=>!k.startsWith('i:')).map(([k,g])=>[k,g]);
 let tot=veg.reduce((a,x)=>a+x[1],0);
 if(isLeg(slot)){const t=Math.min(250,Math.max(100,tot));veg=veg.map(([k,g])=>[k,g*t/(tot||1)]);tot=t}
 let items=veg,qty=`${fmtQ(tot,'g')} de vegetais`;
 if(f.k==='molho'){
  const base=f.veg.filter(([k])=>k.startsWith('i:')).map(([k,g])=>[RMAP.find(([rx])=>rx.test(k))?.[1]||'r:'+k.slice(2),g]);
  items=[...slot.o[0][2].map(([k,q])=>[k,prod(k)[2]==='un'?q*(UW[k]||100):q]),...veg,...base];
  qty=`alface, tomate e cebola + ${fmtQ(veg.concat(base).reduce((a,x)=>a+x[1],0),'g')} de molho`;
 }
 if(f.fat>0)items.push(['azeite',Math.min(f.fat,5)]);
 items=items.map(([k,g])=>[k,prod(k)[2]==='un'?g/(UW[k]||100):g]);
 return[r.t,`${qty} · receita do Guia`,items,id,null];
}
function slotFor(f,s){return f.k==='salada'||f.k==='molho'?isSal(s):isLeg(s)}
function findEq(s,names){
 for(const n of names){const k=s.o.findIndex(o=>o[0]===n);if(k>=0)return k}
 const g=grp(s.eq[0]);
 for(const n of names){const k=g.it.findIndex(it=>it[0]===n);if(k>=0)return{g:g.n,k}}
 return null;
}
// aplica a receita numa refeição: troca as partes certas e mantém as porções do plano
function recSel(id,mid,base){
 const f=REC_FIT[id],m=MM[mid],v=m.v[0];
 const sel={v:0,o:base&&base.v===0?base.o.slice():startSel(m,mOpts()).o};
 v.s.forEach((s,i)=>{
  if(f.k!=='prato'){if(slotFor(f,s))sel.o[i]={r:id};return}
  if(isProt(s)&&f.p.length){const c=findEq(s,f.p);if(c!=null)sel.o[i]=c}
  else if(isCarb(s)&&f.c.length){const c=findEq(s,f.c);if(c!=null)sel.o[i]=c}
  else if(isLeg(s)&&f.vt>0)sel.o[i]={r:id};
 });
 if(f.k==='prato')sel.rc=id;
 return sel;
}
const recMeals=()=>MEALS.filter(m=>m.v[0].s.some(s=>isProt(s)||isLeg(s)||isSal(s)));
function fitText(r){
 const f=REC_FIT[r.id];if(!f)return null;
 const am=MEALS.find(m=>m.v[0].s.some(isProt)&&m.v[0].s.some(isCarb));const al=am?am.v[0]:{s:[]};
 const tips=[];let how='';
 if(f.k==='consulte')how=`${f.why} Para incluir, confirme com a nutricionista.`;
 else if(f.k==='salada')how='Entra no lugar da salada (alface, tomate e cebola) do almoço ou do jantar. Folhas e legumes crus continuam à vontade.';
 else if(f.k==='legumes')how=`Entra no lugar dos legumes do almoço ou do jantar. Use de 100 a 250 g por refeição (a porção da receita tem cerca de ${f.vt} g).`;
 else if(f.k==='molho')how='Use cerca de 2 colheres de sopa para temperar a salada do almoço ou do jantar.';
 else{
  const parts=[];
  if(f.p.length&&al.s.find(isProt)){const s=al.s.find(isProt),c=findEq(s,f.p);if(c!=null){const o=typeof c==='object'?customOpt(s,c):s.o[c];parts.push(`proteína: ${o[0].toLowerCase()}, ${o[1].replace(' · equivalente da lista','')}`)}}
  if(f.c.length&&al.s.find(isCarb)){const s=al.s.find(isCarb),c=findEq(s,f.c);if(c!=null){const o=typeof c==='object'?customOpt(s,c):s.o[c];parts.push(`carboidrato: ${o[0].toLowerCase()}, ${o[1].replace(' · equivalente da lista','')}`)}}
  how=`Monte com as porções do seu plano (${parts.join('; ')}${f.vt?'; os vegetais da receita entram no lugar dos legumes':''}).${!f.c.length?' O carboidrato continua o do plano.':''}${!f.p.length?' A proteína continua a do plano.':''}`;
 }
 if(f.k!=='consulte'){
  if(f.fat>5.5)tips.push(`A receita leva cerca de ${nf(f.fat,0)} g de azeite ou óleo por porção (${nf(f.fat/8,1)} colher de sopa). Seu almoço e jantar não incluem gordura extra: use só um fio, até 1 colher de chá.`);
  const ex=f.ex.filter(e=>e[1]>=5);
  if(ex.length)tips.push(`Ficam de fora, porque não estão nesta refeição do plano: ${ex.map(e=>`${e[0].toLowerCase()} (${e[1]} g, ${GRP_L[e[2]]||'extra'})`).join(', ')}. Se quiser manter, confirme com a nutricionista.`);
  const fr=f.ex.find(e=>e[2]===9&&e[1]>=50);
  if(fr)tips.push(`A fruta (${fr[0].toLowerCase()}) pode entrar no lugar da fruta da sobremesa, se o seu plano tiver.`);
 }
 return{f,how,tips};
}
function fitCard(r){
 const x=fitText(r);if(!x)return'';
 return `<div class="card fit fit-${x.f.v}"><div class="secH"><span class="fb fb-${x.f.v}">${ic(x.f.v==='consulte'?'x':'check')}${FIT_L[x.f.v]}</span><span class="sub">${KIND_L[x.f.k]}</span></div>
  <p>${esc(x.how)}</p>${x.tips.length?`<ul class="ln">${x.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
  ${x.f.k!=='consulte'&&recMeals().length?`<button class="btn" id="rUse" style="width:100%;margin-top:12px">${ic('plus')}Usar no cardápio</button>`:''}</div>`;
}
function useRecipeSheet(r){
 const RM=recMeals();let mid=(RM.find(m=>m.mar)||RM[0])?.id,pick=new Set();
 const days=()=>{
  if(S.menu){const L=S.menu.mode==='modelo'?DATES.slice(0,7):DATES.filter(d=>d>=today());return L.length?L:DATES}
  return Array.from({length:7},(_,i)=>addDays(today(),i));
 };
 return()=>{
  const L=days();if(!pick.size)pick.add(L[0]);
  const m=MM[mid];const d0=[...pick][0];
  const sel=recSel(r.id,mid,getSel(d0,mid));const res=resolve(m,sel);
  const modelo=S.menu?.mode==='modelo';
  return{sub:'Usar no cardápio',title:esc(r.t),keep:true,body:`
   <h3 class="lbl" style="margin-top:4px">Em qual refeição?</h3>
   <div class="chips wrap">${RM.map(x=>`<button class="chip" data-um="${x.id}" aria-pressed="${mid===x.id}">${esc(x.n)}</button>`).join('')}</div>
   <h3 class="lbl">${modelo?'Em quais dias da semana?':'Em quais dias?'}</h3>
   <div class="chips wrap">${L.map(d=>`<button class="chip" data-ud="${d}" aria-pressed="${pick.has(d)}">${modelo?DOWL[parse(d).getDay()]:`${DOW[parse(d).getDay()]} ${dShort(d)}`}</button>`).join('')}</div>
   ${!S.menu?'<p class="sub" style="margin:8px 4px 0;font-size:13.5px">Você ainda não tem cardápio: a troca vale só para os dias escolhidos.</p>':''}
   <h3 class="lbl">Como fica a refeição</h3>
   <div class="list">${res.picks.map(p=>`<div class="item"><span class="b"><span class="n">${esc(p.o[0])}</span><span class="p">${esc(p.s.n)} · ${esc(p.o[1])}</span></span><span class="q">${brl(optCost(p.o))}</span></div>`).join('')}</div>
   <div class="costbar" style="margin-top:12px"><span>Custo por refeição</span><b>${brl(mealCost(m,sel))}</b></div>
   <button class="btn" id="uOk" style="width:100%;margin-top:14px" ${pick.size?'':'disabled'}>${ic('check')}Adicionar em ${pick.size} ${pick.size===1?'dia':'dias'}</button>`,
  bind(){
   on('#sbdy [data-um]',x=>{mid=x.dataset.um;drawSheet()});
   on('#sbdy [data-ud]',x=>{const d=x.dataset.ud;pick.has(d)?pick.delete(d):pick.add(d);drawSheet()});
   $('#uOk').onclick=()=>{
    const before=[...pick].map(d=>[d,clone(getSel(d,mid))]);
    for(const d of pick)setSel(d,mid,recSel(r.id,mid,getSel(d,mid)));
    planCache=null;hideSheet();render();
    toast(`${r.t} no ${MM[mid].n.toLowerCase()}`,()=>{before.forEach(([d,s])=>setSel(d,mid,s));planCache=null;render()});
   };
  }};
 };
}

// =====================================================================
// PLANOS: vários planos, editor, compartilhar e importar
// =====================================================================
const PKEYS=['menu','done','water','custom','bought','pantry','shopWeek','prepDone','prepRun','prepDates','prepFreq'];
const PDEF=()=>({menu:null,done:{},water:{},custom:{},bought:{},pantry:{},shopWeek:0,prepDone:{},prepRun:{},prepDates:{},prepFreq:2});
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function switchPlan(id){
 if(S.planId&&S.plans[S.planId])S.prof[S.planId]=Object.fromEntries(PKEYS.map(k=>[k,S[k]]));
 const p={...PDEF(),...(id&&S.prof[id]||{})};PKEYS.forEach(k=>S[k]=p[k]);if(id)delete S.prof[id];
 S.planId=id;DATES=menuDates(S.menu);openSess=null;cDay=null;builder=null;
 save();loadPlan();planBtn();
}
function addPlan(p,activate=true){
 p=clone(p);p.id=uid('p');
 const names=Object.values(S.plans).map(x=>x.name);let n=p.name||'Plano',k=2;while(names.includes(n))n=`${p.name} (${k++})`;p.name=n;
 S.plans[p.id]=p;save();if(activate)switchPlan(p.id);return p;
}
function blankPlan(){
 const M=(n,h,mar)=>({id:uid('m'),n,h,mar,notes:[],v:[{n:'Padrão',s:[]}]});
 return{name:'Novo plano',goals:{kcal:0,prot:0,carb:0,fat:0,water:3000},recipes:[],
  meals:[M('Café da manhã','08:00',false),M('Almoço','12:00',true),M('Lanche da tarde','16:00',false),M('Jantar','20:00',true)]};
}
function planBtn(){const b=$('#planBtn');if(!b)return;b.innerHTML=`${ic('user')}<span>${esc(PLAN?.name||'Planos')}</span>`;b.setAttribute('aria-label',`Plano ativo: ${PLAN?.name||'nenhum'}. Toque para trocar ou gerenciar`)}

// ---- código de compartilhamento (compactado quando o navegador permite)
const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode(...u8.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const unb64=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');const s=atob(t);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
async function pipe(u8,T){const st=new Blob([u8]).stream().pipeThrough(T);return new Uint8Array(await new Response(st).arrayBuffer())}
async function encodeData(kind,obj){
 const raw=new TextEncoder().encode(JSON.stringify(obj));
 if(typeof CompressionStream!=='undefined'){try{return `${kind}-Z:`+b64(await pipe(raw,new CompressionStream('gzip')))}catch(e){}}
 return `${kind}-J:`+b64(raw);
}
async function decodeData(text){
 const m=/(PLANO|BACKUP)-([ZJ]):([A-Za-z0-9_\-]+)/.exec(text||'');if(!m)throw new Error('Código não encontrado. Cole o texto inteiro que você recebeu.');
 let u=unb64(m[3]);if(m[2]==='Z'){if(typeof DecompressionStream==='undefined')throw new Error('Este navegador não abre este código. Atualize o iPhone ou peça um código novo.');u=await pipe(u,new DecompressionStream('gzip'))}
 return{kind:m[1],data:JSON.parse(new TextDecoder().decode(u))};
}
const validPlan=p=>p&&Array.isArray(p.meals)&&p.meals.every(m=>m&&m.n&&Array.isArray(m.v)&&m.v.length&&m.v.every(v=>Array.isArray(v.s)));
const BACKUP_KEYS=['theme','prices','kit','bottle','plans','prof','planId',...PKEYS];

// ---- painel de planos
function plansSheet(){
 const L=Object.values(S.plans);
 return{title:'Seus planos',sub:'Cada plano tem seu cardápio, marcações e água',body:`
  <div class="list" role="radiogroup">${L.map(p=>`<div class="optrow"><button class="opt" role="radio" aria-checked="${p.id===S.planId}" data-pl="${p.id}"><span class="rd"></span><span class="b"><span class="n">${esc(p.name)}</span><span class="q">${p.meals.length} refeições${p.goals?.kcal?` · ${nf(p.goals.kcal)} kcal`:''}</span></span></button><button class="rlink" data-plm="${p.id}">Opções</button></div>`).join('')||'<p class="sub" style="padding:14px">Nenhum plano ainda.</p>'}</div>
  <div class="stack" style="margin-top:14px">
   <button class="card link-card" id="plNew"><span class="lic">${ic('plus')}</span><span style="flex:1;text-align:left"><b>Criar plano novo</b><span class="sub" style="display:block">Do zero, com café, almoço, lanche e jantar</span></span>${ic('chev')}</button>
   <button class="card link-card" id="plImp"><span class="lic">${ic('copy')}</span><span style="flex:1;text-align:left"><b>Importar plano ou backup</b><span class="sub" style="display:block">Cole o código que você recebeu</span></span>${ic('chev')}</button>
   <button class="card link-card" id="plBk"><span class="lic">${ic('box')}</span><span style="flex:1;text-align:left"><b>Backup completo</b><span class="sub" style="display:block">Todos os planos, cardápios e preços, para trocar de celular ou de endereço</span></span>${ic('chev')}</button>
  </div>`,
  bind(){
   on('#sbdy [data-pl]',x=>{if(x.dataset.pl!==S.planId){switchPlan(x.dataset.pl);toast('Plano ativo: '+PLAN.name)}closeSheet();location.hash='#hoje'});
   on('#sbdy [data-plm]',x=>openSheet(planMenu(x.dataset.plm)));
   $('#plNew').onclick=()=>{addPlan(blankPlan());hideSheet();location.hash='#plano';render(true);toast('Plano criado. Agora monte as refeições')};
   $('#plImp').onclick=()=>openSheet(importSheet);
   $('#plBk').onclick=async()=>{const o=Object.fromEntries(BACKUP_KEYS.map(k=>[k,S[k]]));openSheet(codeSheet('Backup completo','Guarde este código num lugar seguro (por exemplo, numa nota). Para restaurar, use “Importar” e cole o código.',await encodeData('BACKUP',o),'backup'))};
  }};
}
function planMenu(id){
 return()=>{const p=S.plans[id];
  return{sub:'Plano',title:esc(p.name),body:`<label class="field"><span class="sub" style="font-weight:600">Nome do plano</span><input id="pmN" value="${esc(p.name)}" maxlength="40"></label>
   <div class="stack" style="margin-top:14px">
    <button class="btn line" id="pmE">${ic('gear')}Editar refeições e metas</button>
    <button class="btn line" id="pmS">${ic('send')}Compartilhar este plano</button>
    <button class="btn line" id="pmD">${ic('copy')}Duplicar</button>
    <button class="btn danger" id="pmX">${ic('trash')}Apagar plano</button></div>`,
  bind(){
   $('#pmN').onchange=e=>{const v=e.target.value.trim();if(v){p.name=v;save();planBtn()}};
   $('#pmE').onclick=()=>{if(id!==S.planId)switchPlan(id);hideSheet();location.hash='#plano';render(true)};
   $('#pmS').onclick=()=>openSheet(shareSheet(p));
   $('#pmD').onclick=()=>{addPlan({...p,name:p.name+' (cópia)'},false);stack.pop();drawSheet();toast('Plano duplicado')};
   $('#pmX').onclick=()=>openConfirm('Apagar este plano?',`“${esc(p.name)}”, com o cardápio e as marcações dele, será apagado deste celular. Se quiser guardar, compartilhe ou faça um backup antes.`,'Apagar',()=>{
    delete S.plans[id];delete S.prof[id];
    if(id===S.planId){S.planId=null;switchPlan(Object.keys(S.plans)[0]||null)}else save();
    location.hash='#hoje';toast('Plano apagado')});
  }};
 };
}
function shareSheet(p){
 let full=!!(p.subs?.length||p.book?.length);
 return()=>({title:'Compartilhar plano',sub:esc(p.name),body:`
  <p class="sub" style="margin:0 0 12px">Vai só o plano. Seu cardápio, marcações, água e preços continuam só com você.</p>
  ${p.subs?.length||p.book?.length?`<button class="sw card" role="switch" aria-checked="${full}" id="shF"><span><b style="display:block">Incluir lista de substituição e receitas</b><span class="sub">${full?'Quem receber terá as trocas e as receitas deste plano':'Vai só refeições, opções e metas (código menor)'}</span></span><i></i></button>`:''}
  <button class="btn" id="shGo" style="width:100%;margin-top:14px">${ic('send')}Gerar código</button>`,
 bind(){
  if($('#shF'))$('#shF').onclick=()=>{full=!full;drawSheet()};
  $('#shGo').onclick=async()=>{const o={name:p.name,meals:p.meals,goals:p.goals,recipes:p.recipes||[],prep:p.prep||{},batchV:p.batchV||[]};if(full){o.subs=p.subs||[];o.book=p.book||[]}
   stack.pop();openSheet(codeSheet('Compartilhar plano','Quem receber abre o app, toca no nome do plano no topo, depois em “Importar plano” e cola o código.',await encodeData('PLANO',o),p.name))};
 }});
}
function codeSheet(title,msg,code,name){
 return()=>{
  const intro=name==='backup'?'Backup do app de plano alimentar:\n':`Plano alimentar “${name}”. No app, toque no nome do plano no topo → Importar plano, e cole esta mensagem:\n`;
  const txt=intro+code;
  return{title,body:`<p class="sub" style="margin:0 0 12px">${msg}</p><textarea readonly class="ta code" aria-label="Código">${esc(code)}</textarea>
   <div class="tools" style="margin-top:12px">${navigator.share?`<button class="btn" id="cdS">${ic('send')}Enviar</button>`:''}<button class="btn ${navigator.share?'ghost':''}" id="cdC">${ic('copy')}Copiar</button></div>
   <p class="sub" style="margin:10px 4px 0;font-size:12.5px">${nf(code.length)} caracteres. Pelo WhatsApp, mande como mensagem de texto.</p>`,
  bind(){
   if($('#cdS'))$('#cdS').onclick=async()=>{try{await navigator.share({title,text:txt})}catch(e){}};
   $('#cdC').onclick=async()=>{try{await navigator.clipboard.writeText(txt);toast('Código copiado')}catch(e){const t=$('#sbdy textarea');t.focus();t.select();toast('Selecione e copie o texto')}};
  }};
 };
}
function importSheet(){
 return{title:'Importar',sub:'Plano ou backup',body:`<p class="sub" style="margin:0 0 12px">Cole aqui a mensagem que você recebeu. Pode colar o texto inteiro: o app encontra o código sozinho.</p>
  ${navigator.clipboard?.readText?`<button class="btn" id="imP" style="width:100%;margin-bottom:12px">${ic('copy')}Colar o código copiado</button><p class="sub" style="margin:0 0 8px;text-align:center">ou cole você mesmo:</p>`:''}
  <textarea class="ta" id="imT" placeholder="Cole aqui (toque e segure → Colar)" aria-label="Código para importar"></textarea>
  <button class="btn ${navigator.clipboard?.readText?'line':''}" id="imOk" style="width:100%;margin-top:12px">${ic('check')}Importar</button>`,
 bind(){
 if($('#imP'))$('#imP').onclick=async()=>{try{const t=await navigator.clipboard.readText();if(!t.trim())return toast('Nada copiado ainda');$('#imT').value=t;$('#imOk').click()}catch(e){toast('Toque e segure no campo abaixo → Colar');$('#imT').focus()}};
 $('#imOk').onclick=async()=>{
  try{
   const r=await decodeData($('#imT').value);
   if(r.kind==='PLANO'){if(!validPlan(r.data))throw new Error('O código não tem um plano válido.');const p=addPlan(r.data);hideSheet();location.hash='#hoje';render(true);toast(`Plano “${p.name}” importado e ativo`)}
   else openConfirm('Restaurar backup?','Todos os planos, cardápios, marcações e preços deste celular serão trocados pelos do backup.','Restaurar',()=>{
    const d=r.data;if(!d.plans)throw 0;for(const k of BACKUP_KEYS)if(d[k]!==undefined)S[k]=d[k];
    save();DATES=menuDates(S.menu);loadPlan();planBtn();applyTheme();location.hash='#hoje';toast('Backup restaurado')});
  }catch(e){toast(e.message||'Não consegui ler o código')}
 }}};
}

// ---- tela de boas-vindas (sem nenhum plano)
function vWelcome(){
 $('#view').innerHTML=`<section class="hero">${ic('leaf','leaf')}<div class="k">Bem-vindo</div><h2>Seu plano alimentar no celular</h2>
  <p style="margin:8px 0 0;opacity:.85">Refeições do dia, cardápio, lista de compras e preparo de marmitas, a partir do plano da sua nutricionista.</p></section>
  <h3 class="lbl">Para começar</h3>
  <div class="stack">
   <button class="bigopt" id="wImp"><span class="bi">${ic('copy')}</span><span style="flex:1"><b>Tenho um código</b><span class="sub">Recebeu um plano pronto ou tem um backup? Cole o código.</span></span></button>
   <button class="bigopt" id="wNew"><span class="bi">${ic('plus')}</span><span style="flex:1"><b>Montar meu plano</b><span class="sub">Copie as refeições do plano da nutri: escolha os alimentos da lista de substituição e as quantidades.</span></span></button>
  </div>
  <p class="foot">Seus dados ficam salvos só neste aparelho.</p>`;
 $('#wImp').onclick=()=>openSheet(importSheet);
 $('#wNew').onclick=()=>{addPlan(blankPlan());location.hash='#plano';render(true)};
}

// ---- editor do plano (Guia → Meu plano)
const GN=g=>grp(g)?.t||'';
function vPlano(){
 const p=PLAN;const g=p.goals||{};
 $('#view').innerHTML=`${guiaNav('plano')}
 <div class="card" style="margin-top:12px"><div class="secH"><span><span class="sub" style="display:block">Plano ativo</span><b style="font-size:18px">${esc(p.name)}</b></span><button class="btn ghost sm" id="peP">${ic('user')}Planos</button></div>
  <div class="macros" style="margin-top:14px"><div><b>${g.kcal?nf(g.kcal):'—'}</b><span>kcal</span></div><div><b>${g.prot?g.prot+' g':'—'}</b><span>proteína</span></div><div><b>${g.carb?g.carb+' g':'—'}</b><span>carboidrato</span></div><div><b>${g.fat?g.fat+' g':'—'}</b><span>gordura</span></div></div>
  <button class="btn line" id="peG" style="width:100%;margin-top:12px">Editar metas e água (${nf((g.water||3000)/1000,2)} L)</button></div>
 <p class="sub" style="margin:14px 4px 0;font-size:13.5px">Toque numa refeição para editar o horário, as partes e as opções. As mudanças valem na hora para o cardápio, as compras e o preparo.</p>
 <h3 class="lbl">Refeições</h3>
 <div class="list">${MEALS.map(m=>`<button class="item pe" data-pe="${m.id}"><span class="t">${esc(m.h)}</span><span class="b"><span class="n">${esc(m.n)}${m.mar?'<span class="tag">marmita</span>':''}</span><span class="p">${m.v[0].s.length?esc(m.v[0].s.map(s=>`${s.n} (${s.o.length})`).join(' · ')):'Sem opções ainda: toque para montar'}${m.v.length>1?` · +${m.v.length-1} ${m.v.length>2?'versões':'versão'}`:''}</span></span>${ic('chev')}</button>`).join('')}</div>
 <button class="btn ghost" id="peM" style="width:100%;margin-top:12px">${ic('plus')}Adicionar refeição</button>
 <button class="btn line" id="peS" style="width:100%;margin-top:10px">${ic('send')}Compartilhar este plano</button>`;
 $('#peP').onclick=()=>openSheet(plansSheet);
 $('#peG').onclick=()=>openSheet(goalsSheet);
 on('[data-pe]',x=>openSheet(mealEdit(x.dataset.pe)));
 $('#peM').onclick=()=>{const m={id:uid('m'),n:'Nova refeição',h:'10:00',mar:false,notes:[],v:[{n:'Padrão',s:[]}]};PLAN.meals.push(m);planChanged();openSheet(mealEdit(m.id))};
 $('#peS').onclick=()=>openSheet(shareSheet(p));
}
function planChanged(){save();loadPlan();planBtn()}
function goalsSheet(){
 const g=PLAN.goals??={};
 const F=[['kcal','Calorias (kcal)'],['prot','Proteína (g)'],['carb','Carboidrato (g)'],['fat','Gordura (g)'],['water','Água por dia (ml)']];
 return{title:'Metas do dia',sub:esc(PLAN.name),body:`<div class="card stack">${F.map(([k,t])=>`<label class="field"><span>${t}</span><input type="number" inputmode="numeric" data-gk="${k}" value="${g[k]||''}" placeholder="—"></label>`).join('')}</div>
  <p class="sub" style="margin:10px 4px 0;font-size:13px">Use os valores do relatório da nutricionista. Deixe em branco o que não tiver.</p>
  <button class="btn" id="gOk" style="width:100%;margin-top:14px">${ic('check')}Salvar</button>`,
 bind(){$('#gOk').onclick=()=>{$$('#sbdy [data-gk]').forEach(i=>{const v=parseFloat(i.value);if(v>0)g[i.dataset.gk]=v;else delete g[i.dataset.gk]});planChanged();closeSheet();toast('Metas salvas')}}};
}
let peV=0;
function mealEdit(mid){
 peV=0;
 return()=>{
  const m=PLAN.meals.find(x=>x.id===mid);if(!m){return{title:'Refeição',body:'<p class="sub">Refeição apagada.</p>'}}
  if(peV>=m.v.length)peV=0;const v=m.v[peV];
  return{sub:'Editar refeição',title:esc(m.n),keep:true,body:`
   <div class="card stack">
    <label class="field"><span>Nome</span><input id="meN" value="${esc(m.n)}" maxlength="40"></label>
    <label class="field"><span>Horário</span><input id="meH" type="time" value="${esc(m.h)}"></label>
    <button class="sw" id="meM" role="switch" aria-checked="${!!m.mar}"><span><b style="display:block">Vira marmita</b><span class="sub">Entra no preparo das marmitas e no custo por marmita</span></span><i></i></button>
   </div>
   <h3 class="lbl">Versões</h3>
   <div class="chips wrap">${m.v.map((x,i)=>`<button class="chip" data-mv="${i}" aria-pressed="${i===peV}">${esc(x.n)}</button>`).join('')}<button class="chip add" id="meVA">${ic('plus')}Versão</button></div>
   <p class="sub" style="margin:8px 4px 0;font-size:13px">${peV===0?'“Padrão” é a refeição normal. Crie outra versão para alternativas que substituem a refeição inteira (por exemplo, “Crepioca”).':'Esta versão substitui a refeição inteira quando escolhida.'}</p>
   ${peV>0?`<div class="row" style="margin-top:8px;gap:8px"><input id="meVN" class="inp" value="${esc(v.n)}" aria-label="Nome da versão" maxlength="40"><button class="ib" id="meVX" aria-label="Apagar versão">${ic('trash')}</button></div>`:''}
   <h3 class="lbl">Partes da refeição</h3>
   ${v.s.map((s,si)=>`<div class="card pe-part">
     <div class="secH"><input class="inp b" data-sn="${si}" value="${esc(s.n)}" aria-label="Nome da parte" maxlength="40"><button class="ib" data-sx="${si}" aria-label="Apagar parte">${ic('trash')}</button></div>
     <p class="sub" style="margin:4px 0 8px;font-size:12.5px">${s.eq?`Grupo: ${esc(GN(s.eq[0]))} · ${nf(s.eq[1],2)} ${s.eq[1]===1?'porção':'porções'} (permite trocas pela lista)`:'Sem grupo da lista: não aparece a troca por equivalentes'}</p>
     ${s.o.map((o,oi)=>`<div class="pe-opt"><span style="flex:1"><b>${esc(o[0])}</b><span class="sub">${esc(o[1])}${o[2].length?'':' · fora da lista de compras'}</span></span><button class="ib sm" data-ox="${si}:${oi}" aria-label="Tirar ${esc(o[0])}">${ic('x')}</button></div>`).join('')}
     <button class="btn ghost sm" data-oa="${si}" style="margin-top:8px">${ic('plus')}Opção</button></div>`).join('')||'<p class="sub" style="margin:0 4px">Nenhuma parte ainda. Ex.: “Carboidrato”, “Proteína”, “Legumes”.</p>'}
   <div class="row" style="margin-top:12px;gap:8px"><input id="meSN" class="inp" placeholder="Nova parte (ex.: Proteína)" maxlength="40" aria-label="Nome da nova parte"><button class="btn" id="meSA">${ic('plus')}Parte</button></div>
   <h3 class="lbl">Orientações da nutricionista</h3>
   <textarea class="ta" id="meNo" placeholder="Uma orientação por linha" aria-label="Orientações">${esc((m.notes||[]).join('\n'))}</textarea>
   <button class="btn danger" id="meX" style="width:100%;margin-top:18px">${ic('trash')}Apagar refeição</button>`,
  bind(){
   const ch=()=>{planChanged()};
   $('#meN').onchange=e=>{const t=e.target.value.trim();if(t){m.n=t;ch();drawSheet()}};
   $('#meH').onchange=e=>{if(/^\d\d:\d\d$/.test(e.target.value)){m.h=e.target.value;ch()}};
   $('#meM').onclick=()=>{m.mar=!m.mar;ch();drawSheet()};
   on('#sbdy [data-mv]',x=>{peV=+x.dataset.mv;drawSheet()});
   $('#meVA').onclick=()=>{m.v.push({n:'Nova versão',s:[]});peV=m.v.length-1;ch();drawSheet()};
   if($('#meVN'))$('#meVN').onchange=e=>{const t=e.target.value.trim();if(t){v.n=t;ch();drawSheet()}};
   if($('#meVX'))$('#meVX').onclick=()=>{m.v.splice(peV,1);peV=0;ch();drawSheet()};
   on('#sbdy [data-sn]',x=>{x.onchange=e=>{const t=e.target.value.trim();if(t){v.s[+x.dataset.sn].n=t;ch()}};x.onclick=null});
   on('#sbdy [data-sx]',x=>{const si=+x.dataset.sx;const old=v.s[si];v.s.splice(si,1);ch();drawSheet();toast('Parte apagada',()=>{v.s.splice(si,0,old);ch();drawSheet()})});
   on('#sbdy [data-ox]',x=>{const[si,oi]=x.dataset.ox.split(':').map(Number);const old=v.s[si].o[oi];v.s[si].o.splice(oi,1);ch();drawSheet();toast('Opção retirada',()=>{v.s[si].o.splice(oi,0,old);ch();drawSheet()})});
   on('#sbdy [data-oa]',x=>openSheet(optAdd(mid,peV,+x.dataset.oa)));
   $('#meSA').onclick=()=>{const t=$('#meSN').value.trim();if(!t){$('#meSN').focus();return}v.s.push({n:t,o:[]});ch();drawSheet()};
   $('#meNo').onchange=e=>{m.notes=e.target.value.split('\n').map(x=>x.trim()).filter(Boolean);ch()};
   $('#meX').onclick=()=>openConfirm('Apagar esta refeição?',`“${esc(m.n)}” sai do plano “${esc(PLAN.name)}”.`,'Apagar',()=>{PLAN.meals.splice(PLAN.meals.indexOf(m),1);planChanged()});
  }};
 };
}
// adicionar opção: alimento da lista de substituição (com quantidade) ou texto livre
function optAdd(mid,vi,si){
 let q='',pick=null,mode=SUBS.length?'lista':'livre',amt=null;
 return()=>{
  const m=PLAN.meals.find(x=>x.id===mid),s=m.v[vi].s[si];
  if(mode==='lista'&&pick){
   const it=grp(pick.g).it[pick.k];
   const def=s.eq&&s.eq[0]===pick.g?s.eq[1]*it[2]:it[2];
   amt??=Math.round(def*10)/10;
   return{sub:esc(s.n),title:esc(it[0]),body:`<div class="card stack"><div class="sub">Na lista: 1 porção = ${esc(it[1])} (${nf(it[2],1)} ${it[3]})</div>
    <label class="field"><span>Quantidade do seu plano (${it[3]})</span><input type="number" inputmode="decimal" id="oaQ" value="${amt}"></label>
    <label class="field"><span>Como aparece (opcional)</span><input id="oaT" placeholder="Ex.: 3 colheres de sopa (${fmtQ(amt,it[3])})"></label></div>
    <p class="sub" style="margin:10px 4px 0;font-size:13px">Use a quantidade que está no plano da nutricionista. O app calcula a compra e o preço sozinho.</p>
    <div class="tools" style="margin-top:14px"><button class="btn line" id="oaB">Voltar</button><button class="btn" id="oaOk">${ic('check')}Adicionar</button></div>`,
   bind(){
    $('#oaQ').oninput=e=>{amt=parseFloat(String(e.target.value).replace(',','.'))||0};
    $('#oaB').onclick=()=>{pick=null;amt=null;drawSheet()};
    $('#oaOk').onclick=()=>{
     if(!(amt>0)){toast('Digite a quantidade');return}
     const pid=SUB2P[it[0]];const raw=amt*rawOf(pick.g,it[0]);
     const txt=$('#oaT').value.trim()||fmtQ(amt,it[3]);
     s.o.push([it[0],txt,[[pid||`x${pick.g}_${pick.k}`,pid==='ovos'?raw/(UW.ovos||55):raw]],null,pick.g]);
     if(!s.eq)s.eq=[pick.g,Math.round(amt/it[2]*100)/100];
     planChanged();stack.pop();drawSheet();toast(`${it[0]} adicionado`);
    };
   }};
  }
  const ql=q.toLowerCase().trim();
  const groups=SUBS.map(g=>({g,it:g.it.map((it,k)=>({it,k})).filter(x=>!ql||x.it[0].toLowerCase().includes(ql))})).filter(x=>x.it.length);
  if(s.eq)groups.sort((a,b)=>(b.g.n===s.eq[0])-(a.g.n===s.eq[0]));
  return{sub:esc(s.n),title:'Adicionar opção',keep:true,body:`
   ${SUBS.length?`<div class="seg">${[['lista','Da lista de substituição'],['livre','Texto livre']].map(([k,t])=>`<button data-om="${k}" aria-pressed="${mode===k}">${t}</button>`).join('')}</div>`:''}
   ${mode==='livre'?`<div class="card stack" style="margin-top:12px"><label class="field"><span>Alimento ou preparo</span><input id="ofN" placeholder="Ex.: Arroz integral cozido" maxlength="60"></label><label class="field"><span>Como aparece</span><input id="ofQ" placeholder="Ex.: 4 colheres de sopa (100 g)" maxlength="160"></label><label class="field"><span>Peso para a lista de compras, em gramas (opcional)</span><input type="number" inputmode="decimal" id="ofG" placeholder="Ex.: 100"></label></div>
    <p class="sub" style="margin:10px 4px 0;font-size:13px">Com o peso, o alimento entra na lista de compras e no custo (o preço você ajusta em Compras → Preços). Sem o peso, aparece só no cardápio.</p>
    <button class="btn" id="ofOk" style="width:100%;margin-top:14px">${ic('check')}Adicionar</button>`:
   `<div class="search" style="margin-top:12px">${ic('search')}<input type="search" id="oaS" placeholder="Buscar alimento (ex.: arroz, frango)" value="${esc(q)}" aria-label="Buscar alimento"></div>
    <div class="stack" style="margin-top:12px">${groups.map(({g,it})=>`<details class="grp" ${ql||(s.eq&&g.n===s.eq[0])?'open':''}><summary><b>${esc(g.t)}</b><span class="sub">${it.length}</span>${ic('chev')}</summary>${it.map(({it,k})=>`<button class="it" data-og="${g.n}" data-ok="${k}"><b>${esc(it[0])}</b><span>${esc(it[1])} (${nf(it[2],1)} ${it[3]})</span></button>`).join('')}</details>`).join('')||'<p class="sub">Nada encontrado. Use “Texto livre”.</p>'}</div>`}`,
  bind(){
   on('#sbdy [data-om]',x=>{mode=x.dataset.om;drawSheet()});
   if($('#oaS'))$('#oaS').oninput=e=>{q=e.target.value;const c=e.target.selectionStart;drawSheet();const n=$('#oaS');n.focus();n.setSelectionRange(c,c)};
   on('#sbdy [data-og]',x=>{pick={g:+x.dataset.og,k:+x.dataset.ok};amt=null;drawSheet();$('#sbdy').scrollTop=0});
   if($('#ofOk'))$('#ofOk').onclick=()=>{const n=$('#ofN').value.trim(),t=$('#ofQ').value.trim();if(!n){$('#ofN').focus();return}const gr=parseFloat(String($('#ofG').value).replace(',','.'));s.o.push([n,t||'—',gr>0?[['r:'+n,gr]]:[]]);planChanged();stack.pop();drawSheet();toast(`${n} adicionado`)};
  }};
 };
}

// =====================================================================
// Painéis (bottom sheet)
// =====================================================================
let stack=[],lastFocus=null;
function openSheet(fn){if(!stack.length)lastFocus=document.activeElement;stack.push(fn);drawSheet();$('#sheet').classList.add('open');$('#sbdy').scrollTop=0;requestAnimationFrame(()=>{$('#sbdy').scrollTop=0});document.body.style.overflow='hidden';setTimeout(()=>$('#sX')?.focus({preventScroll:true}),300)}
function drawSheet(){
 const o=stack[stack.length-1]();
 $('#shd').innerHTML=`${stack.length>1?`<button class="ib" id="sBack" aria-label="Voltar">${ic('back')}</button>`:''}<div style="flex:1">${o.sub?`<div class="sub">${o.sub}</div>`:''}<h2 id="shT">${o.title}</h2></div><button class="ib" id="sX" aria-label="Fechar">${ic('x')}</button>`;
 const y=o.keep?$('#sbdy').scrollTop:0;
 $('#sbdy').innerHTML=o.body;$('#sbdy').scrollTop=y;
 $('#sX').onclick=closeSheet;if($('#sBack'))$('#sBack').onclick=()=>{stack.pop();drawSheet()};
 o.bind&&o.bind();
}
function hideSheet(){stack=[];$('#sheet').classList.remove('open');document.body.style.overflow=''}
function closeSheet(){hideSheet();render();lastFocus?.focus?.({preventScroll:true})}
$('#sbd').onclick=closeSheet;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stack.length)closeSheet()});
function openConfirm(t,msg,ok,fn){openSheet(()=>({title:t,body:`<p style="margin:0 0 18px">${msg}</p><div class="tools"><button class="btn line" id="cfN">Cancelar</button><button class="btn danger" id="cfY">${ok}</button></div>`,bind(){$('#cfN').onclick=closeSheet;$('#cfY').onclick=()=>{fn();closeSheet()}}}))}

function mealSheet(d,mid){
 const m=MM[mid];
 return()=>{
  const sel=clone(getSel(d,mid));const v=m.v[sel.v]||m.v[0];const mo=S.menu&&inMenu(d)?mOpts():{};
  const ctx=S.menu&&inMenu(d)?(S.menu.mode==='modelo'?`${DOWL[parse(d).getDay()]} (toda semana)`:dLong(d)):d===today()?'Hoje':dLong(d);
  let body=`<div class="costbar"><span>${MARMITA.has(mid)?'Custo desta marmita':'Custo desta refeição'}</span><b>${brl(mealCost(m,sel))}</b></div>`;
  const rc=sel.rc&&ALLREC.find(x=>x.id===sel.rc);
  if(rc)body+=`<div class="card rcard"><span class="lic">${ic('bowl')}</span><span style="flex:1"><span class="sub" style="display:block">Preparado como</span><b>${esc(rc.t)}</b></span><button class="rlink" data-r="${rc.id}">Receita</button><button class="ib" id="rcX" aria-label="Tirar a receita">${ic('x')}</button></div>`;
  if(m.v.length>1)body+=`<div class="chips" style="margin:6px -16px 6px">${m.v.map((x,i)=>`<button class="chip" data-v="${i}" aria-pressed="${i===sel.v}">${esc(x.n)}</button>`).join('')}</div>`;
  v.s.forEach((s,i)=>{
   const c=sel.o[i];const cus=c&&typeof c==='object';const al=allowed(s,mo);const mc=Math.min(...s.o.map(optCost));
   const tag=k=>{const c2=optCost(s.o[k]);const ex=mo.eco&&!al.includes(k);const best=s.o.length>1&&c2<=mc+.01;return `<span class="pr ${ex?'exp':best?'best':''}">${brl(c2)}${ex?'<small>fora do econômico</small>':best?'<small>mais barato</small>':''}</span>`};
   body+=`<h3 class="lbl">${esc(s.n)}${s.o.length>1?` · ${s.o.length} opções`:''}</h3><div class="list" role="radiogroup" aria-label="${esc(s.n)}">`;
   body+=s.o.map((o,k)=>`<div class="optrow"><button class="opt" role="radio" aria-checked="${!cus&&(c|0)===k}" data-s="${i}" data-k="${k}"><span class="rd"></span><span class="b"><span class="n">${esc(o[0])}</span><span class="q">${esc(o[1])}</span></span>${tag(k)}</button>${o[3]?`<button class="rlink" data-r="${o[3]}">Receita</button>`:''}</div>`).join('');
   if(cus){const co=customOpt(s,c);body+=`<div class="optrow"><button class="opt" role="radio" aria-checked="true" data-s="${i}" data-k="0"><span class="rd"></span><span class="b"><span class="n">${esc(co[0])}</span><span class="q">${esc(co[1])}</span></span><span class="pr">${brl(optCost(co))}</span></button>${co[3]?`<button class="rlink" data-r="${co[3]}">Receita</button>`:''}</div>`}
   if(s.eq&&grp(s.eq[0]))body+=`<button class="opt more" data-g="${i}">${ic('trocas')}<span class="b">Trocar por outro alimento do grupo<span class="q">${esc(grp(s.eq[0]).t)}, pela lista de substituição</span></span>${ic('chev')}</button>`;
   body+='</div>';
  });
  if(m.notes?.length)body+=`<h3 class="lbl">Orientações da nutricionista</h3><div class="card stack" style="gap:8px;font-size:14.5px">${m.notes.map(n=>`<p style="margin:0">${esc(n)}</p>`).join('')}</div>`;
  body+=`<div class="tools" style="margin-top:18px"><button class="btn ghost" id="mRnd">${ic('dice')}Sortear</button><button class="btn" id="mOk">Pronto</button></div>`;
  return{sub:`${m.h} · ${esc(ctx)}`,title:m.n,body,keep:true,bind(){
   on('#sbdy [data-v]',x=>{const nv=+x.dataset.v;setSel(d,mid,{v:nv,o:m.v[nv].s.map(s=>allowed(s,mo)[0])});drawSheet()});
   on('#sbdy [data-k]',x=>{sel.o[+x.dataset.s]=+x.dataset.k;if(sel.rc&&!sel.o.some(c=>c&&c.r))delete sel.rc;setSel(d,mid,sel);planCache=null;drawSheet()});
   on('#sbdy [data-r]',x=>openSheet(recipeSheet(ALLREC.find(r=>r.id===x.dataset.r))));
   if($('#rcX'))$('#rcX').onclick=()=>{const b=clone(getSel(d,mid));const n=clone(b);delete n.rc;n.o=n.o.map((c,i)=>c&&c.r?allowed(v.s[i],mo)[0]:c);setSel(d,mid,n);planCache=null;drawSheet();toast('Receita retirada',()=>{setSel(d,mid,b);planCache=null;drawSheet()})};
   on('#sbdy [data-g]',x=>openSheet(groupPick(d,mid,+x.dataset.g)));
   $('#mRnd').onclick=()=>{setSel(d,mid,randSel(m,getSel(d,mid),mo));drawSheet()};
   $('#mOk').onclick=closeSheet;
  }};
 };
}
function groupPick(d,mid,si){
 return()=>{
  const m=MM[mid];const sel=clone(getSel(d,mid));const s=(m.v[sel.v]||m.v[0]).s[si];const g=grp(s.eq[0]);
  return{sub:esc(s.n),title:esc(g.t),body:`<p class="sub" style="margin:0 0 12px">Quantidades já convertidas para equivaler à porção do seu plano (${nf(s.eq[1],2)} ${s.eq[1]===1?'porção':'porções'} do grupo).</p>
  <div class="search">${ic('search')}<input type="search" id="gq" placeholder="Buscar alimento" aria-label="Buscar alimento"></div>
  <div class="list" style="margin-top:12px" id="gl">${g.it.map((it,k)=>{const co=customOpt(s,{g:g.n,k});return `<button class="opt" data-k="${k}" data-n="${esc(it[0].toLowerCase())}"><span class="b"><span class="n">${esc(it[0])}</span><span class="q">${fmtQ(s.eq[1]*it[2],it[3])}</span></span><span class="pr">${brl(optCost(co))}</span></button>`}).join('')}</div>`,
  bind(){
   $('#gq').oninput=e=>{const q=e.target.value.toLowerCase().trim();$$('#gl [data-k]').forEach(x=>x.style.display=x.dataset.n.includes(q)?'':'none')};
   on('#gl [data-k]',x=>{sel.o[si]={g:g.n,k:+x.dataset.k};setSel(d,mid,sel);stack.pop();drawSheet();toast('Trocado')});
  }};
 };
}
function recipeSheet(r){
 return()=>({sub:esc(r.y||''),title:esc(r.t),bind(){if($('#rUse'))$('#rUse').onclick=()=>openSheet(useRecipeSheet(r))},body:`
  ${r.cat!=='plano'?`<h3 class="lbl" style="margin-top:4px">No seu plano</h3>${fitCard(r)}`:'<div class="card fit fit-ok"><div class="secH"><span class="fb fb-ok">'+ic('check')+'Já faz parte do seu plano</span></div><p>Escolha esta receita direto nas opções da refeição.</p></div>'}
  ${r.nut?`<h3 class="lbl" style="margin-top:4px">Por porção${r.por?' ('+esc(r.por)+')':''}</h3><div class="nut">${r.nut.map(([a,b])=>`<div><b>${esc(b)}</b><span>${esc(a)}</span></div>`).join('')}</div>`:''}
  <h3 class="lbl">Ingredientes</h3><div class="card"><ul class="ing">${r.ing.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>
  <h3 class="lbl">Modo de preparo</h3><div class="card"><ol class="steps">${r.st.map(i=>`<li><span>${esc(i)}</span></li>`).join('')}</ol></div>`});
}
function calcSheet(gn,k){
 let por=1;
 return()=>{
  const g=grp(gn);const it=g.it[k];
  return{sub:esc(g.t),title:esc(it[0]),keep:true,body:`<div class="card stack"><div class="sub">1 porção = ${esc(it[1])} (${nf(it[2],1)} ${it[3]})</div>
   <div class="stepper"><button id="cm" aria-label="Menos">−</button><output>${nf(por,2)} ${por===1?'porção':'porções'}</output><button id="cp" aria-label="Mais">+</button></div>
   <label class="field"><span class="sub" style="font-weight:600">ou digite a quantidade em ${it[3]}</span><input type="number" inputmode="decimal" id="cg" value="${Math.round(por*it[2]*10)/10}"></label></div>
   <h3 class="lbl">Equivale a</h3>
   <div class="list">${g.it.map((o,j)=>j===k?'':`<div class="item"><span class="b n" style="font-weight:600">${esc(o[0])}</span><span class="q">${fmtQ(por*o[2],o[3])}</span></div>`).join('')}</div>`,
  bind(){
   $('#cm').onclick=()=>{por=Math.max(.25,por-.25);drawSheet()};
   $('#cp').onclick=()=>{por+=.25;drawSheet()};
   $('#cg').onchange=e=>{const v=parseFloat(String(e.target.value).replace(',','.'));if(v>0){por=v/it[2];drawSheet()}};
  }};
 };
}

// =====================================================================
// Eventos gerais e início
// =====================================================================
$('#view').addEventListener('click',e=>{
 const o=e.target.closest('[data-open]');if(o){openSheet(mealSheet(o.dataset.d,o.dataset.open));return}
 const c=e.target.closest('[data-chk]');
 if(c){const d=today(),id=c.dataset.chk;(S.done[d]??={});S.done[d][id]=!S.done[d][id];save();render();
  if(S.done[d][id])toast('Boa! Refeição feita',()=>{S.done[d][id]=false;save();render()});return}
 const w=e.target.closest('[data-w]');if(w){const d=today();const b=S.water[d]||0;const v=+w.dataset.w;S.water[d]=Math.max(0,b+v);save();render();if(v>0)toast(`+${v} ml de água`,()=>{S.water[d]=b;save();render()})}
});
{const lim=addDays(today(),-60);for(const k of['done','water','custom'])for(const d in S[k])if(d<lim)delete S[k][d];save()}
loadPlan();planBtn();$('#planBtn').onclick=()=>openSheet(plansSheet);
applyTheme();go();
// versão publicada no GitHub Pages: funciona sem internet
if('serviceWorker' in navigator&&/github\.io$/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
