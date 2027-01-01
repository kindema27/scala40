/* I mazzi di gioco: imprevisti, poteri, missioni, medaglie e gare del mese.
   Per aggiungere una carta basta una riga qui: il resto della pagina la legge da sola.

   Imprevisti, campi che cambiano il conto dei punti (tutti facoltativi):
     mult   moltiplica i punti di chi perde        closer  punti tolti a chi chiude
     jolly, ace, fig, num, low   valore delle carte rimaste (low = dal 2 al 5)
     flat   ogni carta vale uguale                 min, cap  minimo e massimo della mano
     set    valore di singole carte, come {7:20}   mm     moltiplica i punti delle missioni
     need   'mis' se serve che le missioni siano attive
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
 proprie:{n:'Ognuno per sé',d:'Si attaccano carte solo alle proprie combinazioni.',art:['Jd','Qd','Kd']},
 posta:{n:'Posta alta',d:'I punti di chi perde aumentano della metà.',mult:1.5,art:['Kh','×1,5']},
 dispari:{n:'Dispari gratis',d:'I 3, 5, 7 e 9 rimasti in mano non contano.',set:{3:0,5:0,7:0,9:0},art:['3h','7s','9d']},
 pari:{n:'Pari gratis',d:'I 2, 4, 6, 8 e 10 rimasti in mano non contano.',set:{2:0,4:0,6:0,8:0,10:0},art:['2s','6h','8c']},
 sette:{n:'Sette maledetto',d:'Ogni 7 rimasto in mano costa 20 punti.',set:{7:20},art:['7s','7h','7c']},
 dieci:{n:'Dieci svalutati',d:'Ogni 10 rimasto in mano vale solo un punto.',set:{10:1},art:['10h','10c','1']},
 tassa:{n:'Tassa di chiusura',d:'Anche chi chiude prende 5 punti.',closer:-5,art:['Ac','+5']},
 doppiog:{n:'Doppio gioco',d:'Le missioni segrete di questa mano valgono il doppio.',mm:2,need:'mis',art:['##','Qs','×2']},
 occhi:{n:'Occhi aperti',d:'In questa mano avete due accuse a testa per smascherare la missione dell’altro.',need:'mis',art:['Qd','Jc','2']},
 spia:{n:'Mazzo scoperto',d:'La prima carta del mazzo resta sempre girata: vedete entrambi che cosa si pesca.',art:['##','Jh']},
 rapida:{n:'Mano rapida',d:'Venti secondi per turno. Chi sfora pesca una carta in più.',art:['5c','6c','20″']},
 tempo:{n:'Mano a tempo',d:'Dopo dieci turni a testa ci si ferma: chi ha meno punti in mano conta come se avesse chiuso.',art:['##','10′']},
 uscita:{n:'Doppio scarto',d:'Nel turno in cui apri puoi scartare due carte invece di una.',art:['4c','9h']},
 scelta:{n:'Scarti a scelta',d:'Dagli scarti si può prendere una delle ultime due carte.',art:['8d','Qc']},
 unjolly:{n:'Un jolly a testa',d:'Ognuno può calare un solo jolly in tutta la mano.',art:['1','JJ']},
 fermi:{n:'Jolly incollati',d:'I jolly sul tavolo non si possono recuperare.',art:['6s','JJ','8s']},
 liberi:{n:'Jolly liberi',d:'Chi recupera un jolly può tenerlo in mano invece di rigiocarlo subito.',art:['##','JJ']},
 obbligo:{n:'Niente attese',d:'Chi ha i punti per aprire deve farlo subito.',art:['9s','10s','Js']},
 attesa:{n:'Partenza lenta',d:'Nessuno può aprire nei primi tre turni.',art:['##','2h','3']},
 anello:{n:'Scala ad anello',d:'L’asso lega il re e il 2: vale anche K, A, 2.',art:['Kd','Ad','2d']},
 staffetta:{n:'Staffetta',d:'Dopo il terzo turno passatevi due carte coperte a vostra scelta.',art:['##','##','2']},
 mercato:{n:'Mercato',d:'Scoprite tre carte accanto al mazzo. Una volta nella mano puoi prenderne una invece di pescare.',art:['4s','Jd','Ah']},
 ultime:{n:'Ultime due',d:'Chi resta con due carte deve dirlo. Se lo dimentica e l’altro se ne accorge, pesca una carta.',art:['3d','Kc']},
 niente:{n:'Attacchi sospesi',d:'Nei primi cinque turni non si attaccano carte alle combinazioni sul tavolo.',art:['5h','6h','7h']},
 inizio:{n:'Inizia chi dà le carte',d:'In questa mano gioca per primo chi ha dato le carte.',art:['As','##']}
};

/* Azioni. need dice che cosa deve essere attivo ('ev' imprevisti, 'mis' missioni); q dice quando si usano: 'mano' durante la mano, 'perde' o 'chiude' mentre si segnano i punti */
const PW={
 x2:{n:'Raddoppio',q:'mano',t:'×2',s:'Prima di vedere le carte',d:'Lo dichiari prima di guardare le carte: chi perde la mano prende il doppio, anche se sei tu.'},
 re:{n:'Nuova carta',q:'mano',need:'ev',i:'giro',s:'Cambia l’imprevisto',d:'Scarti l’imprevisto della mano e ne peschi un altro.'},
 ma:{n:'Mazziere',q:'mano',i:'mazzo',s:'Scambia chi dà le carte',d:'In questa mano dà le carte l’altro giocatore, quindi cambia anche chi inizia.'},
 ap:{n:'Apertura leggera',q:'mano',t:'30',s:'Apri con 30 punti',d:'In questa mano a te bastano 30 punti per aprire.'},
 ri:{n:'Ripescata',q:'mano',i:'torna',s:'Ripeti una pescata',d:'Una volta nella mano rimetti in fondo al mazzo la carta appena pescata e ne prendi un’altra.'},
 sh:{n:'Scudo',q:'perde',i:'scudo',s:'Se perdi: metà punti',d:'Se perdi la mano, prendi solo metà dei punti.'},
 sc:{n:'Scarto pesante',q:'perde',i:'scarto',s:'Se perdi: via la più alta',d:'Se perdi la mano, la carta più pesante che ti è rimasta non conta.'},
 jo:{n:'Jolly leggero',q:'perde',i:'jolly',s:'Se perdi: jolly a 10',d:'Se perdi la mano, i jolly che ti sono rimasti valgono 10 punti.'},
 bo:{n:'Bottino',q:'chiude',t:'−10',s:'Se chiudi: −10 a te',d:'Se chiudi la mano, togli 10 punti dal tuo totale.'},
 co:{n:'Colpo grosso',q:'chiude',t:'+10',s:'Se chiudi: +10 all’altro',d:'Se chiudi la mano, l’altro prende 10 punti in più.'},
 te:{n:'Paracadute',q:'perde',t:'25',s:'Se perdi: al massimo 25',d:'Se perdi la mano, prendi al massimo 25 punti.'},
 fi:{n:'Figure leggere',q:'perde',i:'corona',s:'Se perdi: J Q K a 5',d:'Se perdi la mano, le figure che ti sono rimaste valgono 5 punti.'},
 al:{n:'Assi leggeri',q:'perde',t:'A1',s:'Se perdi: assi a 1',d:'Se perdi la mano, gli assi che ti sono rimasti valgono un punto.'},
 rb:{n:'Rimbalzo',q:'perde',i:'rimbalzo',s:'Se perdi: 10 all’altro',d:'Se perdi la mano, 10 dei tuoi punti li prende chi ha chiuso.'},
 mi:{n:'Pugno duro',q:'chiude',t:'30',s:'Se chiudi: minimo 30',d:'Se chiudi la mano, l’altro prende almeno 30 punti.'},
 tr:{n:'Jolly amaro',q:'chiude',i:'jolly',s:'Se chiudi: jolly a 50',d:'Se chiudi la mano, ogni jolly rimasto all’altro costa 50 punti.'},
 sb:{n:'Sbirciata',q:'mano',i:'occhio',s:'Guarda la prima del mazzo',d:'Una volta nella mano guardi la prima carta del mazzo prima di decidere da dove pescare.'},
 cm:{n:'Cambio carte',q:'mano',t:'2',s:'Cambia due carte',d:'Prima di iniziare rimetti due carte nel mazzo e ne peschi altre due.'},
 sp:{n:'Spia',q:'mano',i:'lente',s:'Guarda una carta dell’altro',d:'Prendi una carta a caso dalla mano dell’altro, guardala e restituiscila.'},
 bl:{n:'Scarti chiusi',q:'mano',i:'stop',s:'Blocca gli scarti un turno',d:'Nel suo prossimo turno l’altro non può pescare dagli scarti.'},
 ds:{n:'Doppio scarto',q:'mano',i:'scarto',s:'Scarta due carte',d:'Una volta nella mano, dopo aver aperto, scarti due carte nello stesso turno.'},
 pe:{n:'Pesca doppia',q:'mano',i:'mazzo',s:'Pesca due, tieni una',d:'Una volta nella mano peschi due carte dal mazzo, ne tieni una e rimetti l’altra in fondo.'},
 sf:{n:'Scambio forzato',q:'mano',i:'scambio',s:'Scambia una carta',d:'Dai all’altro una carta coperta a tua scelta e ne prendi una a caso dalla sua mano.'},
 mu:{n:'Missione nuova',q:'mano',need:'mis',i:'busta',s:'Cambia la tua missione',d:'Butti via la tua missione segreta di questa mano e ne peschi un’altra.'},
 dt:{n:'Investigatore',q:'mano',need:'mis',i:'lente',s:'Un’accusa in più',d:'In questa mano hai un’accusa in più per smascherare la missione dell’altro.'},
 mp:{n:'Missione doppia',q:'mano',need:'mis',t:'×2',s:'Missione a punti doppi',d:'La tua missione di questa mano vale il doppio, sia se riesce sia se l’altro la scopre.'},
 im:{n:'Faccia tosta',q:'mano',need:'mis',i:'maschera',s:'Se ti scopre: zero punti',d:'Se in questa mano l’altro scopre la tua missione, non prendi punti.'}
};

const IDEE=['Chi perde cucina la prossima cena','Chi vince riceve la colazione a letto','Chi perde fa un massaggio di dieci minuti','Chi vince sceglie il film','Chi perde lava i piatti per due giorni','Chi perde offre il gelato','Chi vince sceglie la musica in macchina','Chi perde prepara il caffè per una settimana','Chi perde organizza la prossima uscita','Chi vince salta un turno di pulizie'];

/* Medaglie: nome, descrizione, misura, obiettivo */
const MED=[
 ['Cappotto','Vinci una partita con 20 punti o meno.','capp',1],
 ['Rimonta','Vinci una partita in cui eri sotto di almeno 50 punti.','rim',1],
 ['Sul filo','Vinci con al massimo 10 punti di margine dal limite.','filo',1],
 ['Tripletta','Vinci tre partite di fila.','smax',3],
 ['Mitraglia','Chiudi cinque mani di fila.','hmax',5],
 ['Colpo secco','Chiudi in mano tre volte.','im',3],
 ['Mazzata','Fai prendere all’altro 80 punti in una mano sola.','maz',80],
 ['Agente segreto','Porta a termine 15 missioni segrete.','mis',15],
 ['Occhio di lince','Smaschera 10 missioni dell’altro.','sma',10],
 ['Faccia da poker','Porta a termine cinque missioni di fila senza farti scoprire.','pmax',5],
 ['Senza rete','Vinci una partita con le azioni attive senza usarne nessuna.','solo',1],
 ['Maratona','Vinci una partita di almeno 12 mani.','mar',1],
 ['Veterano','Vinci 25 partite.','w',25],
 ['Centurione','Chiudi 100 mani.','hc',100]
];
const GARE=[
 ['Gara delle chiusure','Vince il mese chi chiude più mani.','hc'],
 ['Gara delle mazzate','Vince il mese chi lascia all’altro più punti in totale.','giv'],
 ['Gara delle missioni','Vince il mese chi porta a termine più missioni segrete.','mis'],
 ['Gara dei colpi secchi','Vince il mese chi chiude più volte in mano.','im']
];
