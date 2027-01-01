/* Segnapunti Scala 40: stato, calcoli, disegno e salvataggio */
{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),clone=o=>JSON.parse(JSON.stringify(o)),rnd=a=>a[Math.floor(Math.random()*a.length)];
const KEYS=['A','2','3','4','5','6','7','8','9','10','F','J'],nu=x=>Number.isFinite(+x)?+x:0,b1=x=>x?1:0;

/* ---------- stato ---------- */
let db=null,cfg=null,ms=[],ready=false,H=null,q=Promise.resolve(),viste=[],lastEv='',tt;
const N=p=>cfg?.names?.[p]||(p?'Rosso':'Blu'),F=p=>FIG[cfg?.fig?.[p]]?cfg.fig[p]:p?'regina':'re',live=()=>ms.find(m=>!m.done),when=m=>m.end||m.t;
const U=(o,p)=>o?.['u'+p]||[],qd=k=>PW[k]?.q;

/* Rilegge una partita salvata: converte il formato della prima versione e scarta i campi non validi */
function norm(r){if(!r||!/^[\w-]{1,40}$/.test(r.id))return null;
 const up=(o,p,w)=>o?.['u'+p]?o['u'+p].filter(k=>PW[k]):['x2','re'].filter(k=>o?.[k]?.[p]).concat(o?.sh&&w===1-p?['sh']:[]);
 const ms_=x=>x&&missione(x.i)?{i:String(x.i),v:nu(x.v)||missione(x.i).v,r:x.r==='ok'||x.r==='ko'?x.r:null}:null,mi=(o,x)=>{[0,1].forEach(p=>{const y=ms_(x?.['s'+p]);if(y)o['s'+p]=y});return o};
 const m={id:r.id,t:nu(r.t),lim:nu(r.lim)||101,stake:String(r.stake||'').slice(0,80),first:b1(r.first),done:!!r.done,op:{ev:!!r.op?.ev,pow:!!r.op?.pow,mis:!!r.op?.mis,caos:!!r.op?.caos},
  hands:(r.hands||[]).map(h=>{const w=b1(h.w),c={};KEYS.forEach(k=>{if(nu(h.c?.[k])>0)c[k]=nu(h.c[k])});return mi({w,p:nu(h.p),c,im:!!h.im,imx:!!h.imx,k:Math.min(4,Math.max(1,Math.round(nu(h.k))||1)),ev:EV[h.ev]?h.ev:null,u0:up(h,0,w),u1:up(h,1,w),t:nu(h.t)},h)})};
 if(r.fin)m.fin=[nu(r.fin[0]),nu(r.fin[1])];if(m.done){m.win=b1(r.win);m.end=nu(r.end)||m.t}if(r.paid)m.paid=true;
 if(m.op.pow)[0,1].forEach(p=>{m['pw'+p]=(r['pw'+p]||['x2','re','sh']).filter(k=>PW[k]);m['dr'+p]=nu(r['dr'+p])});
 if(r.mis)m.mis=[0,1].map(p=>{const x=r.mis[p]||{};return{v:nu(x.v)||10,at:x.at==null?null:nu(x.at)}}); /* missioni della prima versione */
 m.cur=mi({ev:EV[r.cur?.ev]?r.cur.ev:null,u0:up(r.cur,0),u1:up(r.cur,1)},r.cur);return m}

/* ---------- calcoli ---------- */
/* Valore di una carta rimasta: a = imprevisto, u = azioni di chi ha perso, z = azioni di chi ha chiuso */
function val(k,a,u=[],z=[]){if(z.includes('ns'))u=[];const e=EV[a]||{};let v;if(e.flat!=null)v=e.flat;else if(k==='J')v=e.jolly??25;else if(k==='A')v=e.ace??11;else if(k==='F')v=e.fig??10;else{v=e.set?.[k]??+k;if(v<=5&&e.low!=null)v=e.low;else if(+k<10&&e.num!=null)v=e.num}
 if(k==='J'&&z.includes('tr'))v=Math.max(50,v);if(k==='F'&&z.includes('fp'))v=Math.max(15,v);if(k==='A'&&z.includes('aa'))v=Math.max(20,v);if(k==='J'&&u.includes('jo'))v=Math.min(10,v);if(k==='F'&&u.includes('fi'))v=Math.min(5,v);if(k==='A'&&u.includes('al'))v=Math.min(1,v);if(+k<=5&&u.includes('gr'))v=0;return u.includes('cf')?Math.min(5,v):v}
function conta(c,a,u=[],z=[]){let s=0,x=0;for(const k in c)if(c[k]>0){const v=val(k,a,u,z);s+=v*c[k];x=Math.max(x,v)}return u.includes('sc')&&!z.includes('ns')?s-x:s}
/* Caos: dopo 5 mani i punti di chi perde valgono doppio, dopo 10 triplo, dopo 15 quadruplo.
   Il moltiplicatore resta scritto nella mano (k), così correggerne una non sposta le altre */
const PASSO=5,livello=m=>m?.op?.caos?Math.min(3,Math.floor(m.hands.length/PASSO)):0;
/* Punti di una mano, senza le missioni. Tetti e minimi valgono sul totale, dopo i moltiplicatori */
function delta(h){const e=EV[h.ev]||{},w=h.w,l=1-w,has=(p,k)=>U(h,p).includes(k),dif=k=>has(l,k)&&!has(w,'ns'); /* dif: difese di chi ha perso */
 let x=h.p*Math.min(3,(e.mult||1)*(h.im&&h.imx?2:1)*(has(0,'x2')?2:1)*(has(1,'x2')?2:1))*(dif('af')?1:(h.k||1)+(has(w,'br')?1:0))*(has(w,'mz')?1.5:1);
 if(e.min)x=Math.max(e.min,x);if(has(w,'mi'))x=Math.max(30,x);if(e.cap)x=Math.min(e.cap,x);if(dif('te'))x=Math.min(25,x);if(dif('sh'))x/=2;
 const d=[0,0];d[l]=Math.max(0,Math.ceil(x)+(e.add||0)+(has(w,'co')?10:0)+(has(w,'si')?5:0)-(dif('sn')?10:0));d[w]=0-(e.closer||0)-(has(w,'bo')?10:0)-(has(w,'cs')?15:0)-(has(w,'si')?5:0);
 const passa=y=>{d[l]-=y;d[w]+=y};if(dif('rb'))passa(Math.min(10,d[l]));if(dif('me'))passa(Math.min(20,Math.floor(d[l]/2)));return d}
/* Punti della missione segreta: tolti se riesce, presi se l'altro la scopre */
function premio(h,p){const x=h['s'+p];if(!x)return 0;const v=x.v*(EV[h.ev]?.mm||1)*(U(h,p).includes('mp')?2:1);return x.r==='ok'?-v-(U(h,p).includes('sr')?5:0):x.r==='ko'?(U(h,p).includes('im')?0:v):0}
function tot(m){if(m.fin)return{t:m.fin.slice(),rows:[]};const t=[0,0],rows=[],mi=n=>(m.mis||[]).forEach((x,p)=>{if(x.at!=null&&Math.min(x.at,m.hands.length)===n){t[p]-=x.v;rows.push({p,v:x.v,t:t.slice()})}});mi(0);
 m.hands.forEach((h,i)=>{const d=delta(h);[0,1].forEach(p=>t[p]+=d[p]+=premio(h,p));rows.push({h,i,d,t:t.slice()});mi(i+1)});return{t,rows}}
const used=(m,p,k,skip=-1)=>m.hands.some((h,i)=>i!==skip&&U(h,p).includes(k))||U(m.cur,p).includes(k);
function metr(list){const r=[0,1].map(()=>({w:0,capp:0,rim:0,s:0,smax:0,hs:0,hmax:0,im:0,maz:0,mis:0,filo:0,mar:0,solo:0,hc:0,giv:0,pt:0,n:0,sma:0,ps:0,pmax:0}));
 [...list].sort((a,b)=>when(a)-when(b)).forEach(m=>{const T=tot(m);
  m.hands.forEach(h=>{const c=r[h.w],o=r[1-h.w],d=delta(h)[1-h.w];c.hc++;c.hs++;c.hmax=Math.max(c.hmax,c.hs);o.hs=0;if(h.im)c.im++;c.giv+=d;c.maz=Math.max(c.maz,d);o.pt+=d;c.n++;o.n++;[0,1].forEach(p=>{const x=h['s'+p]?.r,z=r[p];if(x==='ok'){z.mis++;z.ps++;z.pmax=Math.max(z.pmax,z.ps)}if(x==='ko'){r[1-p].sma++;z.ps=0}})});
  (m.mis||[]).forEach((x,p)=>{if(x.at!=null)r[p].mis++});
  if(m.done){const w=m.win,l=1-w,c=r[w];c.w++;c.s++;c.smax=Math.max(c.smax,c.s);r[l].s=0;if(T.t[w]<=20)c.capp++;if(T.rows.some(x=>x.t[w]-x.t[l]>=50))c.rim++;
   if(!m.fin){if(T.t[w]>=m.lim-10)c.filo++;if(m.hands.length>=12)c.mar++;if(m.op.pow&&!m.hands.some(h=>U(h,w).length))c.solo++}}});return r}
const medals=list=>{const r=metr(list);return[0,1].map(p=>MED.filter(b=>r[p][b[2]]>=b[3]).map(b=>b[0]))};
const serve=(x,op)=>!x.need||op[x.need];
function draw(m,not){const past=m.hands.slice(-60).map(h=>h.ev).concat(not||[]);return rnd(Object.keys(EV).filter(k=>!past.includes(k)&&serve(EV[k],m.op)))}
/* Missioni: prima quelle mai uscite, poi le più vecchie. viste tiene l'ordine di uscita, dalla più lontana */
function pescaM(n=1){const gia=new Set(viste),mai=ogniMissione.filter(i=>!gia.has(i)),out=[];
 for(let j=0;j<n;j++){const fam=viste.slice(-4).map(i=>i[0]);let pool=(mai.length>=12?mai:mai.concat(viste.slice(0,150))).filter(i=>!out.includes(i));const altre=pool.filter(i=>!fam.includes(i[0]));if(altre.length)pool=altre;
  const f=rnd([...new Set(pool.map(i=>i[0]))].flatMap(k=>Array(Math.ceil(Math.sqrt(pool.filter(i=>i[0]===k).length))).fill(k))),i=rnd(pool.filter(x=>x[0]===f));out.push(i);viste=viste.filter(x=>x!==i).concat(i);const z=mai.indexOf(i);if(z>=0)mai.splice(z,1)}
 const l=viste.slice();wr(()=>db.doc('config/viste').set({l}));return out.map(i=>({i,v:missione(i).v,r:null}))}
function fresh(m,not){const c={ev:m.op.ev?draw(m,not):null,u0:[],u1:[]};if(m.op.mis)[c.s0,c.s1]=pescaM(2);return c}
/* Tre azioni a testa: una da usare durante la mano, una per i punti, una a caso. Poi una nuova ogni 5 mani */
const OGNI=5,azioni=op=>Object.keys(PW).filter(k=>serve(PW[k],op));
function mano3(op){const all=azioni(op),a=rnd(all.filter(k=>qd(k)==='mano')),b=rnd(all.filter(k=>qd(k)!=='mano')),c=rnd(all.filter(k=>k!==a&&k!==b));return[a,b,c]}
const daPescare=(m,p)=>m.op.pow&&azioni(m.op).some(k=>!m['pw'+p].includes(k))?Math.max(0,Math.floor(m.hands.length/OGNI)-m['dr'+p]):0;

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
/* Scena del livello di caos: cielo, terreno, diorami e colori dei comandi cambiano insieme */
let cOra=0;const CIELO=['#266894','#54264f','#2a0c1c','#120406'],sfx=c=>c?'-c'+c:'';
function scena(c){if(c===cOra)return;cOra=c;const R=document.documentElement;c?R.dataset.caos=c:delete R.dataset.caos;document.querySelector('meta[name=theme-color]').content=CIELO[c];
 [0,1].forEach(p=>{$('k'+p).querySelector('.fondo').src=`img/fondo-${p}${sfx(c)}.webp`;$('k'+p).querySelector('.fronde img').src=`img/fronde-${p}${sfx(c)}.webp`;$('k'+p).querySelector('.raggi').src=c?'img/sole-c.webp':'img/sole.webp'});
 $('brace').innerHTML=Array.from({length:[0,9,16,24][c]},(_,i)=>`<i style="left:${(i*41+7)%100}%;width:${4+i*7%6}px;height:${4+i*7%6}px;animation-duration:${6+i*5%7}s;animation-delay:-${i*1.7%11}s"></i>`).join('')}
/* Scarica in anticipo le immagini del livello che sta per arrivare */
let pronto=0;function anticipa(m){const c=livello(m)+1;if(!m.op.caos||c>3||c<=pronto||m.hands.length%PASSO<PASSO-2)return;pronto=c;const s=sfx(c),l=[`cielo${s}`,`prato${s}`,'sole-c'];[0,1].forEach(p=>{l.push(`fondo-${p}${s}`,`fronde-${p}${s}`,`cielo-${p}${s}`);if(c>1)[1,0,-1].forEach(u=>l.push(`${F(p)}-${p}-${u}-i`))});l.forEach(n=>new Image().src=`img/${n}.webp`)}
const info=(t,k,n)=>`<button type="button" class="spi" data-in="${t}${k}" aria-label="Spiegazione di ${n}"><span>i</span></button>`;
const spiega=(q,d,e)=>`<dl class="spiega">${q?`<div><dt>Quando</dt><dd>${q}</dd></div>`:''}<div><dt>Nel dettaglio</dt><dd>${d}</dd></div>${e?`<div><dt>Esempio</dt><dd>${e}</dd></div>`:''}</dl>`;
const day=t=>new Date(t).toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'});
function duel(tab){const m=live(),r=metr(ms);let v,g,b,risk=[0,0],u=[0,0];const cs=tab==='tavolo'&&cfg?livello(m):0;scena(cs);
 if(tab==='tavolo'&&m&&cfg){const T=tot(m).t;v=T;g=T.map(x=>'Mancano '+Math.max(0,m.lim-x)+' a '+m.lim);b=T.map(x=>x/m.lim);risk=T.map(x=>m.lim-x<=25);u=[0,1].map(p=>risk[p]?-1:T[p]<T[1-p]?1:0)}
 else{if(tab==='sfide'){v=medals(ms).map(x=>x.length);g=v.map(x=>(x===1?'medaglia':'medaglie')+' su '+MED.length);b=v.map(x=>x/MED.length)}
 else{v=r.map(x=>x.w);g=v.map(x=>x===1?'partita vinta':'partite vinte');const s=v[0]+v[1];b=v.map(x=>s?x/s:0)}u=[0,1].map(p=>v[p]>v[1-p]?1:0)}
 [0,1].forEach(p=>{$('n'+p).textContent=cfg?N(p):(p?'Mazzo rosso':'Mazzo blu');$('s'+p).textContent=String(v[p]).replace('-','−');$('g'+p).textContent=g[p];$('b'+p).firstChild.style.width=Math.min(100,Math.max(0,b[p]*100))+'%';$('k'+p).classList.toggle('risk',!!risk[p]);
  const inf=cs>1,k=F(p)+u[p]+inf;if($('f'+p).dataset.k!==k){$('f'+p).dataset.k=k;const o=$('f'+p).querySelector('.fig');o?o.replaceWith(Object.assign(document.createRange().createContextualFragment(figura(F(p),p,u[p],inf)).firstChild)):$('f'+p).querySelector('.posa').innerHTML=figura(F(p),p,u[p],inf)}$('k'+p).classList.toggle('sole',u[p]>0)})}
const tug=(l,a,b,fa=a,fb=b)=>`<div class="tug"><div><b class="num a">${fa}</b><span>${l}</span><b class="num b">${fb}</b></div><p>${a+b>0?`<i style="width:${a/(a+b)*100}%"></i><i></i>`:''}</p></div>`;
const esito=(h,lungo)=>[0,1].map(p=>{const x=h['s'+p];return x?.r?lungo?`${esc(N(p))}, missione ${x.r==='ok'?'riuscita':'scoperta'}: ${testoM(x.i,p)}`:`${esc(N(p))}: missione ${x.r==='ok'?'riuscita':'scoperta'}`:''}).filter(Boolean);
const testoM=(i,p)=>esc(missione(i).x.replaceAll(' a {a}',/^[aà]/i.test(N(1-p))?' ad {a}':' a {a}').replaceAll('{a}',N(1-p)));
function sheet(m,edit){const T=tot(m);if(!T.rows.length)return'<p class="void">Ancora nessuna mano. Date le carte e giocate la prima.</p>';
 const n=x=>String(x).replace('-','−'),c=(x,p,s)=>`<td class="t"><b class="num ${p?'b':'a'}">${n(x.t[p])}</b><span class="sm soft">${s}</span></td>`,sg=d=>d>0?'+'+d:d<0?'−'+-d:'0';
 return`<table><thead><tr><th>Mano</th><th class="t">${esc(N(0))}</th><th class="t">${esc(N(1))}</th>${edit?'<th></th>':''}</tr></thead><tbody>${T.rows.map(x=>x.h?`<tr><td><b class="num">${x.i+1}</b></td>${[0,1].map(p=>c(x,p,x.h.w===p&&!x.d[p]?'chiude':sg(x.d[p]))).join('')}${edit?`<td class="x"><button data-ed="${x.i}" aria-label="Correggi la mano ${x.i+1}">Correggi</button></td>`:''}</tr>${(z=>z?`<tr class="mm"><td colspan="4" class="sm">${z}</td></tr>`:'')([EV[x.h.ev]&&x.h.ev!=='tregua'?EV[x.h.ev].n:'',x.h.k>1?'caos ×'+x.h.k:'',x.h.im?'chiusa in mano':'',...[0,1].flatMap(p=>U(x.h,p).map(k=>PW[k].n+' di '+esc(N(p))))].filter(Boolean).concat(edit?esito(x.h):[]).join(', ')+(edit?'':esito(x.h,true).map(t=>'<br>'+t).join('')))}`:`<tr><td class="sm">Missione di ${esc(N(x.p))}</td>${[0,1].map(p=>c(x,p,p===x.p?'−'+x.v:'&nbsp;')).join('')}${edit?'<td></td>':''}</tr>`).join('')}</tbody></table>`}
function tavolo(){const m=live();$('setup').hidden=!ready||!!cfg;$('nuova').hidden=!cfg||!!m||!ready;$('live').hidden=!cfg||!m;if(!m||!cfg)return;
 const n=m.hands.length+1,sw=[0,1].filter(p=>U(m.cur,p).includes('ma')).length,dl=N((m.first+m.hands.length+sw)%2),e=EV[m.cur.ev],key=m.id+n+(m.cur.ev||''),on=[0,1].flatMap(p=>U(m.cur,p).map(k=>esc(N(p))+': '+PW[k].n));
 $('ev').innerHTML=`<div><p class="sm" style="font-weight:600">Mano ${n}, dà le carte ${esc(dl)}</p><h2>${e?e.n:'Si gioca'}</h2>${e?info('e',m.cur.ev,e.n):''}<p>${e?e.d:'Regole classiche, apertura a 40 punti.'}</p></div>${ventaglio(e?e.art:['Js','Qh','Kc'])}${livello(m)?`<p class="on"><b class="cx">Caos ×${1+livello(m)}</b> Chi perde la mano prende ${['','il doppio','il triplo','il quadruplo'][livello(m)]} dei punti.</p>`:''}${on.length?`<p class="on">In gioco: ${on.join(', ')}</p>`:''}`;anticipa(m);
 if(key!==lastEv){$('ev').classList.remove('deal');void $('ev').offsetWidth;$('ev').classList.add('deal');lastEv=key}else $('ev').classList.remove('deal');
 $('pl').hidden=!m.op.pow&&!m.op.mis;
 $('pl').innerHTML=[0,1].map(p=>{let h=`<div class="carta"><h3 class="${p?'b':'a'}">${esc(N(p))}</h3>`;
  if(m.op.mis){const x=m.cur['s'+p],v=x?premio({...m.cur,['s'+p]:{...x,r:'ok'}},p):0;h+=!x?'<p class="sm soft">La missione segreta arriva dalla prossima mano.</p>':x.r?`<button class="busta fatta" data-bu="${p}"><span class="timbro ${x.r}">${x.r==='ok'?'Riuscita':'Scoperta'}</span><span><b>${x.r==='ok'?'−'+-v:'+'+premio(m.cur,p)} a fine mano</b><small>Tocca per rivedere</small></span></button>`:`<button class="busta" data-bu="${p}"><img src="img/busta-${p}.webp" alt="" width="420" height="285"><span><b>Missione segreta</b><small>Solo per ${esc(N(p))}, vale ${-v}</small></span></button>`}
  if(m.op.pow){const nd=daPescare(m,p),L=m['pw'+p].filter(k=>!used(m,p,k)||(U(m.cur,p).includes(k)&&!['re','mu','sg'].includes(k))),out=m['pw'+p].filter(k=>!L.includes(k));
   if(nd)h+=`<button class="go pesca" data-dr="${p}">Pesca un’azione</button>`;
   h+=L.map(k=>{const act=U(m.cur,p).includes(k);return`<button class="pw ${act?'on':''}" data-az="${k}" data-p="${p}">${icona(k)}<span>${PW[k].n}<small>${act?'In gioco':PW[k].s}</small></span><i class="ii" aria-hidden="true">i</i></button>`}).join('')||'<p class="sm soft">Nessuna azione da giocare.</p>';
   if(out.length)h+=`<p class="sm soft">Usate: ${out.map(k=>PW[k].n).join(', ')}</p>`}
  return h+'</div>'}).join('');
 {const r=OGNI-m.hands.length%OGNI,c=livello(m),pe=m.op.pow&&[0,1].some(p=>daPescare(m,p)),w=[m.op.pow?'nuova azione a testa':'',m.op.caos&&c<3?'caos ×'+(c+2):''].filter(Boolean).join(' e ');$('prox').hidden=!w&&!pe;
  $('prox').innerHTML=`<span>${pe?'C’è una nuova azione da pescare':`Tra ${r===1?'una mano':r+' mani'}: ${w}`}</span><i>${Array.from({length:OGNI},(_,i)=>`<b class="${i<m.hands.length%OGNI?'s':''}"></b>`).join('')}</i>`;$('caosi').hidden=!!m.op.caos}
 $('sheet').innerHTML=sheet(m,true);$('posta').innerHTML=m.stake?`<b>Posta:</b> ${esc(m.stake)}`:''}
function storico(){const r=metr(ms),D=ms.filter(m=>m.done).sort((a,b)=>when(b)-when(a)),f=x=>x.n?(x.pt/x.n):0,s=v=>v.toLocaleString('it-IT',{maximumFractionDigits:1});
 $('tugs').innerHTML=tug('partite vinte',r[0].w,r[1].w)+tug('vittorie di fila, record',r[0].smax,r[1].smax)+tug('mani chiuse',r[0].hc,r[1].hc)+tug('chiusure in mano',r[0].im,r[1].im)+tug('missioni riuscite',r[0].mis,r[1].mis)+tug('missioni smascherate',r[0].sma,r[1].sma)+tug('punti presi a mano, in media',f(r[0]),f(r[1]),s(f(r[0])),s(f(r[1])))+tug('mano più pesante inflitta',r[0].maz,r[1].maz);
 const op=new Set([...document.querySelectorAll('#list details[open]')].map(d=>d.id));
 $('list').innerHTML=D.length?D.map(m=>{const t=tot(m).t;return`<details id="d-${m.id}" ${op.has('d-'+m.id)?'open':''}><summary><span><b class="${m.win?'b':'a'}">Vince ${esc(N(m.win))}</b><span class="sm soft">${day(when(m))}${m.fin?'':', '+m.hands.length+(m.hands.length===1?' mano':' mani')}</span></span><span class="num"><span class="a">${String(t[0]).replace('-','−')}</span> – <span class="b">${String(t[1]).replace('-','−')}</span></span></summary><div>${m.stake?`<p style="margin-bottom:10px"><b>Posta:</b> ${esc(m.stake)}</p>`:''}${m.fin?'<p class="soft">Aggiunta a mano, senza il dettaglio delle mani.</p>':sheet(m)}<div class="foot" style="margin-top:8px">${m.fin||live()?'<span></span>':`<button class="lnk" data-reopen="${m.id}">Riapri dall’ultima mano</button>`}<button class="lnk" data-del="${m.id}">Elimina</button></div></div></details>`}).join(''):'<p class="void">Qui trovate ogni partita finita, mano per mano. Ne avete già giocate? Aggiungetele qui sotto.</p>';
 $('pn0').textContent=N(0);$('pn1').textContent=N(1)}
const mk=t=>{const d=new Date(t);return d.getFullYear()*12+d.getMonth()},mn=k=>new Date(Math.floor(k/12),k%12,1).toLocaleDateString('it-IT',{month:'long',year:'numeric'});
function sfide(){const k=mk(Date.now()),g=GARE[k%4],by={};ms.forEach(m=>(by[mk(when(m))]??=[]).push(m));const r=metr(by[k]||[]);
 $('gt').textContent=g[0];$('gd').textContent=g[1]+' Siamo a '+mn(k)+', e ogni mese la gara cambia.';$('gara').innerHTML=tug('gara del mese',r[0][g[2]],r[1][g[2]])+tug('partite vinte nel mese',r[0].w,r[1].w);
 const P=ms.filter(m=>m.done&&m.stake).sort((a,b)=>(!!a.paid-!!b.paid)||when(b)-when(a));
 $('pegni').innerHTML=P.length?P.map(m=>`<label class="row"><input type="checkbox" id="pg-${m.id}" data-paid="${m.id}" ${m.paid?'checked':''}><span><span class="${m.paid?'paid':''}">${esc(m.stake)}</span><br><span class="sm soft">Ha vinto ${esc(N(m.win))}, ${day(when(m))}</span></span></label>`).join(''):'<p class="void">Mettete una posta quando iniziate una partita: a fine partita il pegno finisce qui, finché non è pagato.</p>';
 const A=metr(ms);$('meds').innerHTML=MED.map(b=>{const v=[0,1].map(p=>A[p][b[2]]),got=v.map(x=>x>=b[3]);return`<div class="med"><svg viewBox="0 0 56 80" aria-hidden="true"><rect x=".5" y=".5" width="55" height="79" rx="7" fill="#fff" stroke="#d9d3de"/><rect x="5" y="5" width="46" height="70" rx="4" fill="${got[0]||got[1]?'var(--y)':'var(--cava)'}"/>${got[0]&&got[1]?seme('s',10,18,20,'#1f3fa8')+seme('h',26,40,20,'#c1122f'):got[0]?seme('s',12,24,32,'#1f3fa8'):got[1]?seme('h',12,24,32,'#c1122f'):seme('d',14,26,28,'#d9d3de')}</svg><div><h3>${b[0]}</h3><p class="sm soft">${b[1]}</p></div><div>${[0,1].map(p=>`<div class="pr ${p?'r':''}"><span>${esc(N(p))}</span><div><i style="width:${Math.min(100,v[p]/b[3]*100)}%"></i></div><b>${got[p]?'Presa':v[p]+' su '+b[3]}</b></div>`).join('')}</div></div>`}).join('');
 const old=Object.keys(by).map(Number).filter(x=>x<k).sort((a,b)=>b-a);
 $('albo').innerHTML=old.map(x=>{const z=metr(by[x]),h=GARE[x%4],c=(a,b)=>a===b?'pari':a>b?esc(N(0)):esc(N(1));return`<div class="row"><span><b>${mn(x)}</b><br><span class="sm soft">${h[0]}: ${c(z[0][h[2]],z[1][h[2]])}</span></span><b class="num" style="font-size:27px"><span class="a">${z[0].w}</span> – <span class="b">${z[1].w}</span></b></div>`}).join('')||'<p class="void">Il primo mese chiuso comparirà qui, con chi lo ha vinto.</p>'}
const TABS=['tavolo','storico','sfide','regole'],tab=()=>{const h=location.hash.slice(1);return TABS.includes(h)?h:'tavolo'};
function render(){const t=tab();TABS.forEach(x=>{$('v-'+x).hidden=x!==t;const a=document.querySelector(`nav a[href="#${x}"]`);x===t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});$('duel').hidden=t==='regole';duel(t);({tavolo,storico,sfide,regole(){}})[t]()}
/* parti fisse */
document.querySelectorAll('[data-figs]').forEach(f=>{const{figs:a,p}=f.dataset;f.setAttribute('aria-label','Figura del mazzo '+(+p?'rosso':'blu'));f.innerHTML=Object.keys(FIG).map(k=>`<label><input type="radio" name="${a}f${p}" id="${a}f${p}${k}" value="${k}" ${k===(+p?'regina':'re')?'checked':''}><span>${figura(k,+p,0)}${FIG[k]}</span></label>`).join('')});
const figOf=(a,p)=>document.querySelector(`[name=${a}f${p}]:checked`).value;
function fillSet(){if(!cfg)return;[0,1].forEach(p=>{$('c'+p).value=cfg.names[p];$('cf'+p+F(p)).checked=true});$('cim').checked=cfg.im!==false}
$('evl').innerHTML=Object.entries(EV).map(([k,e])=>`<div>${ventaglio(e.art)}<div><h3>${e.n}</h3><p>${e.d}</p></div>${info('e',k,e.n)}</div>`).join('');
$('pwl').innerHTML=Object.keys(PW).map(k=>`<div>${icona(k)}<div><h3>${PW[k].n}</h3><p>${PW[k].d}</p></div>${info('p',k,PW[k].n)}</div>`).join('');
$('conta').textContent=ogniMissione.length.toLocaleString('it-IT');$('npw').textContent=Object.keys(PW).length;$('nev').textContent=Object.keys(EV).length;
$('pts').innerHTML=[['7c','Dal 2 al 10: il loro valore'],['Qh','J, Q e K: 10 punti'],['As','Asso: 11 punti'],['JJ','Jolly: 25 punti']].map(x=>`<div><svg viewBox="0 0 56 80" aria-hidden="true">${carta(x[0])}</svg>${x[1]}</div>`).join('');

/* ---------- segnare una mano ---------- */
const CARTE=['sc','jo','fi','al','tr','gr','cf','fp','aa']; /* azioni che cambiano il valore delle carte: servono le carte, non il totale */
const kn=k=>k==='F'?'JQK':k==='J'?'Jolly':k;
function openH(i=-1){const m=live();if(!m||!can())return;const h=m.hands[i];H=h?{liv:9,id:m.id,i,n:m.hands.length,ev:h.ev,w:h.w,p:h.p,c:{...h.c},im:h.im,s:[0,1].map(p=>h['s'+p]?.r||null),us:U(h,0).concat(U(h,1)).filter(k=>qd(k)!=='mano')}:{liv:livello(m),id:m.id,s:[0,1].map(p=>m.cur['s'+p]?.r||null),i:-1,n:m.hands.length,ev:m.cur.ev,w:null,p:0,c:{},im:false,us:[]};showH()}
function showH(){$('hpw').dataset.k='';$('hp').value=H.p||'';drawH();if(!$('dm').open)$('dm').showModal()}
const cards=()=>Object.keys(H.c).length>0;
function trial(){const m=ms.find(x=>x.id===H.id),o=H.i<0?m.cur:m.hands[H.i],w=H.w??0,h={w,p:H.p,c:H.c,im:H.im,imx:H.i<0?cfg.im!==false:o.imx,k:H.i<0?1+livello(m):o.k||1,ev:H.ev||null,t:o.t||Date.now()};
 [0,1].forEach(p=>{h['u'+p]=U(o,p).filter(k=>qd(k)==='mano').concat(H.w==null?[]:H.us.filter(k=>qd(k)===(p===w?'chiude':'perde')));if(o['s'+p])h['s'+p]={...o['s'+p],r:H.s[p]}});return h}
function drawH(){const m=ms.find(x=>x.id===H.id);if(!m)return $('dm').close();const l=1-H.w,k=H.w!=null;
 $('dmt').textContent=H.i<0?'Chi ha chiuso?':'Correggi la mano '+(H.i+1);[...$('pick').children].forEach((b,p)=>{const z=N(p)+F(p);if(b.dataset.z!==z){b.dataset.z=z;b.innerHTML=figura(F(p),p,1)+`<span>${esc(N(p))}</span>`}b.setAttribute('aria-pressed',H.w===p)});
 $('left').firstChild.textContent=k?'Carte rimaste a '+N(l):'Carte rimaste all’altro';
 /* poteri disponibili per chi ha chiuso e per chi ha perso */
 const av=k&&m.op.pow?[0,1].flatMap(p=>m['pw'+p].filter(x=>qd(x)===(p===H.w?'chiude':'perde')&&!used(m,p,x,H.i)).map(x=>[p,x])):[];H.us=H.us.filter(x=>av.some(a=>a[1]===x)&&(cards()||!CARTE.includes(x)));
 const ak=H.w+av.join();if($('hpw').dataset.k!==ak){$('hpw').dataset.k=ak;$('hpw').innerHTML=av.map(([p,x])=>`<div class="togi"><label class="tog"><input type="checkbox" id="hu-${x}" data-us="${x}"><span><b>${esc(N(p))} usa ${PW[x].n}</b><span class="soft sm"></span></span></label>${info('p',x,PW[x].n)}</div>`).join('')}
 $('hpw').querySelectorAll('input').forEach(i=>{const x=i.dataset.us,off=CARTE.includes(x)&&!cards();i.checked=H.us.includes(x);i.disabled=off;i.nextSibling.lastChild.textContent=off?'Tocca le carte qui sopra per usarlo.':PW[x].d});
 const ul=H.us.filter(x=>qd(x)==='perde'),uz=H.us.filter(x=>qd(x)==='chiude');if(cards()){H.p=conta(H.c,H.ev,ul,uz);$('hp').value=H.p}
 $('keys').innerHTML=KEYS.map(x=>`<button type="button" data-k="${x}" class="${x==='J'?'j':'AF357 9'.includes(x)?'r':''}" aria-label="${kn(x)}, ${val(x,H.ev,ul,uz)} punti">${kn(x)}${H.c[x]?`<i>${H.c[x]}</i>`:''}</button>`).join('');
 const h=trial();$('him').checked=H.im;$('imd').textContent=h.imx?'Ha calato tutto in un colpo: punti doppi.':'Ha calato tutto in un colpo.';
 $('hms').hidden=!h.s0&&!h.s1;$('hms').querySelectorAll('fieldset').forEach((f,p)=>{f.hidden=!h['s'+p];f.firstElementChild.textContent='Missione di '+N(p);f.querySelectorAll('input').forEach(i=>i.checked=i.value===(H.s[p]||''))});
 if(k&&(H.p>0||cards())){const d=delta(h),z=[0,1].map(p=>d[p]+premio(h,p)),f=p=>z[p]<0?`${N(p)} toglie ${-z[p]}`:z[p]?`${N(p)} prende ${z[p]}`:`${N(p)} non prende punti`;$('prev').textContent=f(l)+', '+f(H.w)+'.'}else $('prev').textContent=''}
$('hms').onchange=e=>{H.s[+e.target.dataset.p]=e.target.value||null;drawH()};
$('pick').onclick=e=>{const b=e.target.closest('button');if(b){H.w=+b.dataset.w;H.us=[];drawH()}};
$('keys').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;H.c[k]=(H.c[k]||0)+1;drawH();$('keys').querySelector(`[data-k="${k}"]`).focus()};
$('hp').oninput=()=>{const v=$('hp').value;H.p=Math.max(0,Math.min(500,Math.round(+v)||0));H.c={};drawH()};
$('clr').onclick=()=>{H.c={};H.p=0;$('hp').value='';drawH()};
$('him').onchange=e=>{H.im=e.target.checked;drawH()};
$('hpw').onchange=e=>{const x=e.target.dataset.us;H.us=e.target.checked?H.us.concat(x):H.us.filter(k=>k!==x);drawH()};
$('hx').onclick=()=>$('dm').close();$('dm').onclose=()=>{H=null};
$('hf').onsubmit=e=>{e.preventDefault();if(H.w==null)return toast('Scegli chi ha chiuso.');if(!H.p&&!cards())return toast('Segna i punti rimasti all’altro.');
 const m=clone(ms.find(x=>x.id===H.id));if(m.done||m.hands.length!==H.n){$('dm').close();return toast('Questa mano è già stata segnata dall’altro telefono.')}
 const before=medals(ms),h=trial();if(H.i<0){m.hands.push(h);m.cur=fresh(m)}else m.hands[H.i]=h;const su=livello(m)>H.liv;$('dm').close();finish(m,before);if(su&&!m.done)entraCaos(livello(m))};
$('hdel').onclick=()=>{const i=H.i,id=H.id;$('dm').close();ask('Eliminare la mano '+(i+1)+'?','Elimina',()=>{const m=clone(ms.find(x=>x.id===id));m.hands.splice(i,1);finish(m,medals(ms))})};
new MutationObserver(()=>{$('hdel').hidden=!H||H.i<0}).observe($('dm'),{attributes:true});
function finish(m,before){const t=tot(m).t,lw=m.hands.at(-1)?.w??0,w=t[0]>=m.lim||t[1]>=m.lim?(t[0]===t[1]?lw:t[0]<t[1]?0:1):null;if(w!=null){m.done=true;m.win=w;m.end=Date.now()}put(m);
 const now=medals(ms),nw=[0,1].flatMap(p=>now[p].filter(x=>!before[p].includes(x)).map(x=>[p,x]));
 if(w==null){if(nw.length)toast('Nuova medaglia per '+nw.map(x=>N(x[0])+': '+x[1]).join(', '));return}
 const rain=Array.from({length:14},(_,i)=>`<svg class="rain" viewBox="0 0 24 24" style="left:${(i*37)%96}%;top:0;width:${16+i%4*5}px;animation-delay:${-(i*.43)%2.6}s"><path d="${SEMI['shdc'[i%4]]}" fill="${i%2?'#ffd02e':'#fff'}"/></svg>`).join('');
 $('dr').className=w?'r':'';$('drc').innerHTML=`<div class="stage"><img class="raggi" src="img/sole.webp" alt="">${figura(F(w),w,1)}${rain}</div><h2>Vince ${esc(N(w))}</h2><p class="num x">${t.join(' – ').replace(/-/g,'−')}</p>${m.stake?`<p class="st"><b>${esc(m.stake)}</b><br><span class="sm">Lo trovate tra i pegni finché non è pagato.</span></p>`:''}${nw.map(x=>`<p><b>${esc(N(x[0]))}</b> prende la medaglia ${x[1]}</p>`).join('')}<button class="go" data-again="${m.id}">Rivincita</button><div class="foot"><button class="lnk" data-reopen="${m.id}">Annulla l’ultima mano</button><button class="lnk" data-x>Chiudi</button></div>`;$('dr').showModal();$('dr').scrollTop=0}

function entraCaos(c){apri(`<div class="boato">×${c+1}</div><h2>${['','Si scalda l’aria','Si apre la terra','Benvenuti all’inferno'][c]}</h2><p>Da adesso chi perde la mano prende ${['','il doppio','il triplo','il quadruplo'][c]} dei punti.${c===3?' È l’ultimo livello.':''}</p><button class="go" data-x>Si continua</button>`,'cc')}
/* ---------- comandi ---------- */
let yes=null;function ask(t,l,f){$('dct').textContent=t;$('dcy').textContent=l;yes=f;$('dc').showModal()}
$('dcn').onclick=()=>$('dc').close();$('dcy').onclick=()=>{$('dc').close();yes?.()};
function start(lim,stake,op){const m={id:nid(),t:Date.now(),lim,stake,op,first:ms.length%2,hands:[],done:false};if(op.pow){m.pw0=mano3(op);m.pw1=mano3(op);m.dr0=m.dr1=0}m.cur=fresh(m);put(m)}
$('setup').onsubmit=e=>{e.preventDefault();const n=[$('q0').value.trim(),$('q1').value.trim()];if(!n[0]||!n[1])return toast('Servono tutti e due i nomi.');if(can()){putCfg({names:n,fig:[figOf('q',0),figOf('q',1)],im:$('cim').checked});fillSet();scrollTo(0,0)}};
$('nuova').onsubmit=e=>{e.preventDefault();if(!can()||live())return;start(+document.querySelector('[name=lim]:checked').value,$('stake').value.trim(),{ev:$('o-ev').checked,pow:$('o-pow').checked,mis:$('o-mis').checked,caos:$('o-caos').checked});$('stake').value='';scrollTo(0,0)};
$('idea').onclick=()=>$('stake').value=rnd(IDEE.filter(x=>x!==$('stake').value));
$('seg').onclick=()=>openH();
$('caosi').onclick=()=>ask('Attivare il caos in questa partita? Le mani già segnate tengono i loro punti.','Attiva il caos',()=>{const m=clone(live());m.op.caos=true;put(m);if(livello(m))entraCaos(livello(m))});
$('quit').onclick=()=>{const m=live();ask('Annullare la partita? Le mani segnate vanno perse.','Annulla la partita',()=>del(m.id))};
$('set').onsubmit=e=>{e.preventDefault();const n=[$('c0').value.trim(),$('c1').value.trim()];if(!n[0]||!n[1])return toast('Servono tutti e due i nomi.');if(can()){putCfg({names:n,fig:[figOf('c',0),figOf('c',1)],im:$('cim').checked});toast('Impostazioni salvate.')}};
$('past').onsubmit=e=>{e.preventDefault();if(!can())return;const f=[Math.round(+$('p0').value),Math.round(+$('p1').value)];if(f[0]===f[1])return toast('Il punteggio è pari: chi ha vinto?');const[y,mo,d]=$('pd').value.split('-').map(Number),t=new Date(y,mo-1,d,12).getTime();if(!(t<=Date.now()+864e5))return toast('Scegli un giorno già passato.');put(norm({id:nid(),t,end:t,lim:101,fin:f,done:true,win:f[0]<f[1]?0:1}));$('past').reset();$('old').open=false;toast('Partita aggiunta.')};
$('copia').onclick=async()=>{const s=JSON.stringify({scala40:2,cfg,ms,viste});try{await navigator.clipboard.writeText(s);toast('Dati copiati. Incollali sull’altro dispositivo.')}catch{$('incolla').value=s;$('incolla').select();toast('Seleziona il testo nel riquadro e copialo.')}};
$('dati').onsubmit=e=>{e.preventDefault();if(!can())return;let d;try{d=JSON.parse($('incolla').value)}catch{}if(!d?.scala40||!Array.isArray(d.ms))return toast('Questo testo non contiene dati del segnapunti.');
 const L=live(),in_=d.ms.map(norm).filter(m=>m&&(m.done||!L||L.id===m.id));ask(`Unire ${in_.length===1?'una partita':in_.length+' partite'}? Quelle già presenti vengono aggiornate.`,'Unisci',()=>{if(!cfg&&d.cfg?.names){putCfg({names:[0,1].map(p=>String(d.cfg.names[p]||(p?'Rosso':'Blu')).slice(0,16)),fig:[0,1].map(p=>FIG[d.cfg.fig?.[p]]?d.cfg.fig[p]:p?'regina':'re'),im:d.cfg.im!==false});fillSet()}in_.forEach(put);if(Array.isArray(d.viste)){const g=d.viste.filter(i=>typeof i==='string'&&missione(i)&&!viste.includes(i));if(g.length){viste=g.concat(viste);const l=viste.slice();wr(()=>db.doc('config/viste').set({l}))}}$('incolla').value='';toast('Dati uniti.')})};
/* finestra dei segreti: la missione nella busta, il dettaglio di un'azione, la pesca */
function apri(h,cls=''){$('ds').className=cls;$('dsc').innerHTML=h;if(!$('ds').open)$('ds').showModal();$('ds').scrollTop=0}
function busta(p){const m=live(),x=m?.cur['s'+p];if(!x)return;const o={...m.cur},v=r=>{const z=premio({...o,['s'+p]:{...x,r}},p);return z<0?'−'+-z:z?'+'+z:'0'},acc=1+(m.cur.ev==='occhi')+U(m.cur,1-p).includes('dt');
 apri(`<div class="foglio"><p class="sm"><b>Solo per ${esc(N(p))}</b></p><p class="testo">${testoM(x.i,p)}</p></div>${x.r?`<p class="centro"><b>${x.r==='ok'?'Riuscita':'Scoperta'}: ${v(x.r)} a fine mano.</b></p><button data-es="" data-p="${p}">Non è andata così, annulla</button>`:`<div class="act"><button class="ok" data-es="ok" data-p="${p}">Riuscita<small>${v('ok')} punti</small></button><button class="ko" data-es="ko" data-p="${p}">Mi ha scoperto<small>${v('ko')} punti</small></button></div><p class="sm soft">Vale entro la fine della mano e non puoi chiederlo apertamente. ${esc(N(1-p))} ha ${acc===1?'una sola accusa':acc+' accuse'}: se sbaglia, ${acc===1?'l’ha persa':'ne perde una'}.</p>`}<button data-x>Richiudi la busta</button>`,'bb'+p)}
/* la «i»: solo spiegazione, senza comandi */
function dettaglio(t,k){const e=t==='e'?EV[k]:PW[k];if(!e)return;const x=t==='e'?[null,...SPIEGA_EV[k]]:SPIEGA_PW[k];apri(`${t==='e'?`<div class="grandec">${ventaglio(e.art)}</div>`:`<div class="grande">${icona(k)}</div>`}<h2>${e.n}</h2><p>${e.d}</p>${spiega(...x)}<button data-x>Chiudi</button>`,'az')}
function azione(p,k,nuova){const m=live(),w=PW[k],act=U(m.cur,p).includes(k);apri(`<div class="grande">${icona(k)}</div><h2>${w.n}</h2><p>${w.d}</p>${spiega(...SPIEGA_PW[k])}${nuova?`<p class="soft">È la nuova azione di ${esc(N(p))}.</p>`:''}${w.q==='mano'?`<button class="go" data-pw="${k}" data-p="${p}">${act?'Ritirala':'Gioca adesso'}</button>`:`<p class="nota">La attivi mentre segnate la mano, se ${w.q==='perde'?'hai perso':'hai chiuso'}.</p>`}<button data-x>${nuova?'Tienila da parte':'Chiudi'}</button>`,'az')}
addEventListener('click',e=>{const b=e.target.closest('button[data-pw],button[data-az],button[data-bu],button[data-es],button[data-dr],button[data-ed],button[data-del],button[data-reopen],button[data-again],button[data-in],button[data-x]');if(!b)return;const d=b.dataset,L=live(),m=L&&clone(L),p=+d.p;
 if('x'in d)return b.closest('dialog').close();if(d.in)return dettaglio(d.in[0],d.in.slice(1));if(!can())return;
 if(d.bu)return busta(+d.bu);if(d.az)return azione(p,d.az);
 if('es'in d&&m){m.cur['s'+p].r=d.es||null;$('ds').close();put(m);return d.es&&toast(d.es==='ok'?'Missione riuscita, '+N(1-p)+' non ha capito niente.':N(1-p)+' ha smascherato la missione.')}
 if(d.dr&&m){const q=+d.dr;if(!daPescare(m,q))return;const k=rnd(azioni(m.op).filter(x=>!m['pw'+q].includes(x)));m['pw'+q].push(k);m['dr'+q]++;put(m);return azione(q,k,true)}
 if(d.pw&&m){const u=m.cur['u'+p],k=d.pw;if(used(m,p,k)&&!u.includes(k))return;$('ds').close();if(k==='re'||k==='sg'){if(u.includes(k))return;u.push(k);m.cur.ev=k==='sg'?'tregua':draw(m,[m.cur.ev])}else if(k==='mu'){if(u.includes(k))return;if(!m.cur['s'+p]||m.cur['s'+p].r)return toast('La missione di questa mano è già conclusa.');u.push(k);m.cur['s'+p]=pescaM(1)[0]}else if(u.includes(k))m.cur['u'+p]=u.filter(x=>x!==k);else u.push(k);put(m)}
 if(d.ed)openH(+d.ed);
 if(d.del)ask('Eliminare questa partita dallo storico?','Elimina',()=>del(d.del));
 if(d.reopen){$('dr').close();if(L)return toast('C’è già una partita in corso.');const o=clone(ms.find(x=>x.id===d.reopen)),h=o.hands.pop();o.done=false;delete o.win;delete o.end;delete o.paid;if(h){o.cur={ev:h.ev,u0:h.u0.filter(k=>qd(k)==='mano'),u1:h.u1.filter(k=>qd(k)==='mano')};[0,1].forEach(p=>{if(h['s'+p])o.cur['s'+p]=h['s'+p]})}put(o);location.hash='tavolo'}
 if(d.again){$('dr').close();if(L)return;const o=ms.find(x=>x.id===d.again);start(o.lim,'',o.op);location.hash='tavolo';scrollTo(0,0)}});
addEventListener('change',e=>{const i=e.target.dataset?.paid;if(!i)return;if(!can()){e.target.checked=!e.target.checked;return}const m=clone(ms.find(x=>x.id===i));m.paid=e.target.checked;put(m)});
addEventListener('hashchange',()=>{render();scrollTo(0,0)});
/* profondità: i piani del paesaggio si spostano in misura diversa con lo scorrimento e il puntatore */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let x=0,f=0;const mv=()=>{f=0;const s=$('duel').style;s.setProperty('--sx',x.toFixed(3));s.setProperty('--sy',Math.min(1,scrollY/420).toFixed(3))},go=()=>{f||=requestAnimationFrame(mv)};addEventListener('scroll',go,{passive:true});addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){x=e.clientX/innerWidth*2-1;go()}},{passive:true})}

/* ---------- avvio ---------- */
const FI=['q0','q1','stake','p0','p1','pd','l101','l201','l301','o-ev','o-pow','o-mis','o-caos'],hot=window.claude?.hot;
hot?.snapshot?.(()=>({f:FI.map(i=>/box|radio/.test($(i).type)?$(i).checked:$(i).value),H}));
let want=null;const sheetBack=()=>{if(want&&ready&&cfg&&live()?.id===want.id&&live().hands.length===want.n&&want.s){H=want;showH()}if(ready)want=null};
async function boot(d){d?.f?.forEach((v,j)=>{const e=$(FI[j]);v===!!v?e.checked=v:e.value=v});want=d?.H||null;render();
 const solo=!window.claude&&window.top===window;
 $('dove').textContent=solo?DOVE.qui:'Sono salvati nella pagina e li vede chi può aprirla. Qui potete copiarli o unire quelli di un altro dispositivo.';
 if(solo)return sito();
 try{db=await window.claude?.use?.('db')||null}catch{db=null}
 if(!db){ready=true;nota('In questa vista i dati non si salvano. Apri la pagina dal tuo account Claude.');return render()}
 collega(db)}
const nota=t=>{$('note').hidden=!t;if(t)$('note').textContent=t};
/* Ascolta un archivio e aspetta che tutte e tre le letture siano confermate prima di lasciar scrivere */
let stacca=()=>{};
function collega(d,dopo){stacca();db=d;ready=false;cfg=null;ms=[];viste=[];let a=0,b=0,c=0;
 const tm=setTimeout(()=>{if(ready)return;if(cfg&&d.usaCopia)d.usaCopia();else nota('Non riesco ancora a raggiungere i dati. Controlla la connessione.')},cfg===null&&d.usaCopia?5000:10000);
 const ok=()=>{if(a&&b&&c&&!ready){ready=true;clearTimeout(tm);nota('')}render();if(H&&$('dm').open)drawH();sheetBack();if(ready)dopo?.()},err=e=>{clearTimeout(tm);ready=false;nota(e?.code==='permission-denied'?'Questo account Google non è tra quelli ammessi al tavolo.':'Collegamento perso. Ricarica la pagina per continuare.')};
 const u=[d.doc('config/main').onSnapshot(s=>{if(s.exists){const n=!cfg;cfg=clone(s.data());if(n)fillSet()}if(!s.metadata.fromCache)a=1;ok()},err),
  d.doc('config/viste').onSnapshot(s=>{if(s.exists&&Array.isArray(s.data().l))viste=s.data().l.filter(i=>missione(i));if(!s.metadata.fromCache)c=1;ok()},err),
  d.collection('matches').onSnapshot(s=>{ms=s.docs.map(x=>norm(clone(x.data()))).filter(Boolean);if(!s.metadata.fromCache)b=1;ok()},err)];
 stacca=()=>{clearTimeout(tm);u.forEach(f=>typeof f==='function'&&f())}}

/* ---------- sito su GitHub: archivio online con accesso Google ---------- */
const DOVE={qui:'Per ora restano solo in questo browser: se cancelli i suoi dati o cambi telefono li perdi. Accedi con Google per salvarli online.',su:'Sono salvati online e restano anche se cambi telefono. Su questo dispositivo ne rimane una copia, che serve quando manca la rete.'};
const ls={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}},ONL='scala40-online';
let C=null,dentro=null,entrando=false;
function accesso(st){$('acc').hidden=st==='dentro';$('acct').textContent=st==='fuori'?'Accedi per ritrovare le vostre partite.':'Le partite sono solo su questo telefono. Accedi per non perderle e giocare da tutti e due i telefoni.';$('accb').disabled=!C;$('esci').hidden=st!=='dentro';$('chi').textContent=st==='dentro'?'Accesso fatto come '+dentro+'.':'';$('dove').textContent=st==='dentro'?DOVE.su:DOVE.qui}
async function sito(){navigator.storage?.persist?.().catch(()=>{});
 if(location.protocol==='https:'||location.hostname==='localhost'){const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.append(l);await operaio()}
 const gia=ls.get(ONL);if(gia)nota('Carico le vostre partite…');else{collega(locale());accesso('solo')}
 try{C=await(window.nuvolaProva||import('./nuvola.js?v=10'))}catch{if(gia)nota('Serve la rete per ritrovare le vostre partite. Riprova tra poco.');return}
 $('accb').disabled=false;
 C.utente(async u=>{if(!u){dentro=null;if(ls.get(ONL)){stacca();db=null;ready=false;cfg=null;ms=[];nota('');render();accesso('fuori')}return}
  if(entrando)return;dentro=u.email;if(ls.get(ONL))apriOnline();else await unisci()})}
/* Il vecchio service worker si metteva in mezzo anche alle richieste verso il database: si aspetta il nuovo */
async function operaio(){const s=navigator.serviceWorker;if(!s)return;try{const r=await s.register('sw.js');if(s.controller&&(r.installing||r.waiting))await Promise.race([new Promise(f=>s.addEventListener('controllerchange',f,{once:true})),new Promise(f=>setTimeout(f,5000))])}catch{}}
function apriOnline(){accesso('dentro');nota('Carico le vostre partite…');collega(C.archivio(e=>toast(e?.code==='permission-denied'?'Non salvato: questo account non è ammesso al tavolo.':'Non salvato online: riprova.')),()=>{if(cfg)ls.set('scala40-copia',JSON.stringify({scala40:2,cfg,ms,viste}))})}
/* Primo accesso da questo telefono: porta online quello che c'è qui, senza toccare quello che c'è già */
async function unisci(){entrando=true;nota('Porto online le partite di questo telefono…');
 try{const o=await C.leggi(),L=(()=>{try{return JSON.parse(ls.get('scala40'))||{}}catch{return{}}})(),qui=Object.keys(L).filter(k=>k.startsWith('matches/')).map(k=>norm(L[k])).filter(Boolean),su=new Set(o.ms.map(m=>m.id)),nuove=qui.filter(m=>!su.has(m.id));
  if(nuove.some(m=>!m.done)&&o.ms.some(m=>!m.done)){await C.esci();dentro=null;nota('');accesso('solo');return ask('Online c’è già una partita in corso. Prima di accedere finisci o annulla quella su questo telefono.','Ho capito',()=>{})}
  const w=nuove.map(m=>['matches/'+m.id,clone(m)]);if(!o.cfg&&L['config/main'])w.push(['config/main',L['config/main']]);
  const v=(L['config/viste']?.l||[]).filter(i=>missione(i)&&!o.viste.includes(i));if(v.length)w.push(['config/viste',{l:v.concat(o.viste)}]);
  if(w.length)await C.scrivi(w);ls.set(ONL,'1');apriOnline();toast(nuove.length?(nuove.length===1?'Una partita portata online.':nuove.length+' partite portate online.'):'Accesso fatto: da ora salvo online.')}
 catch(e){const no=e?.code==='permission-denied',chi=dentro;dentro=null;try{await C.esci()}catch{}nota('');accesso('solo');toast(no?chi+' non è tra gli indirizzi ammessi: controlla le regole di Firestore.':'Non riesco a raggiungere il database. Le partite restano qui, riprova tra poco.')}
 finally{entrando=false}}
$('accb').onclick=()=>C?.accedi().catch(e=>{const c=e?.code||'';if(/closed-by-user|cancelled-popup/.test(c))return;toast(/popup-blocked/.test(c)?'Il browser ha bloccato la finestra di accesso: consentila e riprova.':/unauthorized-domain/.test(c)?'Il sito non è tra i domini autorizzati di Firebase.':/operation-not-allowed|configuration-not-found/.test(c)?'In Firebase manca l’accesso con Google: va attivato.':'Accesso non riuscito, riprova.')});
$('esci').onclick=()=>ask('Uscire da questo telefono? Le partite restano online.','Esci',()=>C?.esci());
hot?.ready?hot.ready(boot):boot(hot?.data);
}
