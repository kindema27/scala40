/* I mazzi di gioco: imprevisti, poteri, missioni, medaglie e gare del mese.
   Per aggiungere una carta basta una riga qui: il resto della pagina la legge da sola.

   Imprevisti, campi che cambiano il conto dei punti (tutti facoltativi):
     mult   moltiplica i punti di chi perde        closer  punti tolti a chi chiude
     jolly, ace, fig, num, low   valore delle carte rimaste (low = dal 2 al 5)
     flat   ogni carta vale uguale                 min, cap  minimo e massimo della mano
     art    carte disegnate sull'imprevisto, come ['7c','8c'] (s h d c = semi, JJ = jolly, ## = dorso) */
const EV={
 tregua:{n:'Tregua',d:'Nessun imprevisto: si gioca come sempre.',art:['7c','8c','9c']},
 doppia:{n:'Mano doppia',d:'I punti di chi perde valgono il doppio.',mult:2,art:['##','×2']},
 mezza:{n:'Mezza mano',d:'I punti di chi perde valgono la metà.',mult:.5,art:['##','½']},
 veleno:{n:'Jolly velenoso',d:'Un jolly rimasto in mano costa 50 punti invece di 25.',jolly:50,art:['50','JJ']},
 disarmato:{n:'Jolly disarmato',d:'Un jolly rimasto in mano costa solo 10 punti.',jolly:10,art:['10','JJ']},
 figure:{n:'Figure leggere',d:'J, Q e K rimasti in mano valgono 5 punti.',fig:5,art:['Jh','Qs','Kd']},
 assi:{n:'Assi pesanti',d:'Ogni asso rimasto in mano costa 20 punti.',ace:20,art:['As','Ah','Ac']},
 numeri:{n:'Numeri pieni',d:'Ogni carta dal 2 al 9 rimasta in mano vale 10 punti.',num:10,art:['3s','6d','9h']},
 piccole:{n:'Carte piccole gratis',d:'Le carte dal 2 al 5 rimaste in mano non contano.',low:0,art:['2d','3c','4h','5s']},
 fisso:{n:'Conto alla carta',d:'Ogni carta rimasta in mano vale 5 punti, jolly compresi.',flat:5,art:['Kc','2h','JJ']},
 tetto:{n:'Tetto a 30',d:'Chi perde la mano prende al massimo 30 punti.',cap:30,art:['Ks','Kh','30']},
 minimo:{n:'Minimo 25',d:'Chi perde la mano prende almeno 25 punti.',min:25,art:['2c','25']},
 premio:{n:'Premio di chiusura',d:'Chi chiude toglie 10 punti dal proprio totale.',closer:10,art:['Ad','−10']},
 alta:{n:'Apertura alta',d:'Per aprire servono almeno 50 punti.',art:['Qh','Kh','50']},
 facile:{n:'Apertura facile',d:'Per aprire bastano 30 punti.',art:['9d','10d','30']},
 pulita:{n:'Apertura pulita',d:'Si apre senza jolly. Dopo, i jolly si usano come sempre.',art:['Js','Qs','Ks']},
 due:{n:'Due combinazioni',d:'Per aprire servono almeno due combinazioni.',art:['6h','7h','Qc','Qd']},
 scala:{n:'Scala obbligata',d:'Per aprire serve almeno una scala.',art:['4h','5h','6h','7h']},
 tris:{n:'Tris obbligato',d:'Per aprire serve almeno un tris o un poker.',art:['8s','8h','8c']},
 mazzo:{n:'Solo dal mazzo',d:'Nei primi tre turni non si pesca dagli scarti.',art:['##','##','##']},
 pescata:{n:'Doppia pescata',d:'Al primo turno ognuno pesca due carte e ne scarta due.',art:['##','##','4d','Jc']},
 cambio:{n:'Cambio iniziale',d:'Prima di iniziare ognuno può cambiare fino a tre carte con il mazzo.',art:['##','2s','9c']},
 vista:{n:'Carte in vista',d:'Prima di iniziare mostrate all’altro tre carte a vostra scelta.',art:['5d','10s','Qh']},
 scambio:{n:'Scambio coperto',d:'Prima di iniziare passatevi una carta coperta a vostra scelta.',art:['##','##']},
 corta:{n:'Mano corta',d:'Si gioca con 11 carte a testa invece di 13.',art:['##','11']},
 lunga:{n:'Mano lunga',d:'Si gioca con 15 carte a testa invece di 13.',art:['##','##','15']},
 proprie:{n:'Ognuno per sé',d:'Si attaccano carte solo alle proprie combinazioni.',art:['Jd','Qd','Kd']}
};

/* Poteri. q dice quando si usano: 'mano' durante la mano, 'perde' o 'chiude' mentre si segnano i punti */
const PW={
 x2:{n:'Raddoppio',q:'mano',t:'×2',s:'Prima di vedere le carte',d:'Lo dichiari prima di guardare le carte: chi perde la mano prende il doppio, te compreso.'},
 re:{n:'Nuova carta',q:'mano',i:'giro',s:'Cambia l’imprevisto',d:'Scarti l’imprevisto della mano e ne peschi un altro.'},
 ma:{n:'Mazziere',q:'mano',i:'mazzo',s:'Scambia chi dà le carte',d:'In questa mano dà le carte l’altro giocatore, quindi cambia anche chi inizia.'},
 ap:{n:'Apertura leggera',q:'mano',t:'30',s:'Apri con 30 punti',d:'In questa mano a te bastano 30 punti per aprire.'},
 ri:{n:'Ripescata',q:'mano',i:'torna',s:'Ripeti una pescata',d:'Una volta nella mano rimetti in fondo al mazzo la carta appena pescata e ne prendi un’altra.'},
 sh:{n:'Scudo',q:'perde',i:'scudo',s:'Se perdi: metà punti',d:'Se perdi la mano prendi solo metà dei punti.'},
 sc:{n:'Scarto pesante',q:'perde',i:'scarto',s:'Se perdi: via la più alta',d:'Se perdi la mano, la carta più pesante che ti è rimasta non conta.'},
 jo:{n:'Jolly leggero',q:'perde',i:'jolly',s:'Se perdi: jolly a 10',d:'Se perdi la mano, i jolly che ti sono rimasti valgono 10 punti.'},
 bo:{n:'Bottino',q:'chiude',t:'−10',s:'Se chiudi: −10 a te',d:'Se chiudi la mano togli 10 punti dal tuo totale.'},
 co:{n:'Colpo grosso',q:'chiude',t:'+10',s:'Se chiudi: +10 all’altro',d:'Se chiudi la mano l’altro prende 10 punti in più.'}
};

/* Missioni: testo e punti che tolgono dal totale (5 facile, 10 media, 15 difficile) */
const MI={
 scale:['Apri calando soltanto scale.',10],
 nojolly:['Chiudi una mano senza aver usato jolly.',10],
 poker:['Cala un poker: quattro carte uguali di semi diversi.',10],
 lunga:['Metti sul tavolo una scala di almeno sei carte.',10],
 ruba:['Recupera un jolly dal tavolo mettendo la carta giusta.',10],
 tre:['Attacca tre carte nello stesso turno.',5],
 due:['Chiudi due mani di fila.',10],
 dieci:['Chiudi quando l’altro ha ancora dieci o più carte.',15],
 sessanta:['Apri con almeno 60 punti.',10],
 figura:['Chiudi scartando una figura.',5],
 primo:['Apri per primo in due mani di fila.',5],
 asso:['Chiudi scartando un asso.',10],
 presto:['Apri entro il tuo terzo turno.',10],
 preciso:['Apri con un totale tra 40 e 43 punti.',5],
 alto:['Cala una scala che finisce con l’asso: Q, K, A.',5],
 basso:['Cala una scala che parte dall’asso: A, 2, 3.',5],
 trisfig:['Cala un tris di figure.',5],
 trisassi:['Cala un tris di assi.',10],
 duetris:['Cala due tris nella stessa mano.',5],
 stesso:['Cala due scale dello stesso seme nella stessa mano.',15],
 leggero:['Perdi una mano con 10 punti o meno.',5],
 peso:['Chiudi lasciando all’altro almeno 50 punti.',10],
 ospite:['Attacca due carte alle combinazioni dell’altro nella stessa mano.',5],
 lampo:['Chiudi entro due turni dalla tua apertura.',10],
 secondo:['Chiudi una mano in cui l’altro ha aperto prima di te.',5],
 inmano:['Chiudi in mano, senza aver aperto prima.',15]
};

const IDEE=['Chi perde cucina la prossima cena','Chi vince riceve la colazione a letto','Chi perde fa un massaggio di dieci minuti','Chi vince sceglie il film','Chi perde lava i piatti per due giorni','Chi perde offre il gelato','Chi vince sceglie la musica in macchina','Chi perde prepara il caffè per una settimana','Chi perde organizza la prossima uscita','Chi vince salta un turno di pulizie'];

/* Medaglie: nome, descrizione, misura, obiettivo */
const MED=[
 ['Cappotto','Vinci una partita con 20 punti o meno.','capp',1],
 ['Rimonta','Vinci dopo essere stato sotto di almeno 50 punti.','rim',1],
 ['Sul filo','Vinci con al massimo 10 punti di margine dal limite.','filo',1],
 ['Tripletta','Vinci tre partite di fila.','smax',3],
 ['Mitraglia','Chiudi cinque mani di fila.','hmax',5],
 ['Colpo secco','Chiudi in mano per tre volte.','im',3],
 ['Mazzata','Fai prendere all’altro 80 punti in una mano sola.','maz',80],
 ['Agente segreto','Completa cinque missioni.','mis',5],
 ['Senza rete','Vinci una partita con i poteri attivi senza usarne nessuno.','solo',1],
 ['Maratona','Vinci una partita di almeno 12 mani.','mar',1],
 ['Veterano','Vinci 25 partite.','w',25],
 ['Centurione','Chiudi 100 mani.','hc',100]
];
const GARE=[
 ['Gara delle chiusure','Vince il mese chi chiude più mani.','hc'],
 ['Gara delle mazzate','Vince il mese chi lascia all’altro più punti in totale.','giv'],
 ['Gara delle missioni','Vince il mese chi completa più missioni segrete.','mis'],
 ['Gara dei colpi secchi','Vince il mese chi chiude più volte in mano.','im']
];
