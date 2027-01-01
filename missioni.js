/* Missioni segrete: cose da fare all'altro senza farsi scoprire. Non c'entrano con le carte.
   {a} diventa il nome dell'altro, @ viene sostituito con una voce dell'elenco l.
   v sono i punti in palio: si tolgono se riesce, si prendono se ti scopre.
   Le voci nuove vanno aggiunte in fondo agli elenchi: la posizione serve a ricordare quali sono già uscite. */
const MISSIONI={
p:{v:5,t:'Fai dire a {a} la parola «@».',l:'ombrello|montagna|domenica|stanchezza|cuscino|bicicletta|lunedì|gelato|pioggia|cinema|divano|sveglia|nonna|pizza|vacanza|aeroporto|treno|caffè|scarpe|regalo|compleanno|spiaggia|neve|doccia|giardino|scuola|telefono|frigorifero|finestra|televisione|supermercato|dentista|palestra|ufficio|cioccolato|zaino|valigia|forchetta|arancione|benzina|parcheggio|autobus|ascensore|vicino|calzini|coperta|lavatrice|formaggio|pomodoro|zucchero|colazione|ristorante|cameriere|biglietto|passaporto|chitarra|canzone|concerto|stadio|farmacia|ospedale|maestra|matematica|fratello|cugino|gatto|cavallo|piccione|zanzara|albero|fiore|mare|lago|isola|Roma|Milano|Napoli|Parigi|Natale|agosto|settembre|mezzanotte|ieri|presto|sempre|impossibile|strano|bellissimo|caldo|freddo|sonno|fame|sete|soldi|sconto|errore|segreto|paura|coraggio|fortuna|chiave|password|batteria|fotografia|specchio|pigiama|ciabatte|lampadina|scala mobile'.split('|')},
q:{v:10,t:'Fai dire a {a} la parola «@».',l:'pinguino|astronave|canguro|lasagne|cravatta|piramide|vulcano|fantasma|dinosauro|pirata|calamita|trampolino|cactus|violino|elicottero|aspirapolvere|carciofo|melanzana|tartaruga|scoiattolo|giraffa|papà|castello|cavaliere|principessa|sirena|vampiro|astronauta|detective|ambasciatore|parrucchiere|idraulico|notaio|pompiere|mongolfiera|sottomarino|funivia|semaforo|rotonda|carnevale|coriandoli|tombola|presepe|tiramisù|prezzemolo|cannella|peperoncino|zenzero|termometro|calendario|dizionario|coccodrillo|fenicottero|Australia|Giappone|Islanda|Egitto|Venezia|arcobaleno|terremoto'.split('|')},
f:{v:10,t:'Fai dire a {a}: «@».',l:'non ci credo|hai ragione|non mi ricordo|che ore sono?|ma che stai dicendo?|non lo so|te l’avevo detto|cosa hai detto?|davvero?|come si chiama?|aspetta un attimo|lascia stare|è colpa mia|non è vero|ma dai!|che schifo|buonissimo|ti giuro|secondo me no|mi fa ridere|fammi vedere|dipende|non è possibile|una volta sola|lo faccio io|dopo|un’altra volta?|chi te l’ha detto?|mamma mia|per favore|scusa|grazie mille|figurati|boh|in che senso?|non cambiare discorso|stai barando|tocca a te|ho capito|perché ridi?|che fai?|vediamo domani|mi piacerebbe|da bambini|io al posto tuo|non ho voglia|che bello|sul serio?'.split('|')},
t:{v:5,t:'Porta {a} a parlare per almeno mezzo minuto @.',l:'di un’insegnante delle elementari|di un sogno fatto di recente|di una vacanza dell’infanzia|di un film che non ha sopportato|di un vicino di casa|di un cibo che non mangerebbe mai|di un animale domestico|di una gita scolastica|di un regalo sbagliato|di una figuraccia|di un mal di denti|di una casa in cui ha abitato|di un cartone animato|di un parente bizzarro|di un viaggio in treno|del suo primo telefono|di uno sport iniziato e poi abbandonato|di una paura dell’infanzia|del posto in cui vorrebbe vivere|di che cosa farebbe con un milione di euro|di un piatto della nonna|di un concerto|del lavoro che sognava durante l’infanzia|della prima volta al mare|di un taglio di capelli venuto male|di un gioco in scatola|di una bugia detta ai genitori|di una notte in bianco|del peggior pranzo di Natale|di un oggetto perso|di una multa|di un compagno di classe|di una serie TV|di un supereroe|di che cosa porterebbe su un’isola deserta|di un colore che non sopporta|della sua pizza ideale|di un’estate particolare|di un mezzo pubblico in ritardo|di una canzone che odia|di un albergo|di una ricetta venuta male|del suo mese preferito|del rumore più fastidioso che conosce|di una lite per una sciocchezza|della neve|di un personaggio famoso visto dal vivo|di un vestito che non mette più|di un oroscopo|degli alieni'.split('|')},
e:{v:10,t:'Fai nominare a {a} @. Tu non puoi fare esempi.',l:'un animale della savana|uno strumento musicale|un presidente|un cantante italiano|una verdura verde|una marca di auto|un supereroe|un formaggio|un pianeta|un giorno della settimana|un mestiere|una città straniera|un film di animazione|uno sport con la palla|un gusto di gelato|un parente|un mese dell’anno|una parte del corpo|un elettrodomestico|un social network|una bevanda|un calciatore|una materia scolastica|un dolce|un fiore|un insetto|un mezzo di trasporto|un vestito|una malattia leggera|un attore|una fiaba|un videogioco|un santo|una festa|un metallo|un utensile da cucina|una regione italiana|un numero superiore a cento|un colore insolito|un cattivo dei film'.split('|')},
d:{v:5,l:`Fatti chiedere da {a} se stai bene.
Fatti chiedere da {a} che cosa stai guardando.
Fatti chiedere da {a} perché ridi.
Fatti chiedere da {a} di ripetere una frase.
Fatti chiedere da {a} a che cosa stai pensando.
Fatti chiedere da {a} che canzone stai canticchiando.
Fatti chiedere da {a} se hai fame.
Fatti chiedere da {a} se hai freddo.
Fatti chiedere da {a} dove stai andando.
Fatti chiedere da {a} se hai sentito un rumore.
Fatti chiedere da {a} che ore sono.
Fatti chiedere da {a} se hai sonno.
Fatti chiedere da {a} con chi stavi scrivendo.
Fatti chiedere da {a} se ti fa male qualcosa.
Fatti chiedere da {a} che cosa hai in mano.
Fatti chiedere da {a} che cosa cerchi.
Fatti chiedere da {a} se scherzi.
Fatti chiedere da {a} chi te l’ha raccontato.
Fatti chiedere da {a} come va a finire una storia.
Fatti chiedere da {a} il significato di una parola.
Fai fare a {a} tre domande di fila.
Fatti dire da {a} di smetterla.
Fatti dire da {a} che è il tuo turno, due volte.
Fatti dire da {a} che sei in ritardo con qualcosa.
Fatti dire da {a} «bravo» o «brava».
Fatti fare un complimento da {a}.
Fatti correggere da {a} una data sbagliata.
Fatti correggere da {a} un nome sbagliato.
Fatti correggere da {a} la pronuncia di una parola.
Fatti correggere da {a} un proverbio detto male.
Fatti dare un consiglio da {a} su come vestirti.
Fatti dare un consiglio da {a} su che cosa guardare stasera.
Fatti spiegare da {a} una cosa che sai già benissimo.
Fatti spiegare da {a} come si fa una ricetta.
Fatti spiegare da {a} una regola che conosci.
Fatti promettere qualcosa da {a}.
Fatti chiedere scusa da {a}.
Fatti ringraziare da {a} due volte.
Fatti raccontare da {a} una barzelletta.
Fatti dire da {a} un segreto, anche piccolo.`.split('\n')},
g:{v:10,l:`Fai grattare il naso a {a}.
Fai sbadigliare {a}.
Fai guardare {a} sotto il tavolo.
Fai guardare {a} fuori dalla finestra.
Fai guardare {a} verso il soffitto.
Fai voltare {a} a guardare dietro di sé.
Fai alzare {a} dalla sedia.
Fai contare {a} ad alta voce.
Fai schioccare le dita a {a}.
Fai battere le mani a {a}.
Fai in modo che {a} si tocchi i capelli subito dopo di te.
Fai in modo che {a} incroci le braccia subito dopo di te.
Fai in modo che {a} appoggi il mento sulla mano subito dopo di te.
Fai bere {a} nello stesso momento in cui bevi tu, due volte.
Fai cantare a {a} almeno quattro parole di una canzone.
Fai canticchiare a {a} un motivo che hai iniziato tu.
Fai imitare a {a} una persona.
Fai imitare a {a} il verso di un animale.
Fai parlare {a} in dialetto.
Fai dire a {a} qualcosa in un’altra lingua.
Fai annusare qualcosa a {a}.
Fai controllare a {a} se ha qualcosa sul viso.
Fai controllare a {a} se ha qualcosa tra i denti.
Fai guardare a {a} la propria maglietta.
Fai prendere il telefono a {a} per cercare una cosa.
Fai controllare a {a} il meteo.
Fai fare a {a} un conto a mente ad alta voce.
Fai fare a {a} il gesto delle virgolette.
Fai indicare qualcosa con il dito a {a}.
Fai fare il pollice in su a {a}.
Fai fare l’occhiolino a {a}.
Fai tirare fuori la lingua a {a}.
Fai in modo che {a} si tocchi un orecchio.
Fai stiracchiare {a}.
Fai sospirare {a} in modo evidente.
Fai ridere {a} con una battuta pessima.
Fai sussurrare {a}.
Fai tacere {a} per ascoltare un rumore che non c’è.
Fai scrivere qualcosa a mano a {a}.
Fai disegnare qualcosa a {a}, anche con il dito.
Fai leggere ad alta voce a {a} un’etichetta o una confezione.
Fai passare a {a} un oggetto che potevi prendere tu.
Fai tenere a {a} una cosa tua per almeno un minuto.
Fai aprire a {a} qualcosa che è già aperto.
Fai spostare {a} di almeno un passo.
Fai spostare a {a} un oggetto sul tavolo.
Fai raccogliere a {a} qualcosa da terra.
Fai accendere o spegnere una luce a {a}.
Fai misurare a {a} qualcosa con le mani.
Fai confrontare a {a} la sua mano con la tua.
Fatti dare il cinque da {a}.
Fatti stringere la mano da {a} come per un accordo.
Fai fare a {a} una foto.
Fai mostrare a {a} una foto sul telefono.
Fai scegliere a {a} un numero da uno a dieci.
Fai riordinare a {a} le carte che ha in mano seguendo un tuo consiglio.
Fai provare a {a} uno scioglilingua.
Fai in modo che {a} tossisca o si schiarisca la voce subito dopo di te.
Fai in modo che {a} si copra gli occhi.
Fai fare a {a} una faccia buffa.`.split('\n')},
h:{v:5,l:`Tieni un piede sollevato da terra per un turno intero senza farlo notare a {a}.
Tocca qualcosa di rosso a ogni tuo turno, per quattro turni.
Tieni gli occhi chiusi per dieci secondi mentre {a} gioca.
Metti qualcosa di tuo tra le cose di {a}.
Fischietta la stessa melodia tre volte in momenti diversi.
Siediti in modo diverso a ogni turno, per cinque turni.
Tieni una carta al contrario in mano per tre turni.
Batti due colpi sul tavolo prima di scartare, per tre turni.
Toccati il naso ogni volta che {a} pesca, per quattro volte.
Scarta sempre con la mano che non usi di solito, per quattro turni.
Annuisci a tutto quello che dice {a} per due minuti.
Copia la posizione di {a} per un minuto intero.
Sposta la tua sedia di almeno una spanna senza farlo notare a {a}.
Tieni una mano sotto il tavolo per tre turni di fila.
Allinea le carte prima di pescare, per cinque turni.
Fai tre sospiri in tre turni diversi.
Tieni le dita incrociate per due turni.
Togli una scarpa o una ciabatta e rimettila senza farlo notare a {a}.
Appoggia il gomito sul tavolo solo quando {a} parla, per tre volte.
Conta a bassa voce fino a venti senza che {a} ti senta.
Guarda l’orologio o il telefono quattro volte in quattro turni.
Saluta con la mano qualcuno che non c’è.
Fai un piccolo inchino prima di pescare, per due volte.
Schiocca le dita tre volte in tre turni diversi.
Tieni un oggetto nascosto nella mano per quattro turni.
Mettiti qualcosa in testa per almeno cinque secondi.
Infila un tovagliolo o un foglietto nella manica per tre turni.
Disegna con il dito un cuore sul tavolo.
Scrivi con il dito il nome di {a} sul tavolo.
Fai finta di leggere qualcosa sul dorso di una carta per due volte.
Annusa le tue carte una volta.
Soffia sulla carta prima di scartarla, per due volte.
Bacia una carta prima di giocarla.
Dai un nome a una delle tue carte e chiamala così sottovoce.
Mescola le carte che hai in mano a ogni turno, per quattro turni.
Tieni le carte sotto il tavolo per un turno intero.
Mastica senza avere niente in bocca per un minuto.
Trattieni il respiro per cinque secondi mentre {a} gioca.
Sbatti le palpebre molto in fretta per cinque secondi, due volte.
Fai l’occhiolino a {a} senza farti chiedere perché.
Muovi le labbra senza parlare per cinque secondi.
Alza un sopracciglio ogni volta che {a} scarta, per tre volte.
Tocca quattro oggetti diversi sul tavolo nello stesso turno.
Costruisci una piccola torre con qualcosa che hai vicino.
Gira un bicchiere o una tazza di mezzo giro a ogni turno, per tre turni.
Tamburella con le dita il ritmo di una canzone famosa.
Cambia la mano con cui tieni le carte a ogni turno, per quattro turni.
Alzati e risiediti senza motivo.
Fai un giro completo sul posto, anche restando sulla sedia.
Nascondi una mano nella manica per un turno intero.
Tieni il mento appoggiato al tavolo per cinque secondi.
Fai tre smorfie in tre turni diversi mentre {a} guarda le carte.
Fai un applauso silenzioso quando {a} cala una carta.
Guarda fisso un punto sopra la testa di {a} per cinque secondi.
Tocca la spalla di {a} due volte in momenti diversi.
Sfiora il piede di {a} sotto il tavolo facendolo sembrare un caso.
Fai cadere qualcosa apposta e raccoglilo.
Gioca un turno intero in piedi.
Passa una carta da una mano all’altra dieci volte di fila.
Tieni chiuso un solo occhio per un turno intero.`.split('\n')},
o:{v:10,l:`Scambia di posto due oggetti sul tavolo senza farlo notare a {a}.
Nascondi un oggetto di {a} e restituiscilo a fine mano.
Gira un oggetto sottosopra e lascialo così fino a fine mano.
Metti un oggetto che non c’entra niente in mezzo al tavolo per tre turni.
Sposta il mazzo di una spanna verso di te senza farlo notare a {a}.
Gira al contrario il telefono di {a}.
Metti un oggetto di un’altra stanza vicino a {a}.
Costruisci una fila di tre oggetti davanti a te.
Fai bere {a} dal tuo bicchiere, o bevi tu dal suo.
Togli un oggetto dal tavolo senza che {a} chieda che fine ha fatto.
Metti un tovagliolo piegato sotto un oggetto di {a}.
Avvicina un oggetto a {a} di un dito a ogni turno, per quattro turni.
Allontana un oggetto da {a} di un dito a ogni turno, per quattro turni.
Infila un foglietto con un saluto tra le cose di {a}.
Metti un calzino o una ciabatta in un posto visibile dove non dovrebbe stare.
Fai sparire dal tavolo qualcosa di piccolo e rimettilo due turni dopo.
Lascia una sedia o un cuscino in una posizione strana per tutta la mano.
Disponi tre oggetti a triangolo sul tavolo.
Impila due oggetti di {a} uno sull’altro.
Metti una tua carta scoperta sul tavolo per cinque secondi e riprendila.
Metti un oggetto in equilibrio su un altro per un turno intero.
Gira verso il muro una foto, un libro o una scatola.
Apri un cassetto o un’anta e non richiudere fino a fine mano.
Appendi qualcosa dove non è mai stato appeso.
Indossa qualcosa di {a} per almeno un minuto.
Indossa qualcosa al contrario fino a fine mano.
Sposta un anello, un bracciale o un elastico su un altro dito o sull’altro polso.
Cambia pettinatura, anche di poco, durante la mano.
Arrotola una manica sola e lasciala così fino a fine mano.
Porta a {a} qualcosa che non ha chiesto.
Togli di mano a {a} qualcosa che non siano le carte.
Fai tenere in mano a {a} due oggetti insieme, oltre alle carte.
Fai usare a {a} un oggetto per uno scopo sbagliato.
Metti un oggetto nella tasca di {a}.
Fai chiedere a {a} dov’è finito qualcosa.`.split('\n')},
s:{v:10,t:'Fai credere a {a} che @.',l:'hai sentito bussare alla porta|domani cambia l’ora|ti è arrivato un messaggio strano|hai dimenticato qualcosa di importante|hai visto passare un insetto|un negozio vicino a casa ha chiuso|hai appena avuto un déjà-vu|il telefono ha squillato|hai visto un film che non esiste|una parola inventata da te esiste davvero|un animale famoso ha un’abitudine assurda|qualcuno ha chiesto sue notizie|stai per starnutire|hai letto una notizia assurda stamattina|hai già giocato a una versione diversa della Scala 40|un attore famoso ha cambiato lavoro|hai un piano infallibile per vincere|hai una mano terribile quando invece è buona|hai una mano splendida quando invece è pessima|sta per piovere|hai imparato una parola in giapponese|hai cambiato idea su una cosa importante|ti fa male un dito|hai incontrato qualcuno che conoscete|una ricetta si fa con un ingrediente impossibile|un cibo comune viene da un paese improbabile|manca una carta nel mazzo|hai sentito odore di bruciato|hai comprato qualcosa di inutile|un vicino ha preso un animale particolare|sai riconoscere le carte dal dorso|hai contato tutti i jolly già usciti|hai scoperto un trucco per addormentarti subito|il frigorifero fa un rumore nuovo|hai sognato questa partita|hai un parente con un nome assurdo|c’è una festa nazionale di cui non sapeva niente|hai una regola segreta per scartare|a scuola ti chiamavano con un soprannome ridicolo|esiste un campionato di una cosa assurda'.split('|')},
c:{v:5,t:'Usa la parola «@» in tre frasi diverse, in modo naturale.',l:'praticamente|effettivamente|sostanzialmente|clamoroso|melodia|pinguino|strategia|cosmico|nostalgia|burocrazia|elegante|zucchina|misterioso|ufficiale|medioevo|satellite|leggendario|burrasca|diplomazia|tragedia|geografia|elastico|sospetto|mirtillo|rivoluzione|fragile|televendita|rinascimento|prudenza|calabrone|destino|provincia|archeologo|magnifico|contratto|turista|energia|tartufo|eclissi|velluto|circostanza|sindaco|orchestra|epico|meteorite|cerimonia|delizioso|garanzia|labirinto|pantofola|telecomando|imbarazzante|cavolfiore|filosofia|maratona|scientifico|avventura|tradizione|parabola|polemica'.split('|')},
r:{v:5,l:`Inizia tre frasi di fila con «Allora».
Finisci tre frasi con «no?».
Rispondi a una domanda di {a} con un’altra domanda, tre volte.
Parla di te in terza persona per due frasi.
Usa una parola inventata da te in una frase, come se fosse normale.
Cita un proverbio a metà e aspetta che {a} lo completi.
Di’ un proverbio mescolandone due.
Fai una rima con l’ultima parola detta da {a}, due volte.
Ripeti l’ultima parola di {a} tre volte, in momenti diversi.
Parla sottovoce per un turno intero.
Parla più lentamente del normale per un turno intero.
Non dire la parola «sì» per tutta la mano, anche se {a} ti fa domande.
Non dire la parola «no» per tutta la mano, anche se {a} ti fa domande.
Non nominare {a} e non dire «tu» per tutta la mano.
Chiama {a} con un nome sbagliato una volta.
Di’ «interessante» ogni volta che {a} scarta, per quattro volte.
Commenta una tua giocata come un telecronista, in una frase.
Infila il titolo di un film in una frase.
Infila il titolo di una canzone in una frase.
Infila una frase da pubblicità in un discorso.
Infila tre colori diversi nella stessa frase.
Infila tre animali diversi in un discorso.
Infila tre città diverse in un discorso.
Infila tre numeri in una frase che non parli delle carte.
Infila tre nomi di persona in una frase.
Infila tre cibi diversi nella stessa frase.
Parla del tempo che fa tre volte, in momenti diversi.
Fai due domande a {a} senza ascoltare la risposta alla prima.
Fai a {a} la stessa domanda due volte, a distanza di almeno tre turni.
Racconta la stessa cosa due volte nella stessa mano.
Inizia a raccontare qualcosa e non finirla.
Ringrazia {a} per qualcosa che non ha fatto.
Chiedi scusa a {a} per qualcosa che non è successo.
Dai ragione a {a} tre volte di fila.
Di’ il contrario di quello che hai detto un minuto prima.
Di’ una parola in un’altra lingua come se fosse italiano.
Usa un accento diverso per una frase intera.
Canta una parola invece di dirla.
Di’ «che coincidenza» due volte.
Di’ il nome completo di una persona famosa senza motivo.
Cambia discorso a metà di una tua frase, due volte.
Fai una previsione sul futuro con tono serio.
Dai un consiglio non richiesto a {a}.
Fai un complimento a una carta di {a}.
Fai a {a} tre complimenti in tre turni diversi.
Di’ a {a} una cosa che non vi siete mai detti.
Racconta un ricordo in comune cambiando un dettaglio.
Nomina tre volte una persona che conoscete entrambi.
Usa un termine marinaresco in una frase.
Usa un termine medico in una frase.`.split('\n')},
m:{v:5,l:`Fatti dire da {a} quante carte ha in mano.
Fatti dire da {a} che non trova la carta giusta.
Fatti chiedere da {a} se stai per chiudere.
Fai dire a {a} il nome di una carta che non è in gioco in quel momento.
Fai contare a {a} le carte sul tavolo.
Fai guardare a {a} gli scarti per almeno cinque secondi.
Fai cambiare idea a {a} su una carta da scartare.
Fai lamentare {a} per la sfortuna.
Fai vantare {a} di una giocata.
Fai riordinare a {a} le combinazioni sul tavolo.
Fatti ricordare da {a} il punteggio.
Fatti ricordare da {a} una regola del gioco.
Pesca solo dal mazzo per quattro turni senza farlo notare a {a}.
Lamentati di ogni carta che peschi, per quattro turni.
Esulta per una carta inutile.
Fai finta di avere un jolly in mano finché {a} non ci crede.
Sistema le carte di {a} sul tavolo senza che te lo chieda.
Prendi tempo per almeno venti secondi prima di scartare.
Gioca tre turni di fila senza dire una parola.
Annuncia la carta che peschi, ma sbagliata, e fai reagire {a}.
Fai dire a {a} «finalmente».
Fai dire a {a} il nome di un seme.
Fai dire a {a} «uffa» o qualcosa di simile.
Fai sbuffare {a}.
Fai guardare a {a} le proprie carte due volte nello stesso turno.
Scarta con un gesto teatrale senza farti commentare da {a}.
Fai chiedere a {a} chi deve giocare.
Fai pescare {a} con la mano che non usa di solito.
Fai mescolare il mazzo a {a} quando non serve.
Fai appoggiare a {a} le carte sul tavolo per almeno tre secondi.`.split('\n')}
};
const ogniMissione=Object.keys(MISSIONI).flatMap(k=>MISSIONI[k].l.map((_,i)=>k+i));
/* Dall'identificativo al testo e ai punti */
function missione(id){const f=MISSIONI[String(id)[0]],x=f?.l[+String(id).slice(1)];return x==null?null:{x:f.t?f.t.replace('@',x):x,v:f.v}}
