/* Disegni: semi, carte a ventaglio, icone dei poteri e le tre figure (re, regina, fante) */
const SEMI={
 s:'M12 1C9 6 2 9 2 14.500a5 5 0 0 0 8.600 3.400L8.500 23h7l-2.100-5.100A5 5 0 0 0 22 14.500C22 9 15 6 12 1z',
 h:'M12 22C6 17 1.500 13 1.500 8A5.500 5.500 0 0 1 12 5.500 5.500 5.500 0 0 1 22.500 8c0 5-4.500 9-10.500 14z',
 d:'M12 1l8.500 11L12 23 3.500 12z',
 c:'M12 1.500a5 5 0 0 0-4.300 7.600A5 5 0 1 0 10.800 17L8.500 23h7l-2.300-6a5 5 0 1 0 3.100-7.900A5 5 0 0 0 12 1.500z'
};
const seme=(k,x,y,w,f)=>`<path transform="translate(${x} ${y}) scale(${w/24})" fill="${f}" d="${SEMI[k]}"/>`;
const HATP='<path d="M20 66C6 58 4 40 10 28c8 4 18 10 24 20C34 30 42 16 50 8c8 8 16 22 16 40 6-10 16-16 24-20 6 12 4 30-10 38z" fill="#c1122f"/><path d="M50 8c8 8 16 22 16 40 6-10 16-16 24-20 6 12 4 30-10 38H50z" fill="#1f3fa8"/><path d="M18 64h64l-3 14H21z" fill="#211a00"/><g fill="#ffd02e" stroke="#211a00" stroke-width="3"><circle cx="10" cy="27" r="7"/><circle cx="50" cy="9" r="7"/><circle cx="90" cy="27" r="7"/></g>';

/* Una carta 56x80 con l'angolo in alto a sinistra in 0,0 */
function carta(k){
 const base='<rect width="56" height="80" rx="7" fill="#fff" stroke="#17151c" stroke-opacity=".25"/>';
 if(k==='##')return'<rect width="56" height="80" rx="7" fill="#fff" stroke="#17151c" stroke-opacity=".25"/><rect x="5" y="5" width="46" height="70" rx="4" fill="#c1122f"/><path d="M28 12l15 28-15 28-15-28z" fill="none" stroke="#fff" stroke-width="2"/><path d="M28 25l8 15-8 15-8-15z" fill="#fff"/>';
 if(k==='JJ')return base+`<g transform="translate(8 18) scale(.4)">${HATP}</g><text x="28" y="68" text-anchor="middle" class="ct" font-size="15" fill="#17151c">Jolly</text>`;
 const s=/[shdc]$/.test(k)&&k.length>1?k.slice(-1):'';
 if(!s)return base+`<rect x="5" y="5" width="46" height="70" rx="4" fill="#211a00"/><text x="28" y="50" text-anchor="middle" class="ct" font-size="${k.length>2?24:30}" fill="#ffd02e">${k}</text>`;
 const r=k.slice(0,-1),f=s==='h'||s==='d'?'#c1122f':'#17151c';
 return base+`<text x="7" y="24" class="ct" font-size="22" fill="${f}">${r}</text>`+seme(s,7,28,13,f)+seme(s,22,42,27,f)}
function ventaglio(a){const n=a.length,st=n>3?13:n>2?16:20;
 return`<svg viewBox="-10 0 170 116" aria-hidden="true">${a.map((k,i)=>{const o=i-(n-1)/2;return`<g transform="translate(${75+o*(n>3?21:n>2?27:32)} ${14+Math.abs(o)*4}) rotate(${o*st*.8} 0 80)"><rect x="-25" y="3" width="56" height="80" rx="7" fill="#000" opacity=".18"/><g transform="translate(-28 0)">${carta(k)}</g></g>`}).join('')}</svg>`}

const ICO={
 giro:'<path d="M19 9A8 8 0 0 0 5 8M5 15a8 8 0 0 0 14 1M5 3v5h5M19 21v-5h-5"/>',
 mazzo:'<rect x="4" y="6" width="11" height="15" rx="2"/><path d="M8 3h9a2 2 0 0 1 2 2v12"/>',
 torna:'<path d="M9 5L4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3"/>',
 scudo:'<path d="M12 2l8 3v6c0 6-4 9-8 11-4-2-8-5-8-11V5z"/><path d="M12 2v20"/>',
 scarto:'<rect x="6" y="2" width="12" height="15" rx="2"/><path d="M12 6v7M9 10l3 3 3-3M5 21h14"/>'
};
const icona=k=>{const p=PW[k];return p.t?`<svg viewBox="0 0 40 40" aria-hidden="true"><text x="20" y="28" text-anchor="middle" class="ct" font-size="${p.t.length>2?20:23}" fill="currentColor">${p.t}</text></svg>`:p.i==='jolly'?`<svg viewBox="-12 -8 124 104" aria-hidden="true">${HATP}</svg>`:`<svg viewBox="-8 -8 40 40" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[p.i]}</svg>`};

/* Figura a mezzo busto. k: re, regina, fante. p: 0 blu, 1 rosso. u: 1 contento, 0 calmo, -1 preoccupato */
const FIG={re:'Re',regina:'Regina',fante:'Fante'};
function figura(k,p,u=0){
 const V=p?{f:'#c1122f',r:'#d92a45',v:'#7d0a1f',w:'#9c1029',s:'h'}:{f:'#1f3fa8',r:'#3357c8',v:'#11256b',w:'#19328a',s:'s'};
 const Y='#ffd02e',O='#e09f0f',S='#f8d9bc',T='#e8b48d',I='#241812',id='f'+k+p;
 const H={re:['#4a2b1a','#351d10'],regina:['#a5431c','#7f3012'],fante:['#d8942b','#b0721a']}[k];
 const rays=Array.from({length:12},(_,i)=>{const a=(i*30-7)*Math.PI/180,b=(i*30+8)*Math.PI/180,q=(z,c)=>(100+260*Math.cos(z)).toFixed(1)+' '+(96+260*Math.sin(z)).toFixed(1);return`<path d="M100 96L${q(a)}L${q(b)}z"/>`}).join('');
 const back={
  re:`<path d="M60 74c-14 14-16 42-4 58 10 8 20 6 24-2V74z" fill="${H[0]}"/><path d="M140 74c14 14 16 42 4 58-10 8-20 6-24-2V74z" fill="${H[1]}"/>`,
  regina:`<path d="M100 38c-40 0-52 34-50 66 1 26-8 42-14 54 22 10 48 4 64-10z" fill="${H[0]}"/><path d="M100 38c40 0 52 34 50 66-1 26 8 42 14 54-22 10-48 4-64-10z" fill="${H[1]}"/>`,
  fante:`<path d="M62 66c-12 20-14 44-8 62 12 6 24 4 30-4z" fill="${H[0]}"/><path d="M138 66c12 20 14 44 8 62-12 6-24 4-30-4z" fill="${H[1]}"/>`}[k];
 const body=`<path d="M4 214c2-40 34-60 96-60s94 20 96 60z" fill="${V.v}"/><path d="M100 154c62 0 94 20 96 60h-96z" fill="#000" opacity=".22"/>
 <path d="M30 168c12-8 28-12 46-13L62 214H34z" fill="${Y}"/><path d="M170 168c-12-8-28-12-46-13l14 59h28z" fill="${O}"/>
 <g fill="${V.f}"><path d="M50 166l8 11-8 11-8-11zM47 192l8 11-8 11-8-11z"/><path d="M150 166l8 11-8 11-8-11zM153 192l8 11-8 11-8-11z"/></g>
 <path d="M76 155h48l10 59H66z" fill="#fff"/><path d="M100 155h24l10 59h-34z" fill="#dfe2ec"/>${seme(V.s,88,178,24,V.f)}`;
 const neck=`<path d="M86 122h28v34c-8 8-20 8-28 0z" fill="${T}"/>`;
 const ruff=k==='regina'?`<path d="M70 152c10 14 50 14 60 0l6 10c-14 16-58 16-72 0z" fill="${Y}"/><circle cx="100" cy="171" r="6" fill="${V.f}" stroke="${O}" stroke-width="2.500"/>`:`<path d="M62 150c6-6 14-4 16 1 5-6 15-6 18 1 5-6 14-6 17 0 4-6 14-7 18-1 4-3 9-2 11 2-4 18-22 23-41 23s-37-6-39-26z" fill="#fff"/><path d="M100 176c19 0 37-5 42-23-2-4-7-5-11-2-4-6-14-5-18 1-3-5-9-6-13-3z" fill="#d5d9e6"/>`;
 const head=`<path d="M66 84c0-24 14-38 34-38s34 14 34 38c0 30-14 52-34 52S66 114 66 84z" fill="${S}"/><path d="M100 46c20 0 34 14 34 38 0 30-14 52-34 52 10-12 14-26 12-44z" fill="${T}"/>`;
 const by=u<0?-4:0,bd=u<0?3:0;
 const face=`<g fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"><path d="M76 ${76+bd}c4-4 10-4 14 ${by}"/><path d="M124 ${76+bd}c-4-4-10-4-14 ${by}"/></g>
 <g>${u>0?`<path d="M77 88c3-5 9-5 12 0M111 88c3-5 9-5 12 0" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`:`<path d="M75 88c4-6 12-6 16 0-4 5-12 5-16 0zM109 88c4-6 12-6 16 0-4 5-12 5-16 0z" fill="#fff"/><circle cx="84" cy="87.500" r="3.800" fill="${I}"/><circle cx="116" cy="87.500" r="3.800" fill="${I}"/>`}</g>
 <path d="M100 86l-5 18h8" fill="none" stroke="#b77a52" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/><circle cx="77" cy="103" r="6" fill="#e2553f" opacity=".35"/><circle cx="123" cy="103" r="6" fill="#c93d2b" opacity=".35"/>`;
 const mouth=u>0?`<path d="M88 114c6 9 18 9 24 0z" fill="#9c1029"/>`:u<0?`<path d="M91 119c5-6 13-6 18 0" fill="none" stroke="#9c1029" stroke-width="3.400" stroke-linecap="round"/>`:`<path d="M91 115c5 4 13 4 18 0" fill="none" stroke="#9c1029" stroke-width="3.400" stroke-linecap="round"/>`;
 const front={
  re:`<path d="M65 92c0 34 14 58 35 64V124c-16 0-26-8-35-32z" fill="${H[0]}"/><path d="M135 92c0 34-14 58-35 64V124c16 0 26-8 35-32z" fill="${H[1]}"/><path d="M80 112c4-7 14-8 20-4 6-4 16-3 20 4-6 3-14 2-20-1-6 3-14 4-20 1z" fill="${H[1]}"/>${u>0?'<path d="M92 118c4 5 12 5 16 0z" fill="#9c1029"/>':'<path d="M93 119h14" stroke="#9c1029" stroke-width="3.400" stroke-linecap="round"/>'}
   <path d="M62 62L52 20l24 20 24-32 24 32 24-20-10 42z" fill="${Y}"/><path d="M100 8l24 32 24-20-10 42h-38z" fill="${O}"/><path d="M61 54h78l-1 14c-24-6-52-6-76 0z" fill="${V.w}"/><g fill="#fff"><circle cx="52" cy="19" r="5"/><circle cx="100" cy="8" r="6"/><circle cx="148" cy="19" r="5"/><circle cx="80" cy="60" r="3"/><circle cx="100" cy="59" r="3.500"/><circle cx="120" cy="60" r="3"/></g>`,
  regina:mouth+`<path d="M100 44c-22 2-34 18-36 44 14-6 28-20 36-38z" fill="${H[0]}"/><path d="M100 44c22 2 34 18 36 44-14-6-28-20-36-38z" fill="${H[1]}"/><path d="M66 50c-2-12-6-20-12-28 12 2 20 6 26 14 4-10 10-18 20-26 10 8 16 16 20 26 6-8 14-12 26-14-6 8-10 16-12 28-22-10-46-10-68 0z" fill="${Y}"/><path d="M100 10c10 8 16 16 20 26 6-8 14-12 26-14-6 8-10 16-12 28-11-5-22-7-34-7z" fill="${O}"/><path d="M100 22l6 9-6 9-6-9z" fill="${V.w}"/><g fill="#fff"><circle cx="54" cy="21" r="4.500"/><circle cx="100" cy="9" r="5"/><circle cx="146" cy="21" r="4.500"/></g><circle cx="64" cy="110" r="4.500" fill="${Y}"/><circle cx="136" cy="110" r="4.500" fill="${O}"/>`,
  fante:mouth+`<path d="M66 82c4-14 14-20 34-20s30 6 34 20c2-10 2-20-2-28H68c-4 8-4 18-2 28z" fill="${H[0]}"/><path d="M100 62c20 0 30 6 34 20 2-10 2-20-2-28h-32z" fill="${H[1]}"/><path d="M52 58c0-24 18-38 50-38 30 0 48 12 48 34-30-8-68-8-98 4z" fill="${V.w}"/><path d="M102 20c30 0 48 12 48 34-16-4-32-6-50-5z" fill="${V.v}"/><path d="M50 62c30-14 72-14 102-4l-2-12c-32-8-70-6-98 4z" fill="${Y}"/><path d="M138 40c4-22 20-36 42-34-4 20-16 34-38 42z" fill="#fff"/><path d="M140 46c10-14 20-26 38-38" fill="none" stroke="#b9bfd2" stroke-width="2.500"/>`}[k];
 return`<svg class="fig" viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${FIG[k]}"><rect x="-200" y="-200" width="600" height="600" fill="${V.f}"/><g fill="${V.r}">${rays}</g>${back}${body}${neck}${ruff}${head}${face}${front}</svg>`}
