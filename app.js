/* Segnapunti Scala 40: stato, calcoli, disegno e salvataggio */
{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),clone=o=>JSON.parse(JSON.stringify(o)),rnd=a=>a[Math.floor(Math.random()*a.length)];
const KEYS=['A','2','3','4','5','6','7','8','9','10','F','J'],nu=x=>Number.isFinite(+x)?+x:0,b1=x=>x?1:0;

/* ---------- stato ---------- */
let db=null,cfg=null,ms=[],ready=false,H=null,q=Promise.resolve(),peek=[0,0],lastEv='',tt;
const N=p=>cfg?.names?.[p]||(p?'Rosso':'Blu'),F=p=>FIG[cfg?.fig?.[p]]?cfg.fig[p]:p?'regina':'re',live=()=>ms.find(m=>!m.done),when=m=>m.end||m.t;
const U=(o,p)=>o?.['u'+p]||[],qd=k=>PW[k]?.q;

/* Rilegge una partita salvata: converte il formato della prima versione e scarta i campi non validi */
function norm(r){if(!r||!/^[\w-]{1,40}$/.test(r.id))return null;
 const up=(o,p,w)=>o?.['u'+p]?o['u'+p].filter(k=>PW[k]):['x2','re'].filter(k=>o?.[k]?.[p]).concat(o?.sh&&w===1-p?['sh']:[]);
 const m={id:r.id,t:nu(r.t),lim:nu(r.lim)||101,stake:String(r.stake||'').slice(0,80),first:b1(r.first),done:!!r.done,op:{ev:!!r.op?.ev,pow:!!r.op?.pow,mis:!!r.op?.mis},
  hands:(r.hands||[]).map(h=>{const w=b1(h.w),c={};KEYS.forEach(k=>{if(nu(h.c?.[k])>0)c[k]=nu(h.c[k])});return{w,p:nu(h.p),c,im:!!h.im,imx:!!h.imx,ev:EV[h.ev]?h.ev:null,u0:up(h,0,w),u1:up(h,1,w),t:nu(h.t)}})};
 if(r.fin)m.fin=[nu(r.fin[0]),nu(r.fin[1])];if(m.done){m.win=b1(r.win);m.end=nu(r.end)||m.t}if(r.paid)m.paid=true;
 if(m.op.pow)[0,1].forEach(p=>m['pw'+p]=(r['pw'+p]||['x2','re','sh']).filter(k=>PW[k]));
 if(m.op.mis)m.mis=[0,1].map(p=>{const x=r.mis?.[p]||{};return{id:MI[x.id]?x.id:'figura',v:nu(x.v)||10,at:x.at==null?null:nu(x.at),sw:!!x.sw}});
 m.cur={ev:EV[r.cur?.ev]?r.cur.ev:null,u0:up(r.cur,0),u1:up(r.cur,1)};return m}

/* ---------- calcoli ---------- */
/* Valore di una carta rimasta: a = imprevisto, u = poteri usati da chi ha perso */
function val(k,a,u=[]){const e=EV[a]||{};let v;if(e.flat!=null)v=e.flat;else if(k==='J')v=e.jolly??25;else if(k==='A')v=e.ace??11;else if(k==='F')v=e.fig??10;else{v=+k;if(v<=5&&e.low!=null)v=e.low;else if(v<10&&e.num!=null)v=e.num}
 return k==='J'&&u.includes('jo')?Math.min(10,v):v}
function conta(c,a,u=[]){let s=0,x=0;for(const k in c)if(c[k]>0){const v=val(k,a,u);s+=v*c[k];x=Math.max(x,v)}return u.includes('sc')?s-x:s}
function delta(h){const e=EV[h.ev]||{},w=h.w,l=1-w,has=(p,k)=>U(h,p).includes(k);
 let x=h.p*Math.min(3,(e.mult||1)*(h.im&&h.imx?2:1)*(has(0,'x2')?2:1)*(has(1,'x2')?2:1));
 if(e.min)x=Math.max(e.min,x);if(e.cap)x=Math.min(e.cap,x);if(has(l,'sh'))x/=2;
 const d=[0,0];d[l]=Math.ceil(x)+(has(w,'co')?10:0);d[w]=0-(e.closer||0)-(has(w,'bo')?10:0);return d}
function tot(m){if(m.fin)return{t:m.fin.slice(),rows:[]};const t=[0,0],rows=[],mi=n=>(m.mis||[]).forEach((x,p)=>{if(x.at!=null&&Math.min(x.at,m.hands.length)===n){t[p]-=x.v;rows.push({p,v:x.v,t:t.slice()})}});mi(0);
 m.hands.forEach((h,i)=>{const d=delta(h);t[0]+=d[0];t[1]+=d[1];rows.push({h,i,d,t:t.slice()});mi(i+1)});return{t,rows}}
const used=(m,p,k,skip=-1)=>m.hands.some((h,i)=>i!==skip&&U(h,p).includes(k))||U(m.cur,p).includes(k);
function metr(list){const r=[0,1].map(()=>({w:0,capp:0,rim:0,s:0,smax:0,hs:0,hmax:0,im:0,maz:0,mis:0,filo:0,mar:0,solo:0,hc:0,giv:0,pt:0,n:0}));
 [...list].sort((a,b)=>when(a)-when(b)).forEach(m=>{const T=tot(m);
  m.hands.forEach(h=>{const c=r[h.w],o=r[1-h.w],d=delta(h)[1-h.w];c.hc++;c.hs++;c.hmax=Math.max(c.hmax,c.hs);o.hs=0;if(h.im)c.im++;c.giv+=d;c.maz=Math.max(c.maz,d);o.pt+=d;c.n++;o.n++});
  (m.mis||[]).forEach((x,p)=>{if(x.at!=null)r[p].mis++});
  if(m.done){const w=m.win,l=1-w,c=r[w];c.w++;c.s++;c.smax=Math.max(c.smax,c.s);r[l].s=0;if(T.t[w]<=20)c.capp++;if(T.rows.some(x=>x.t[w]-x.t[l]>=50))c.rim++;
   if(!m.fin){if(T.t[w]>=m.lim-10)c.filo++;if(m.hands.length>=12)c.mar++;if(m.op.pow&&!m.hands.some(h=>U(h,w).length))c.solo++}}});return r}
const medals=list=>{const r=metr(list);return[0,1].map(p=>MED.filter(b=>r[p][b[2]]>=b[3]).map(b=>b[0]))};
function draw(m,not){const past=m.hands.slice(-8).map(h=>h.ev).concat(not||[]);return rnd(Object.keys(EV).filter(k=>!past.includes(k)))}
const fresh=(m,not)=>({ev:m.op.ev?draw(m,not):null,u0:[],u1:[]});
/* Tre poteri a testa: uno da usare durante la mano, uno per i punti, uno a caso */
function mano3(op){const all=Object.keys(PW).filter(k=>k!=='re'||op.ev),a=rnd(all.filter(k=>qd(k)==='mano')),b=rnd(all.filter(k=>qd(k)!=='mano')),c=rnd(all.filter(k=>k!==a&&k!==b));return Object.keys(PW).filter(k=>[a,b,c].includes(k))}
const pesca=not=>{const id=rnd(Object.keys(MI).filter(k=>!not.includes(k)));return{id,v:MI[id][1],at:null,sw:false}};

/* ---------- salvataggio ---------- */
function toast(s){clearTimeout(tt);$('toast').textContent=s;$('toast').hidden=false;tt=setTimeout(()=>$('toast').hidden=true,4200)}
function can(){if(ready)return true;toast('Un attimo, sto ancora caricando le partite.');return false}
function wr(f){if(!db)return;q=q.then(f).catch(async e=>{if(e?.code==='unavailable'){await new Promise(r=>setTimeout(r,900));return f()}throw e}).catch(e=>toast(e?.code==='invalid_argument'?'Non salvato: serve il permesso di modifica.':e?.code==='locale'?'Non salvato: il browser non lascia scrivere i dati.':'Non salvato: controlla la connessione e riprova.'))}
function put(m){const c=clone(m),i=ms.findIndex(x=>x.id===m.id);i<0?ms.push(c):ms[i]=c;render();wr(()=>db.doc('matches/'+c.id).set(c))}
function del(id){ms=ms.filter(m=>m.id!==id);render();wr(()=>db.doc('matches/'+id).delete())}
function putCfg(c){cfg=c;render();wr(()=>db.doc('config/main').set(clone(c)))}
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
/* Fuori da Claude (per esempio su GitHub Pages) i dati stanno nel browser, con la stessa interfaccia */
function locale(){const K='scala40',L=new Set(),rd=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return{}}},fire=()=>L.forEach(f=>f()),sn=(o,k)=>({id:k.split('/')[1],exists:k in o,data:()=>o[k],metadata:{fromCache:false}});
 const ch=async f=>{const o=rd();f(o);try{localStorage.setItem(K,JSON.stringify(o))}catch{throw{code:'locale'}}fire()},sub=f=>{L.add(f);queueMicrotask(f)};addEventListener('storage',e=>{if(e.key===K)fire()});
 return{doc:k=>({set:d=>ch(o=>o[k]=d),delete:()=>ch(o=>delete o[k]),onSnapshot:n=>sub(()=>n(sn(rd(),k)))}),collection:c=>({onSnapshot:n=>sub(()=>{const o=rd();n({docs:Object.keys(o).filter(k=>k.startsWith(c+'/')).map(k=>sn(o,k)),metadata:{fromCache:false}})})})}}

/* ---------- disegno ---------- */
const day=t=>new Date(t).toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'});
function duel(tab){const m=live(),r=metr(ms);let v,g,b,risk=[0,0],u=[0,0];
 if(tab==='tavolo'&&m&&cfg){const T=tot(m).t;v=T;g=T.map(x=>'Mancano '+Math.max(0,m.lim-x)+' a '+m.lim);b=T.map(x=>x/m.lim);risk=T.map(x=>m.lim-x<=25);u=[0,1].map(p=>risk[p]?-1:T[p]<T[1-p]?1:0)}
 else{if(tab==='sfide'){v=medals(ms).map(x=>x.length);g=v.map(x=>(x===1?'medaglia':'medaglie')+' su '+MED.length);b=v.map(x=>x/MED.length)}
 else{v=r.map(x=>x.w);g=v.map(x=>x===1?'partita vinta':'partite vinte');const s=v[0]+v[1];b=v.map(x=>s?x/s:0)}u=[0,1].map(p=>v[p]>v[1-p]?1:0)}
 [0,1].forEach(p=>{$('n'+p).textContent=cfg?N(p):(p?'Mazzo rosso':'Mazzo blu');$('s'+p).textContent=String(v[p]).replace('-','−');$('g'+p).textContent=g[p];$('b'+p).firstChild.style.width=Math.min(100,Math.max(0,b[p]*100))+'%';$('k'+p).classList.toggle('risk',!!risk[p]);
  const k=F(p)+u[p];if($('f'+p).dataset.k!==k){$('f'+p).dataset.k=k;$('f'+p).innerHTML=figura(F(p),p,u[p])}})}
const tug=(l,a,b,fa=a,fb=b)=>`<div class="tug"><div><b class="num a">${fa}</b><span>${l}</span><b class="num b">${fb}</b></div><p>${a+b>0?`<i style="width:${a/(a+b)*100}%"></i><i></i>`:''}</p></div>`;
function sheet(m,edit){const T=tot(m);if(!T.rows.length)return'<p class="void">Ancora nessuna mano. Date le carte e giocate la prima.</p>';
 const n=x=>String(x).replace('-','−'),c=(x,p,s)=>`<td class="t"><b class="num ${p?'b':'a'}">${n(x.t[p])}</b><span class="sm soft">${s}</span></td>`,sg=d=>d>0?'+'+d:d<0?'−'+-d:'0';
 return`<table><thead><tr><th>Mano</th><th class="t">${esc(N(0))}</th><th class="t">${esc(N(1))}</th>${edit?'<th></th>':''}</tr></thead><tbody>${T.rows.map(x=>x.h?`<tr><td><b>${x.i+1}</b><span class="sm soft">${[EV[x.h.ev]&&x.h.ev!=='tregua'?EV[x.h.ev].n:'',x.h.im?'chiusa in mano':'',...U(x.h,0).concat(U(x.h,1)).map(k=>PW[k].n)].filter(Boolean).join(', ')}</span></td>${[0,1].map(p=>c(x,p,x.h.w===p&&!x.d[p]?'chiude':sg(x.d[p]))).join('')}${edit?`<td class="x"><button data-ed="${x.i}" aria-label="Correggi la mano ${x.i+1}">Correggi</button></td>`:''}</tr>`:`<tr><td class="sm">Missione di ${esc(N(x.p))}</td>${[0,1].map(p=>c(x,p,p===x.p?'−'+x.v:'&nbsp;')).join('')}${edit?`<td class="x"><button data-un="${x.p}">Annulla</button></td>`:''}</tr>`).join('')}</tbody></table>`}
function tavolo(){const m=live();$('setup').hidden=!ready||!!cfg;$('nuova').hidden=!cfg||!!m||!ready;$('live').hidden=!cfg||!m;if(!m||!cfg)return;
 const n=m.hands.length+1,sw=[0,1].filter(p=>U(m.cur,p).includes('ma')).length,dl=N((m.first+m.hands.length+sw)%2),e=EV[m.cur.ev],key=m.id+n+(m.cur.ev||''),on=[0,1].flatMap(p=>U(m.cur,p).map(k=>esc(N(p))+': '+PW[k].n));
 $('ev').innerHTML=`<div><p class="sm" style="font-weight:600">Mano ${n}, dà le carte ${esc(dl)}</p><h2>${e?e.n:'Si gioca'}</h2><p>${e?e.d:'Regole classiche, apertura a 40 punti.'}</p></div>${ventaglio(e?e.art:['Js','Qh','Kc'])}${on.length?`<p class="on">In gioco: ${on.join(', ')}</p>`:''}`;
 if(key!==lastEv){$('ev').classList.remove('deal');void $('ev').offsetWidth;$('ev').classList.add('deal');lastEv=key}else $('ev').classList.remove('deal');
 $('pl').hidden=!m.op.pow&&!m.op.mis;
 $('pl').innerHTML=[0,1].map(p=>{let h=`<div class="carta"><h3 class="${p?'b':'a'}">${esc(N(p))}</h3>`;
  if(m.op.pow)h+=m['pw'+p].map(k=>{const w=PW[k],act=U(m.cur,p).includes(k),out=used(m,p,k)&&(!act||k==='re');
   return out?`<div class="pw out">${icona(k)}<span>${w.n}<small>Già usato</small></span></div>`:w.q==='mano'?`<button class="pw" data-pw="${k}" data-p="${p}" ${k==='re'?'':`aria-pressed="${act}"`}>${icona(k)}<span>${w.n}<small>${act?'In gioco, tocca per ritirarlo':w.s}</small></span></button>`:`<div class="pw">${icona(k)}<span>${w.n}<small>${w.s}</small></span></div>`}).join('');
  if(m.op.mis){const x=m.mis[p],ok=x.at!=null,tx=MI[x.id][0];h+=ok?`<div class="mis"><b>Missione compiuta</b><span>${tx}</span><span class="soft sm">Tolti ${x.v} punti</span></div>`:peek[p]?`<div class="mis"><b>Vale −${x.v}</b><span>${tx}</span><button class="ok" data-ok="${p}">Completata</button>${m.hands.length||x.sw?'':`<button data-sw="${p}">Cambiala</button>`}<button data-pk="${p}">Nascondi</button></div>`:`<div class="mis shut"><b>Missione segreta</b><span>Solo per ${esc(N(p))}</span><button data-pk="${p}">Leggi</button></div>`}
  return h+'</div>'}).join('');
 $('sheet').innerHTML=sheet(m,true);$('posta').innerHTML=m.stake?`<b>Posta:</b> ${esc(m.stake)}`:''}
function storico(){const r=metr(ms),D=ms.filter(m=>m.done).sort((a,b)=>when(b)-when(a)),f=x=>x.n?(x.pt/x.n):0,s=v=>v.toLocaleString('it-IT',{maximumFractionDigits:1});
 $('tugs').innerHTML=tug('partite vinte',r[0].w,r[1].w)+tug('vittorie di fila, record',r[0].smax,r[1].smax)+tug('mani chiuse',r[0].hc,r[1].hc)+tug('chiusure in mano',r[0].im,r[1].im)+tug('missioni compiute',r[0].mis,r[1].mis)+tug('punti presi a mano, in media',f(r[0]),f(r[1]),s(f(r[0])),s(f(r[1])))+tug('mano più pesante inflitta',r[0].maz,r[1].maz);
 const op=new Set([...document.querySelectorAll('#list details[open]')].map(d=>d.id));
 $('list').innerHTML=D.length?D.map(m=>{const t=tot(m).t;return`<details id="d-${m.id}" ${op.has('d-'+m.id)?'open':''}><summary><span><b class="${m.win?'b':'a'}">Vince ${esc(N(m.win))}</b><span class="sm soft">${day(when(m))}${m.fin?'':', '+m.hands.length+(m.hands.length===1?' mano':' mani')}</span></span><span class="num"><span class="a">${String(t[0]).replace('-','−')}</span> – <span class="b">${String(t[1]).replace('-','−')}</span></span></summary><div>${m.stake?`<p style="margin-bottom:10px"><b>Posta:</b> ${esc(m.stake)}</p>`:''}${m.fin?'<p class="soft">Aggiunta a mano, senza il dettaglio delle mani.</p>':sheet(m)}<div class="foot" style="margin-top:8px">${m.fin||live()?'<span></span>':`<button class="lnk" data-reopen="${m.id}">Riapri dall’ultima mano</button>`}<button class="lnk" data-del="${m.id}">Elimina</button></div></div></details>`}).join(''):'<p class="void">Qui trovate ogni partita finita, mano per mano. Ne avete già giocate? Aggiungetele qui sotto.</p>';
 $('pn0').textContent=N(0);$('pn1').textContent=N(1)}
const mk=t=>{const d=new Date(t);return d.getFullYear()*12+d.getMonth()},mn=k=>new Date(Math.floor(k/12),k%12,1).toLocaleDateString('it-IT',{month:'long',year:'numeric'});
function sfide(){const k=mk(Date.now()),g=GARE[k%4],by={};ms.forEach(m=>(by[mk(when(m))]??=[]).push(m));const r=metr(by[k]||[]);
 $('gt').textContent=g[0];$('gd').textContent=g[1]+' Siamo a '+mn(k)+', e ogni mese la gara cambia.';$('gara').innerHTML=tug('gara del mese',r[0][g[2]],r[1][g[2]])+tug('partite vinte nel mese',r[0].w,r[1].w);
 const P=ms.filter(m=>m.done&&m.stake).sort((a,b)=>(!!a.paid-!!b.paid)||when(b)-when(a));
 $('pegni').innerHTML=P.length?P.map(m=>`<label class="row"><input type="checkbox" id="pg-${m.id}" data-paid="${m.id}" ${m.paid?'checked':''}><span><span class="${m.paid?'paid':''}">${esc(m.stake)}</span><br><span class="sm soft">Ha vinto ${esc(N(m.win))}, ${day(when(m))}</span></span></label>`).join(''):'<p class="void">Mettete una posta quando iniziate una partita: a fine partita il pegno finisce qui, finché non è pagato.</p>';
 const A=metr(ms);$('meds').innerHTML=MED.map(b=>{const v=[0,1].map(p=>A[p][b[2]]),got=v.map(x=>x>=b[3]);return`<div class="med"><svg viewBox="0 0 56 80" aria-hidden="true"><rect x=".5" y=".5" width="55" height="79" rx="7" fill="#fff" stroke="#d9d3de"/><rect x="5" y="5" width="46" height="70" rx="4" fill="${got[0]||got[1]?'var(--y)':'var(--pan)'}"/>${got[0]&&got[1]?seme('s',10,18,20,'#1f3fa8')+seme('h',26,40,20,'#c1122f'):got[0]?seme('s',12,24,32,'#1f3fa8'):got[1]?seme('h',12,24,32,'#c1122f'):seme('d',14,26,28,'#d9d3de')}</svg><div><h3>${b[0]}</h3><p class="sm soft">${b[1]}</p></div><div>${[0,1].map(p=>`<div class="pr ${p?'r':''}"><span>${esc(N(p))}</span><div><i style="width:${Math.min(100,v[p]/b[3]*100)}%"></i></div><b>${got[p]?'Presa':v[p]+' su '+b[3]}</b></div>`).join('')}</div></div>`}).join('');
 const old=Object.keys(by).map(Number).filter(x=>x<k).sort((a,b)=>b-a);
 $('albo').innerHTML=old.map(x=>{const z=metr(by[x]),h=GARE[x%4],c=(a,b)=>a===b?'pari':a>b?esc(N(0)):esc(N(1));return`<div class="row"><span><b>${mn(x)}</b><br><span class="sm soft">${h[0]}: ${c(z[0][h[2]],z[1][h[2]])}</span></span><b class="num" style="font-size:27px"><span class="a">${z[0].w}</span> – <span class="b">${z[1].w}</span></b></div>`}).join('')||'<p class="void">Il primo mese chiuso comparirà qui, con chi lo ha vinto.</p>'}
const TABS=['tavolo','storico','sfide','regole'],tab=()=>{const h=location.hash.slice(1);return TABS.includes(h)?h:'tavolo'};
function render(){const t=tab();TABS.forEach(x=>{$('v-'+x).hidden=x!==t;const a=document.querySelector(`nav a[href="#${x}"]`);x===t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});$('duel').hidden=t==='regole';duel(t);({tavolo,storico,sfide,regole(){}})[t]()}
/* parti fisse */
document.querySelectorAll('[data-figs]').forEach(f=>{const{figs:a,p}=f.dataset;f.setAttribute('aria-label','Figura del mazzo '+(+p?'rosso':'blu'));f.innerHTML=Object.keys(FIG).map(k=>`<label><input type="radio" name="${a}f${p}" id="${a}f${p}${k}" value="${k}" ${k===(+p?'regina':'re')?'checked':''}><span>${figura(k,+p,0)}${FIG[k]}</span></label>`).join('')});
const figOf=(a,p)=>document.querySelector(`[name=${a}f${p}]:checked`).value;
function fillSet(){if(!cfg)return;[0,1].forEach(p=>{$('c'+p).value=cfg.names[p];$('cf'+p+F(p)).checked=true});$('cim').checked=cfg.im!==false}
$('evl').innerHTML=Object.values(EV).map(e=>`<div>${ventaglio(e.art)}<div><h3>${e.n}</h3><p>${e.d}</p></div></div>`).join('');
$('pwl').innerHTML=Object.keys(PW).map(k=>`<div>${icona(k)}<div><h3>${PW[k].n}</h3><p>${PW[k].d}</p></div></div>`).join('');
$('mil').innerHTML=Object.values(MI).sort((a,b)=>a[1]-b[1]).map(e=>`<div><b>−${e[1]}</b><p>${e[0]}</p></div>`).join('');
$('pts').innerHTML=[['7c','Dal 2 al 10: il loro valore'],['Qh','J, Q e K: 10 punti'],['As','Asso: 11 punti'],['JJ','Jolly: 25 punti']].map(x=>`<div><svg viewBox="0 0 56 80" aria-hidden="true">${carta(x[0])}</svg>${x[1]}</div>`).join('');

/* ---------- segnare una mano ---------- */
const kn=k=>k==='F'?'JQK':k==='J'?'Jolly':k;
function openH(i=-1){const m=live();if(!m||!can())return;const h=m.hands[i];H=h?{id:m.id,i,n:m.hands.length,ev:h.ev,w:h.w,p:h.p,c:{...h.c},im:h.im,us:U(h,0).concat(U(h,1)).filter(k=>qd(k)!=='mano')}:{id:m.id,i:-1,n:m.hands.length,ev:m.cur.ev,w:null,p:0,c:{},im:false,us:[]};showH()}
function showH(){$('hpw').dataset.k='';$('hp').value=H.p||'';drawH();if(!$('dm').open)$('dm').showModal()}
const cards=()=>Object.keys(H.c).length>0;
function trial(){const m=ms.find(x=>x.id===H.id),o=H.i<0?m.cur:m.hands[H.i],w=H.w??0,h={w,p:H.p,c:H.c,im:H.im,imx:H.i<0?cfg.im!==false:o.imx,ev:H.ev||null,t:o.t||Date.now()};
 [0,1].forEach(p=>h['u'+p]=U(o,p).filter(k=>qd(k)==='mano').concat(H.w==null?[]:H.us.filter(k=>qd(k)===(p===w?'chiude':'perde'))));return h}
function drawH(){const m=ms.find(x=>x.id===H.id);if(!m)return $('dm').close();const l=1-H.w,k=H.w!=null;
 $('dmt').textContent=H.i<0?'Chi ha chiuso?':'Correggi la mano '+(H.i+1);[...$('pick').children].forEach((b,p)=>{const z=N(p)+F(p);if(b.dataset.z!==z){b.dataset.z=z;b.innerHTML=figura(F(p),p,1)+`<span>${esc(N(p))}</span>`}b.setAttribute('aria-pressed',H.w===p)});
 $('left').firstChild.textContent=k?'Carte rimaste a '+N(l):'Carte rimaste all’altro';
 /* poteri disponibili per chi ha chiuso e per chi ha perso */
 const av=k&&m.op.pow?[0,1].flatMap(p=>m['pw'+p].filter(x=>qd(x)===(p===H.w?'chiude':'perde')&&!used(m,p,x,H.i)).map(x=>[p,x])):[];H.us=H.us.filter(x=>av.some(a=>a[1]===x)&&(cards()||!['sc','jo'].includes(x)));
 const ak=H.w+av.join();if($('hpw').dataset.k!==ak){$('hpw').dataset.k=ak;$('hpw').innerHTML=av.map(([p,x])=>`<label class="tog"><input type="checkbox" id="hu-${x}" data-us="${x}"><span><b>${esc(N(p))} usa ${PW[x].n}</b><span class="soft sm"></span></span></label>`).join('')}
 $('hpw').querySelectorAll('input').forEach(i=>{const x=i.dataset.us,off=['sc','jo'].includes(x)&&!cards();i.checked=H.us.includes(x);i.disabled=off;i.nextSibling.lastChild.textContent=off?'Tocca le carte qui sopra per usarlo.':PW[x].d});
 if(cards()){H.p=conta(H.c,H.ev,H.us);$('hp').value=H.p}
 $('keys').innerHTML=KEYS.map(x=>`<button type="button" data-k="${x}" class="${x==='J'?'j':'AF357 9'.includes(x)?'r':''}" aria-label="${kn(x)}, ${val(x,H.ev,H.us)} punti">${kn(x)}${H.c[x]?`<i>${H.c[x]}</i>`:''}</button>`).join('');
 const h=trial();$('him').checked=H.im;$('imd').textContent=h.imx?'Ha calato tutto in un colpo: punti doppi.':'Ha calato tutto in un colpo.';
 if(k&&(H.p>0||cards())){const d=delta(h);$('prev').textContent=`${N(l)} prende ${d[l]} punti`+(d[l]!==H.p?` (in mano ne ha ${H.p})`:'')+(d[H.w]?`, ${N(H.w)} ne toglie ${-d[H.w]}`:'')+'.'}else $('prev').textContent=''}
$('pick').onclick=e=>{const b=e.target.closest('button');if(b){H.w=+b.dataset.w;H.us=[];drawH()}};
$('keys').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;H.c[k]=(H.c[k]||0)+1;drawH();$('keys').querySelector(`[data-k="${k}"]`).focus()};
$('hp').oninput=()=>{const v=$('hp').value;H.p=Math.max(0,Math.min(500,Math.round(+v)||0));H.c={};drawH()};
$('clr').onclick=()=>{H.c={};H.p=0;$('hp').value='';drawH()};
$('him').onchange=e=>{H.im=e.target.checked;drawH()};
$('hpw').onchange=e=>{const x=e.target.dataset.us;H.us=e.target.checked?H.us.concat(x):H.us.filter(k=>k!==x);drawH()};
$('hx').onclick=()=>$('dm').close();$('dm').onclose=()=>{H=null};
$('hf').onsubmit=e=>{e.preventDefault();if(H.w==null)return toast('Scegli chi ha chiuso.');if(!H.p&&!cards())return toast('Segna i punti rimasti all’altro.');
 const m=clone(ms.find(x=>x.id===H.id));if(m.done||m.hands.length!==H.n){$('dm').close();return toast('Questa mano è già stata segnata dall’altro telefono.')}
 const before=medals(ms),h=trial();if(H.i<0){m.hands.push(h);m.cur=fresh(m)}else m.hands[H.i]=h;peek=[0,0];$('dm').close();finish(m,before)};
$('hdel').onclick=()=>{const i=H.i,id=H.id;$('dm').close();ask('Eliminare la mano '+(i+1)+'?','Elimina',()=>{const m=clone(ms.find(x=>x.id===id));m.hands.splice(i,1);finish(m,medals(ms))})};
new MutationObserver(()=>{$('hdel').hidden=!H||H.i<0}).observe($('dm'),{attributes:true});
function finish(m,before){const t=tot(m).t,w=t[0]>=m.lim||t[1]>=m.lim?(t[0]<=t[1]?0:1):null;if(w!=null){m.done=true;m.win=w;m.end=Date.now()}put(m);
 const now=medals(ms),nw=[0,1].flatMap(p=>now[p].filter(x=>!before[p].includes(x)).map(x=>[p,x]));
 if(w==null){if(nw.length)toast('Nuova medaglia per '+nw.map(x=>N(x[0])+': '+x[1]).join(', '));return}
 const rain=Array.from({length:14},(_,i)=>`<svg class="rain" viewBox="0 0 24 24" style="left:${(i*37)%96}%;top:0;width:${16+i%4*5}px;animation-delay:${-(i*.43)%2.6}s"><path d="${SEMI['shdc'[i%4]]}" fill="${i%2?'#ffd02e':'#fff'}"/></svg>`).join('');
 $('dr').className=w?'r':'';$('drc').innerHTML=`<div class="stage">${figura(F(w),w,1).replace('slice','meet')}${rain}</div><h2>Vince ${esc(N(w))}</h2><p class="num x">${t.join(' – ').replace(/-/g,'−')}</p>${m.stake?`<p class="st"><b>${esc(m.stake)}</b><br><span class="sm">Lo trovate tra i pegni finché non è pagato.</span></p>`:''}${nw.map(x=>`<p><b>${esc(N(x[0]))}</b> prende la medaglia ${x[1]}</p>`).join('')}<button class="go" data-again="${m.id}">Rivincita</button><div class="foot"><button class="lnk" data-reopen="${m.id}">Annulla l’ultima mano</button><button class="lnk" data-x>Chiudi</button></div>`;$('dr').showModal();$('dr').scrollTop=0}

/* ---------- comandi ---------- */
let yes=null;function ask(t,l,f){$('dct').textContent=t;$('dcy').textContent=l;yes=f;$('dc').showModal()}
$('dcn').onclick=()=>$('dc').close();$('dcy').onclick=()=>{$('dc').close();yes?.()};
function start(lim,stake,op){const m={id:nid(),t:Date.now(),lim,stake,op,first:ms.length%2,hands:[],done:false};if(op.pow){m.pw0=mano3(op);m.pw1=mano3(op)}if(op.mis){const a=pesca([]);m.mis=[a,pesca([a.id])]}m.cur=fresh(m);peek=[0,0];put(m)}
$('setup').onsubmit=e=>{e.preventDefault();const n=[$('q0').value.trim(),$('q1').value.trim()];if(!n[0]||!n[1])return toast('Servono tutti e due i nomi.');if(can()){putCfg({names:n,fig:[figOf('q',0),figOf('q',1)],im:$('cim').checked});fillSet();scrollTo(0,0)}};
$('nuova').onsubmit=e=>{e.preventDefault();if(!can()||live())return;start(+document.querySelector('[name=lim]:checked').value,$('stake').value.trim(),{ev:$('o-ev').checked,pow:$('o-pow').checked,mis:$('o-mis').checked});$('stake').value='';scrollTo(0,0)};
$('idea').onclick=()=>$('stake').value=rnd(IDEE.filter(x=>x!==$('stake').value));
$('seg').onclick=()=>openH();
$('quit').onclick=()=>{const m=live();ask('Annullare la partita? Le mani segnate vanno perse.','Annulla la partita',()=>del(m.id))};
$('set').onsubmit=e=>{e.preventDefault();const n=[$('c0').value.trim(),$('c1').value.trim()];if(!n[0]||!n[1])return toast('Servono tutti e due i nomi.');if(can()){putCfg({names:n,fig:[figOf('c',0),figOf('c',1)],im:$('cim').checked});toast('Impostazioni salvate.')}};
$('past').onsubmit=e=>{e.preventDefault();if(!can())return;const f=[Math.round(+$('p0').value),Math.round(+$('p1').value)];if(f[0]===f[1])return toast('Il punteggio è pari: chi ha vinto?');const[y,mo,d]=$('pd').value.split('-').map(Number),t=new Date(y,mo-1,d,12).getTime();if(!(t<=Date.now()+864e5))return toast('Scegli un giorno già passato.');put(norm({id:nid(),t,end:t,lim:101,fin:f,done:true,win:f[0]<f[1]?0:1}));$('past').reset();$('old').open=false;toast('Partita aggiunta.')};
$('copia').onclick=async()=>{const s=JSON.stringify({scala40:1,cfg,ms});try{await navigator.clipboard.writeText(s);toast('Dati copiati. Incollali sull’altro dispositivo.')}catch{$('incolla').value=s;$('incolla').select();toast('Seleziona il testo nel riquadro e copialo.')}};
$('dati').onsubmit=e=>{e.preventDefault();if(!can())return;let d;try{d=JSON.parse($('incolla').value)}catch{}if(!d?.scala40||!Array.isArray(d.ms))return toast('Questo testo non contiene dati del segnapunti.');
 const L=live(),in_=d.ms.map(norm).filter(m=>m&&(m.done||!L||L.id===m.id));ask(`Unire ${in_.length===1?'una partita':in_.length+' partite'}? Quelle già presenti vengono aggiornate.`,'Unisci',()=>{if(!cfg&&d.cfg?.names){putCfg({names:[0,1].map(p=>String(d.cfg.names[p]||(p?'Rosso':'Blu')).slice(0,16)),fig:[0,1].map(p=>FIG[d.cfg.fig?.[p]]?d.cfg.fig[p]:p?'regina':'re'),im:d.cfg.im!==false});fillSet()}in_.forEach(put);$('incolla').value='';toast('Dati uniti.')})};
addEventListener('click',e=>{const b=e.target.closest('button[data-pw],button[data-pk],button[data-ok],button[data-sw],button[data-un],button[data-ed],button[data-del],button[data-reopen],button[data-again],button[data-x]');if(!b)return;const d=b.dataset,L=live(),m=L&&clone(L);
 if('x'in d)return $('dr').close();if(d.pk){peek[d.pk]=peek[d.pk]?0:1;return render()}if(!can())return;
 if(d.pw&&m){const u=m.cur['u'+d.p];if(d.pw==='re'){u.push('re');m.cur.ev=draw(m,[m.cur.ev])}else if(u.includes(d.pw))m.cur['u'+d.p]=u.filter(k=>k!==d.pw);else u.push(d.pw);put(m)}
 if(d.ok&&m)ask('Missione completata? '+N(+d.ok)+' toglie '+m.mis[d.ok].v+' punti.','Sì, completata',()=>{const x=clone(live()),bf=medals(ms);x.mis[d.ok].at=x.hands.length;peek[d.ok]=0;finish(x,bf)});
 if(d.sw&&m){m.mis[d.sw]={...pesca(m.mis.map(x=>x.id)),sw:true};put(m)}
 if(d.un&&m){m.mis[d.un].at=null;finish(m,medals(ms))}
 if(d.ed)openH(+d.ed);
 if(d.del)ask('Eliminare questa partita dallo storico?','Elimina',()=>del(d.del));
 if(d.reopen){$('dr').close();if(L)return toast('C’è già una partita in corso.');const o=clone(ms.find(x=>x.id===d.reopen)),h=o.hands.pop();o.done=false;delete o.win;delete o.end;delete o.paid;if(h)o.cur={ev:h.ev,u0:h.u0.filter(k=>qd(k)==='mano'),u1:h.u1.filter(k=>qd(k)==='mano')};put(o);location.hash='tavolo'}
 if(d.again){$('dr').close();if(L)return;const o=ms.find(x=>x.id===d.again);start(o.lim,'',o.op);location.hash='tavolo';scrollTo(0,0)}});
addEventListener('change',e=>{const i=e.target.dataset?.paid;if(!i)return;if(!can()){e.target.checked=!e.target.checked;return}const m=clone(ms.find(x=>x.id===i));m.paid=e.target.checked;put(m)});
addEventListener('hashchange',()=>{peek=[0,0];render();scrollTo(0,0)});

/* ---------- avvio ---------- */
const FI=['q0','q1','stake','p0','p1','pd','l101','l201','l301','o-ev','o-pow','o-mis'],hot=window.claude?.hot;
hot?.snapshot?.(()=>({f:FI.map(i=>/box|radio/.test($(i).type)?$(i).checked:$(i).value),H}));
let want=null;const sheetBack=()=>{if(want&&ready&&cfg&&live()?.id===want.id&&live().hands.length===want.n&&want.us){H=want;showH()}if(ready)want=null};
async function boot(d){d?.f?.forEach((v,j)=>{const e=$(FI[j]);v===!!v?e.checked=v:e.value=v});want=d?.H||null;render();
 const solo=!window.claude&&window.top===window;
 $('dove').textContent=solo?'Restano in questo browser, su questo dispositivo. Per spostarli o farne una copia, copiateli e incollateli altrove.':'Sono salvati nella pagina e li vede chi può aprirla. Qui potete copiarli o unire quelli di un altro dispositivo.';
 try{db=solo?locale():await window.claude?.use?.('db')||null}catch{db=null}
 if(!db){ready=true;$('note').textContent='In questa vista i dati non si salvano. Apri la pagina dal tuo account Claude.';return render()}
 let a=0,b=0;const tm=setTimeout(()=>$('note').textContent='Non riesco ancora a raggiungere i dati. Controlla la connessione.',10000),ok=()=>{if(a&&b&&!ready){ready=true;clearTimeout(tm);$('note').hidden=true}render();if(H&&$('dm').open)drawH();sheetBack()},err=()=>{clearTimeout(tm);ready=false;$('note').hidden=false;$('note').textContent='Collegamento perso. Ricarica la pagina per continuare.'};
 db.doc('config/main').onSnapshot(s=>{if(s.exists){const n=!cfg;cfg=clone(s.data());if(n)fillSet()}if(!s.metadata.fromCache)a=1;ok()},err);
 db.collection('matches').onSnapshot(s=>{ms=s.docs.map(x=>norm(clone(x.data()))).filter(Boolean);if(!s.metadata.fromCache)b=1;ok()},err);
 if(solo&&location.protocol==='https:'){const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.append(l);navigator.serviceWorker?.register('sw.js').catch(()=>{})}}
hot?.ready?hot.ready(boot):boot(hot?.data);
}
