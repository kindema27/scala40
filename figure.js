/* Disegni: semi, carte a ventaglio, icone delle azioni e figure */
const SEMI={
 s:'M12 1C9 6 2 9 2 14.500a5 5 0 0 0 8.600 3.400L8.500 23h7l-2.100-5.100A5 5 0 0 0 22 14.500C22 9 15 6 12 1z',
 h:'M12 22C6 17 1.500 13 1.500 8A5.500 5.500 0 0 1 12 5.500 5.500 5.500 0 0 1 22.500 8c0 5-4.500 9-10.500 14z',
 d:'M12 1l8.500 11L12 23 3.500 12z',
 c:'M12 1.500a5 5 0 0 0-4.300 7.600A5 5 0 1 0 10.800 17L8.500 23h7l-2.300-6a5 5 0 1 0 3.100-7.900A5 5 0 0 0 12 1.500z'
};
const seme=(k,x,y,w,f)=>`<path transform="translate(${x} ${y}) scale(${w/24})" fill="${f}" d="${SEMI[k]}"/>`;
/* Una carta 56x80 con l'angolo in alto a sinistra in 0,0 */
function carta(k){
 const base='<rect width="56" height="80" rx="7" fill="#fff"/><path d="M1.500 73a6 6 0 0 0 5.500 5.500h42a6 6 0 0 0 5.500-5.500" fill="none" stroke="#b9ae9f" stroke-width="2.500"/>';
 if(k==='##')return base+'<rect x="5" y="5" width="46" height="70" rx="4" fill="#c1122f"/><path d="M28 12l15 28-15 28-15-28z" fill="none" stroke="#fff" stroke-width="2"/><path d="M28 25l8 15-8 15-8-15z" fill="#fff"/>';
 if(k==='JJ')return base+`<image href="img/cappello.webp" x="4" y="10" width="48" height="48"/><text x="28" y="68" text-anchor="middle" class="ct" font-size="15" fill="#17151c">Jolly</text>`;
 const s=/[shdc]$/.test(k)&&k.length>1?k.slice(-1):'';
 if(!s)return base+`<rect x="5" y="5" width="46" height="70" rx="4" fill="#211a00"/><text x="28" y="50" text-anchor="middle" class="ct" font-size="${k.length>3?17:k.length>2?22:30}" fill="#ffd02e">${k}</text>`;
 const r=k.slice(0,-1),f=s==='h'||s==='d'?'#c1122f':'#17151c';
 return base+`<text x="7" y="24" class="ct" font-size="22" fill="${f}">${r}</text>`+seme(s,7,28,13,f)+seme(s,22,42,27,f)}
function ventaglio(a){const n=a.length,st=n>3?13:n>2?16:20;
 return`<svg viewBox="-10 0 170 116" aria-hidden="true">${a.map((k,i)=>{const o=i-(n-1)/2;return`<g transform="translate(${75+o*(n>3?21:n>2?27:32)} ${14+Math.abs(o)*4}) rotate(${o*st*.8} 0 80)"><rect x="-25" y="3" width="56" height="80" rx="7" fill="#000" opacity=".18"/><g transform="translate(-28 0)">${carta(k)}</g></g>`}).join('')}</svg>`}

const ICO={
 giro:'<path d="M19 9A8 8 0 0 0 5 8M5 15a8 8 0 0 0 14 1M5 3v5h5M19 21v-5h-5"/>',
 mazzo:'<rect x="4" y="6" width="11" height="15" rx="2"/><path d="M8 3h9a2 2 0 0 1 2 2v12"/>',
 torna:'<path d="M9 5L4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3"/>',
 scudo:'<path d="M12 2l8 3v6c0 6-4 9-8 11-4-2-8-5-8-11V5z"/><path d="M12 2v20"/>',
 goccia:'<path d="M12 2c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
 fiamma:'<path d="M12 2c1 5 6 7 6 13a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-3 2-6 1-10z"/>',
 dividi:'<path d="M12 3v18M9 8L4 12l5 4M15 8l5 4-5 4"/>',
 salta:'<path d="M4 17c1-9 13-11 16-2M20 8v7h-7"/><circle cx="12" cy="19" r="1.500"/>',
 gomma:'<path d="M14 4l6 6-9 9H7l-4-4zM9 9l6 6M4 21h16"/>',
 occhio:'<path d="M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3"/>',
 lente:'<circle cx="10" cy="10" r="7"/><path d="M15.500 15.500L22 22"/>',
 stop:'<circle cx="12" cy="12" r="9.500"/><path d="M5.500 5.500l13 13"/>',
 scambio:'<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
 busta:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2.500 6.500L12 13l9.500-6.500"/>',
 maschera:'<path d="M2 7c4-2 7-1 10 1 3-2 6-3 10-1 0 7-3 11-6 11-2 0-3-2-4-2s-2 2-4 2c-3 0-6-4-6-11z"/><path d="M6.500 11h3M14.500 11h3"/>',
 corona:'<path d="M3 19h18M4 15L2.500 6 8 10l4-6 4 6 5.500-4L20 15z"/>',
 rimbalzo:'<path d="M3 5l7 12 4-8 7 10M21 13v6h-6"/>',
 scarto:'<rect x="6" y="2" width="12" height="15" rx="2"/><path d="M12 6v7M9 10l3 3 3-3M5 21h14"/>'
};
const icona=k=>{const p=PW[k];return p.t?`<svg viewBox="0 0 40 40" aria-hidden="true"><text x="20" y="28" text-anchor="middle" class="ct" font-size="${p.t.length>2?20:23}" fill="currentColor">${p.t}</text></svg>`:p.i==='jolly'?`<svg viewBox="0 0 40 40" aria-hidden="true"><image href="img/cappello.webp" x="3" y="3" width="34" height="34"/></svg>`:`<svg viewBox="-8 -8 40 40" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[p.i]}</svg>`};

/* Figure modellate in 3D. k: re, regina, fante, gatto. p: 0 blu, 1 rosso. u: 1 contento, 0 calmo, -1 preoccupato. inf: con le corna */
const FIG={re:'Re',regina:'Regina',fante:'Fante',gatto:'Gatto'};
const figura=(k,p,u=0,inf=false)=>`<img class="fig" src="img/${k}-${p}-${u}${inf?'-i':''}.webp" alt="${FIG[k]}" width="520" height="520" draggable="false">`;
