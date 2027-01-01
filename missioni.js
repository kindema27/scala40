/* Missioni segrete: cose da fare all'altro senza farsi scoprire. Non c'entrano con le carte.
   {a} diventa il nome dell'altro, @ viene sostituito con una voce dell'elenco l.
   v sono i punti in palio: si tolgono se riesce, si prendono se ti scopre.
   Le voci nuove vanno aggiunte in fondo agli elenchi: la posizione serve a ricordare quali sono già uscite. */
const MISSIONI={
p:{v:5,t:'Fai dire a {a} la parola «@».',l:'ombrello|montagna|domenica|stanchezza|cuscino|bicicletta|lunedì|gelato|pioggia|cinema|divano|sveglia|nonna|pizza|vacanza|aeroporto|treno|caffè|scarpe|regalo|compleanno|spiaggia|neve|doccia|giardino|scuola|telefono|frigorifero|finestra|televisione|supermercato|dentista|palestra|ufficio|cioccolato|zaino|valigia|forchetta|arancione|benzina|parcheggio|autobus|ascensore|vicino|calzini|coperta|lavatrice|formaggio|pomodoro|zucchero|colazione|ristorante|cameriere|biglietto|passaporto|chitarra|canzone|concerto|stadio|farmacia|ospedale|maestra|matematica|fratello|cugino|gatto|cavallo|piccione|zanzara|albero|fiore|mare|lago|isola|Roma|Milano|Napoli|Parigi|Natale|agosto|settembre|mezzanotte|ieri|presto|sempre|impossibile|strano|bellissimo|caldo|freddo|sonno|fame|sete|soldi|sconto|errore|segreto|paura|coraggio|fortuna|chiave|password|batteria|fotografia|specchio|pigiama|ciabatte|lampadina|scala mobile|bottiglia|tovaglia|cucchiaio|coltello|tappeto|lenzuolo|asciugamano|sapone|spazzolino|dentifricio|pettine|profumo|orecchini|anello|braccialetto|occhiali|cappello|sciarpa|guanti|cappotto|maglione|cintura|stivali|pantaloni|camicia|bottone|portafoglio|moneta|bancomat|scontrino|negozio|mercato|edicola|libreria|biblioteca|museo|teatro|piscina|campeggio|tenda|autostrada|galleria|ponte|collina|fiume|bosco|sabbia|conchiglia|onda|temporale|tuono|nebbia|nuvola|tramonto|alba|luna|stella|primavera|autunno|inverno|estate|marzo|novembre|dicembre|Capodanno|Ferragosto|weekend|riunione|collega|capo|stipendio|computer|tastiera|stampante|internet|messaggio|foto|video|musica|ballo|partita|squadra|allenatore|arbitro|medaglia|zio|suocera|nipote|bambino|matrimonio|fidanzato|amico|segreteria|pane|burro|marmellata|biscotti|yogurt|insalata|patate|carote|cipolla|aglio|risotto|polpette|minestra|bistecca|pesce|arancia|banana|fragola|limone|mela|uva|birra|vino|acqua|succo|cane|coniglio|mucca|pecora|farfalla|ape|ragno|formica|topo|uccello|leone'.split('|')},
q:{v:10,t:'Fai dire a {a} la parola «@».',l:'pinguino|astronave|canguro|lasagne|cravatta|piramide|vulcano|fantasma|dinosauro|pirata|calamita|trampolino|cactus|violino|elicottero|aspirapolvere|carciofo|melanzana|tartaruga|scoiattolo|giraffa|papà|castello|cavaliere|principessa|sirena|vampiro|astronauta|detective|ambasciatore|parrucchiere|idraulico|notaio|pompiere|mongolfiera|sottomarino|funivia|semaforo|rotonda|carnevale|coriandoli|tombola|presepe|tiramisù|prezzemolo|cannella|peperoncino|zenzero|termometro|calendario|dizionario|coccodrillo|fenicottero|Australia|Giappone|Islanda|Egitto|Venezia|arcobaleno|terremoto|paracadute|microscopio|telescopio|termosifone|ferro da stiro|cacciavite|trapano|chiodo|carriola|annaffiatoio|spaventapasseri|fisarmonica|tamburo|trombone|sassofone|ventriloquo|giocoliere|acrobata|domatore|veterinario|falegname|apicoltore|archeologia|equatore|deserto|iceberg|giungla|palude|scogliera|faro|porto|mulino|labirinto|armatura|corona|drago|unicorno|gnomo|strega|lupo mannaro|mummia|faraone|gladiatore|samurai|cowboy|robot|marziano|galassia|cometa|eclissi|polo nord|Brasile|Norvegia|India|Messico|Scozia|Grecia|canoa|aquilone|altalena|scivolo|giostra|yo-yo|trottola|burattino|girasole|quercia|fungo|ananas|cocomero|castagna|carciofini|gorgonzola|polenta|cannoli|torrone|liquirizia|lumaca|pipistrello|balena|polpo|struzzo|ippopotamo|cammello|castoro|riccio'.split('|')},
f:{v:10,t:'Fai dire a {a}: «@».',l:'non ci credo|hai ragione|non mi ricordo|che ore sono?|ma che stai dicendo?|non lo so|te l’avevo detto|cosa hai detto?|davvero?|come si chiama?|aspetta un attimo|lascia stare|è colpa mia|non è vero|ma dai!|che schifo|buonissimo|ti giuro|secondo me no|mi fa ridere|fammi vedere|dipende|non è possibile|una volta sola|lo faccio io|dopo|un’altra volta?|chi te l’ha detto?|mamma mia|per favore|scusa|grazie mille|figurati|boh|in che senso?|non cambiare discorso|stai barando|tocca a te|ho capito|perché ridi?|che fai?|vediamo domani|mi piacerebbe|da bambini|io al posto tuo|non ho voglia|che bello|sul serio?|non me l’aspettavo|e quindi?|ma quando mai|ci penso io|non è giusto|lo sapevo|figuriamoci|che fame|ho sonno|fa freddo|fa caldo|dove vai?|quanto manca?|chi era?|da quando?|in che anno?|ma sei serio?|non fare così|ti sbagli|sono d’accordo|non sono d’accordo|può essere|assolutamente no|assolutamente sì|magari|ci mancherebbe|che ne so|vediamo|aspetta|guarda che|ti ricordi?|non ricordo il nome|ce l’ho sulla punta della lingua|a proposito|buona fortuna|complimenti|bravo|brava|che fortuna|che sfortuna|non è colpa mia|tocca a me|hai finito?|sbrigati|con calma|ho vinto|ho perso|ancora?|un attimo solo|mi sono confuso|mi sono confusa|che nervi|che bella idea|non se ne parla|lasciami pensare|te lo giuro|mai e poi mai'.split('|')},
t:{v:5,t:'Porta {a} a parlare per almeno mezzo minuto @.',l:'di un’insegnante delle elementari|di un sogno fatto di recente|di una vacanza dell’infanzia|di un film che non ha sopportato|di un vicino di casa|di un cibo che non mangerebbe mai|di un animale domestico|di una gita scolastica|di un regalo sbagliato|di una figuraccia|di un mal di denti|di una casa in cui ha abitato|di un cartone animato|di un parente bizzarro|di un viaggio in treno|del suo primo telefono|di uno sport iniziato e poi abbandonato|di una paura dell’infanzia|del posto in cui vorrebbe vivere|di che cosa farebbe con un milione di euro|di un piatto della nonna|di un concerto|del lavoro che sognava durante l’infanzia|della prima volta al mare|di un taglio di capelli venuto male|di un gioco in scatola|di una bugia detta ai genitori|di una notte in bianco|del peggior pranzo di Natale|di un oggetto perso|di una multa|di un compagno di classe|di una serie TV|di un supereroe|di che cosa porterebbe su un’isola deserta|di un colore che non sopporta|della sua pizza ideale|di un’estate particolare|di un mezzo pubblico in ritardo|di una canzone che odia|di un albergo|di una ricetta venuta male|del suo mese preferito|del rumore più fastidioso che conosce|di una lite per una sciocchezza|della neve|di un personaggio famoso visto dal vivo|di un vestito che non mette più|di un oroscopo|degli alieni|di una giornata di pioggia in casa|di un compleanno andato storto|di un dolce della sua infanzia|di un coinquilino o di un fratello disordinato|di un esame o di un’interrogazione|di un posto dove non tornerebbe|di un ristorante da consigliare|di un attore che non sopporta|di un libro letto a scuola|del suo giocattolo preferito|di una paura assurda|di un soprannome|di un animale che vorrebbe avere|del supermercato in cui fa la spesa|di un vicino di posto insopportabile|di una gaffe davanti a tanta gente|del suo piatto forte in cucina|di un elettrodomestico rotto|di un trasloco|di un parcheggio impossibile|di una bici|di una caduta|di un campeggio|di una festa in maschera|di un acquisto inutile|di un’app che usa troppo|di una password dimenticata|di un videogioco|di una telefonata imbarazzante|di un sogno ricorrente|di una lingua che vorrebbe imparare|di uno strumento musicale|di un colloquio di lavoro|di un collega strano|di una fila interminabile|di un treno perso|di una valigia fatta male|di un souvenir orrendo|di una leggenda del suo paese|di un fantasma o di una casa misteriosa|di un insetto in camera|del suo primo bagno al mare|di una nevicata|di un blackout|di una barzelletta che non fa ridere|di un tatuaggio|di un profumo che ricorda l’infanzia|di un parente che russa|di una maestra severa|di un gelato memorabile|di una cosa che colleziona o collezionava|di un vestito di Carnevale|di che cosa farebbe se fosse invisibile|di che cosa mangerebbe ogni giorno|del lavoro più strano che conosce|di un mezzo di trasporto che detesta'.split('|')},
e:{v:10,t:'Fai nominare a {a} @. Tu non puoi fare esempi.',l:'un animale della savana|uno strumento musicale|un presidente|un cantante italiano|una verdura verde|una marca di auto|un supereroe|un formaggio|un pianeta|un giorno della settimana|un mestiere|una città straniera|un film di animazione|uno sport con la palla|un gusto di gelato|un parente|un mese dell’anno|una parte del corpo|un elettrodomestico|un social network|una bevanda|un calciatore|una materia scolastica|un dolce|un fiore|un insetto|un mezzo di trasporto|un vestito|una malattia leggera|un attore|una fiaba|un videogioco|un santo|una festa|un metallo|un utensile da cucina|una regione italiana|un numero superiore a cento|un colore insolito|un cattivo dei film|un animale marino|un animale da cortile|un uccello|un frutto esotico|una spezia|un tipo di pasta|un tipo di pane|un salume|un cocktail|un cereale|una capitale europea|un fiume italiano|un lago italiano|una montagna|un’isola italiana|un continente|un oceano|un deserto|un aeroporto|un monumento|un pittore|uno scrittore|uno scienziato|un personaggio storico|un re o una regina|un presentatore televisivo|una canzone di Natale|una serie TV|un cartone animato|un gioco da tavolo|un gioco di carte che non sia la Scala 40|una figura geometrica|una pietra preziosa|una valuta straniera|una lingua straniera|un ballo|un’arte marziale|uno sport invernale|uno sport senza palla|una marca di scarpe|un negozio del centro|un albero|un proverbio|una parolaccia leggera|un gesto scaramantico|un segno zodiacale|un piatto regionale|un ingrediente della pizza'.split('|')},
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
Fatti dire da {a} un segreto, anche piccolo.
Fatti chiedere da {a} che cosa c’è da ridere.
Fatti chiedere da {a} perché stai sussurrando.
Fatti chiedere da {a} come mai sei in piedi.
Fatti chiedere da {a} se hai capito.
Fatti chiedere da {a} se vuoi qualcosa da bere.
Fatti chiedere da {a} se ti è successo qualcosa.
Fatti chiedere da {a} perché lo stai facendo.
Fatti chiedere da {a} quanto costa qualcosa.
Fatti chiedere da {a} che giorno è.
Fatti chiedere da {a} il nome di una persona.
Fatti chiedere da {a} dove hai comprato una cosa.
Fatti chiedere da {a} che programmi hai per domani.
Fatti chiedere da {a} se hai chiuso la porta.
Fatti chiedere da {a} da quanto tempo lo sai.
Fatti chiedere da {a} che cosa significa un gesto.
Fatti chiedere da {a} di abbassare la voce.
Fatti chiedere da {a} di alzare la voce.
Fatti chiedere da {a} di sbrigarti.
Fatti chiedere da {a} un parere.
Fatti chiedere da {a} un favore.
Fatti chiedere da {a} se ne hai la certezza.
Fatti chiedere da {a} di fare una ricerca sul telefono.
Fatti dire da {a} che hai sbagliato qualcosa.
Fatti dire da {a} due volte che hai ragione.
Fatti dire da {a} che stai parlando troppo.
Fatti dire da {a} che cosa vuole per cena.
Fatti dire da {a} una data importante.
Fatti dire da {a} quanti anni ha una persona famosa.
Fatti dire da {a} che ti vuole bene.
Fatti dire da {a} che ti comporti in modo strano.
Fatti dire da {a} di non muoverti.
Fatti dire da {a} che cosa farebbe al posto tuo.
Fatti dire da {a} il titolo di una canzone che stai canticchiando.
Fatti correggere da {a} un conto sbagliato.
Fatti correggere da {a} il titolo di un film.
Fatti correggere da {a} una capitale sbagliata.
Fatti correggere da {a} l’autore di una canzone.
Fatti correggere da {a} il modo in cui tieni le carte.
Fatti consigliare da {a} un posto dove andare.
Fatti consigliare da {a} che cosa cucinare.
Fatti consigliare da {a} un regalo per qualcuno.
Fatti consolare da {a}.
Fatti prendere in giro da {a}.
Fatti rispondere da {a} con una sola parola per tre volte di fila.
Fatti rispondere da {a} «boh» o «non saprei».
Fatti offrire qualcosa da {a}.
Fatti prestare qualcosa da {a}.
Fatti raccontare da {a} un ricordo di scuola.
Fatti raccontare da {a} la trama di un film.`.split('\n')},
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
Fai fare a {a} una faccia buffa.
Fai in modo che {a} si sistemi i capelli.
Fai in modo che {a} si sistemi la maglietta o la manica.
Fai in modo che {a} si stropicci gli occhi.
Fai in modo che {a} si gratti la testa.
Fai in modo che {a} alzi entrambe le mani.
Fai in modo che {a} faccia spallucce.
Fai in modo che {a} scuota la testa per dire no.
Fai in modo che {a} annuisca tre volte di fila.
Fai in modo che {a} si metta una mano sul cuore.
Fai in modo che {a} si metta una mano davanti alla bocca.
Fai in modo che {a} sollevi un sopracciglio.
Fai in modo che {a} strizzi gli occhi per leggere qualcosa.
Fai in modo che {a} si guardi le mani.
Fai in modo che {a} si guardi le scarpe o i piedi.
Fai in modo che {a} si volti verso una porta.
Fai in modo che {a} indichi il soffitto.
Fai in modo che {a} tocchi il tavolo con tutte e due le mani.
Fai in modo che {a} bussi su qualcosa di legno.
Fai in modo che {a} incroci le dita.
Fai in modo che {a} saluti con la mano.
Fai in modo che {a} faccia un inchino.
Fai in modo che {a} balli, anche solo con le spalle.
Fai in modo che {a} tenga il tempo con il piede o con la mano.
Fai in modo che {a} fischi.
Fai in modo che {a} applauda mentre tu resti immobile.
Fai in modo che {a} faccia finta di piangere.
Fai in modo che {a} rida con la bocca chiusa.
Fai in modo che {a} imiti un accento straniero.
Fai in modo che {a} imiti la voce di un parente.
Fai in modo che {a} imiti il suono di un mezzo di trasporto.
Fai in modo che {a} dica una parola al contrario.
Fai in modo che {a} faccia lo spelling di una parola.
Fai in modo che {a} reciti una filastrocca.
Fai in modo che {a} canti la sigla di un cartone animato.
Fai in modo che {a} pronunci il proprio nome e cognome.
Fai in modo che {a} conti all’indietro.
Fai in modo che {a} dica i giorni della settimana di fila.
Fai in modo che {a} dica la tabellina di un numero.
Fai in modo che {a} descriva un oggetto senza nominarlo.
Fai in modo che {a} legga qualcosa sullo schermo del tuo telefono.
Fai in modo che {a} ti mostri una cicatrice, un neo o un tatuaggio.
Fai in modo che {a} ti mostri il palmo della mano.
Fai in modo che {a} si tolga qualcosa: occhiali, anello, felpa o ciabatte.
Fai in modo che {a} indossi qualcosa di tuo.
Fai in modo che {a} beva un sorso d’acqua subito dopo una tua frase.
Fai in modo che {a} vada in un’altra stanza.
Fai in modo che {a} apra o chiuda una porta.
Fai in modo che {a} apra il frigorifero o un cassetto.
Fai in modo che {a} controlli se ha ricevuto un messaggio.
Fai in modo che {a} mandi un messaggio a qualcuno.
Fai in modo che {a} cerchi una foto vecchia.
Fai in modo che {a} metta una canzone.
Fai in modo che {a} sposti il proprio bicchiere.
Fai in modo che {a} ti riempia il bicchiere.
Fai in modo che {a} pieghi un foglio o un tovagliolo.
Fai in modo che {a} tenga in equilibrio qualcosa.
Fai in modo che {a} ti passi qualcosa con la mano sinistra.
Fai in modo che {a} ti tocchi una spalla o un braccio.
Fai in modo che {a} ti sistemi i capelli o il colletto.
Fai in modo che {a} faccia un brindisi, anche senza bicchieri.
Fai in modo che {a} stringa il pugno in segno di vittoria.
Fai in modo che {a} faccia una smorfia di disgusto.
Fai in modo che {a} resti in silenzio per trenta secondi.`.split('\n')},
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
Tieni chiuso un solo occhio per un turno intero.
Tocca un oggetto di legno a ogni tuo turno, per quattro turni.
Guarda {a} negli occhi ogni volta che scarti, per quattro turni.
Non guardare mai {a} negli occhi per tre turni.
Sorridi ogni volta che {a} pesca, per quattro volte.
Tieni il mignolo alzato ogni volta che peschi, per quattro turni.
Pesca sempre con due dita sole, per quattro turni.
Posa le carte sul tavolo e riprendile a ogni turno, per tre turni.
Conta le tue carte a voce bassa a ogni turno, per tre turni.
Gira il busto di lato per un turno intero.
Tieni le spalle alzate per un turno intero.
Tieni una gamba incrociata sull’altra e cambiala a ogni turno, per quattro turni.
Tieni le ginocchia unite e i piedi sollevati per dieci secondi.
Tocca con il piede una gamba del tavolo tre volte.
Accarezza un oggetto come se fosse un animale per cinque secondi.
Parla a un oggetto per qualche secondo, sottovoce.
Saluta una carta prima di scartarla.
Ringrazia il mazzo dopo aver pescato, sottovoce, per due volte.
Fai finta di scrivere qualcosa in aria.
Fai finta di togliere un pelo o un filo dal tavolo, per tre volte.
Fai finta di avere un prurito al gomito per un turno.
Fai finta di ricevere una telefonata.
Fai finta di cercare qualcosa nelle tasche per tre volte.
Fai finta di sbadigliare due volte.
Fai finta di non sentire una frase di {a}.
Fai finta di dormire per cinque secondi.
Fai finta di leggere qualcosa di molto interessante sul tavolo.
Fai finta di vincere, con un’esultanza silenziosa.
Cambia espressione tre volte nello stesso turno.
Tieni la bocca aperta per cinque secondi mentre {a} gioca.
Gonfia le guance per cinque secondi, due volte.
Massaggiati la fronte come se avessi un grande pensiero.
Accarezzati una barba immaginaria o vera per cinque secondi.
Mettiti le mani dietro la testa per un turno di {a}.
Intreccia le dita e falle girare per dieci secondi.
Tieni un pugno chiuso per due turni interi.
Tieni il pollice nascosto dentro la mano per tre turni.
Appoggia una carta sulla fronte per tre secondi.
Appoggia una carta sulla guancia per tre secondi.
Ventilati con le carte in mano per un turno.
Nascondi il viso dietro le carte a ogni turno di {a}, per tre turni.
Guarda dietro di te tre volte in tre turni diversi.
Guarda sotto la tua sedia una volta.
Fissa un angolo della stanza per cinque secondi, per due volte.
Alza gli occhi al cielo ogni volta che peschi, per tre turni.
Annuisci tra te e te dopo ogni scarto, per quattro turni.
Scuoti la testa prima di ogni scarto, per tre turni.
Fai schioccare la lingua tre volte in tre turni diversi.
Canticchia sempre la stessa nota per cinque secondi, per due volte.
Respira profondamente prima di ogni turno, per cinque turni.
Di’ «mmh» prima di pescare, per quattro turni.
Di’ «perfetto» dopo ogni pescata, per quattro turni.
Pesca con gli occhi chiusi per tre turni.
Scarta girando la carta su se stessa, per tre turni.
Scarta la carta di traverso rispetto alla pila, per quattro turni.
Sistema la pila degli scarti a ogni tuo turno, per quattro turni.
Allinea tre oggetti sul tavolo in perfetto ordine.
Cambia posto a una tua combinazione sul tavolo.
Siediti sul bordo della sedia per tre turni.
Togliti e rimettiti qualcosa, come un anello o gli occhiali.
Arrotola e srotola una manica due volte.
Annoda e sciogli qualcosa: un laccio, un filo o un tovagliolo.
Fai un suono con un bicchiere o una tazza, per due volte.
Tieni una penna o un cucchiaio in mano per tre turni senza usarli.
Tocca lo stesso punto del tavolo prima di ogni pescata, per cinque turni.
Batti un ritmo di tre colpi, sempre uguale, per tre volte.
Applaudi una sola volta in un momento senza senso.
Fai il segno della vittoria con le dita per due volte.
Fai girare una carta tra le dita per un turno.
Tieni le carte con una mano sola per quattro turni.`.split('\n')},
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
Fai chiedere a {a} dov’è finito qualcosa.
Metti un oggetto rotondo al centro del tavolo e lascialo lì per tre turni.
Metti qualcosa sotto il mazzo per un turno.
Scambia il tuo bicchiere con quello di {a}.
Sposta la sedia di {a} di poco mentre non guarda o è in piedi.
Metti un pezzetto di carta sotto il telefono di {a}.
Copri un oggetto con un tovagliolo e lascialo coperto fino a fine mano.
Metti un libro in un posto assurdo.
Appoggia un oggetto sulla spalla per cinque secondi.
Costruisci una torre di almeno tre oggetti di {a}.
Disponi alcuni oggetti in ordine di altezza.
Disponi alcuni oggetti a forma di cerchio.
Metti insieme tre oggetti dello stesso colore.
Porta a tavola un oggetto del bagno.
Porta a tavola un oggetto della cucina che non serve.
Porta a tavola un peluche, una candela spenta o un soprammobile.
Lascia una moneta vicino a {a} senza dire niente.
Lascia una carta di un altro mazzo, o uno scontrino, vicino a {a}.
Metti un elastico o un filo intorno a un oggetto di {a}.
Metti una tua ciabatta o scarpa accanto a quella di {a}.
Gira tutte le etichette o le scritte degli oggetti dalla stessa parte.
Chiudi qualcosa che {a} ha lasciato aperto.
Apri qualcosa che {a} ha lasciato chiuso, senza frugare tra le sue cose.
Cambia la luminosità o il volume di uno schermo in vista.
Cambia la canzone o abbassa la musica senza dirlo.
Spegni e riaccendi una luce.
Fai cadere un tovagliolo dalla parte di {a} e fallo raccogliere.
Fai tenere a {a} il tuo telefono per almeno dieci secondi.
Fai tenere a {a} le tue carte per un momento, coperte.
Fai piegare a {a} qualcosa di tuo.
Fai portare a {a} qualcosa da un’altra stanza.
Fai buttare qualcosa a {a}.
Fai cercare a {a} un oggetto che hai in mano tu.
Fai cercare a {a} un oggetto che è davanti ai suoi occhi.
Fai pulire il tavolo a {a}, anche solo un angolo.
Fai sistemare un cuscino a {a}.
Fai indovinare a {a} che cosa hai in tasca.
Fai scambiare di posto a {a} due oggetti.
Fai provare a {a} un cappello, una sciarpa o un paio di occhiali.
Fai mettere a {a} qualcosa in testa.
Fai scrivere a {a} il proprio nome.
Fai firmare qualcosa a {a}.
Fai fare a {a} un aereo o una barchetta di carta.
Fai usare a {a} un oggetto come microfono.
Fai accettare a {a} un oggetto che non ha chiesto.
Fai misurare a {a} il tavolo con le mani o con un oggetto.
Fai contare a {a} quanti oggetti ci sono sul tavolo.`.split('\n')},
s:{v:10,t:'Fai credere a {a} che @.',l:'hai sentito bussare alla porta|domani cambia l’ora|ti è arrivato un messaggio strano|hai dimenticato qualcosa di importante|hai visto passare un insetto|un negozio vicino a casa ha chiuso|hai appena avuto un déjà-vu|il telefono ha squillato|hai visto un film che non esiste|una parola inventata da te esiste davvero|un animale famoso ha un’abitudine assurda|qualcuno ha chiesto sue notizie|stai per starnutire|hai letto una notizia assurda stamattina|hai già giocato a una versione diversa della Scala 40|un attore famoso ha cambiato lavoro|hai un piano infallibile per vincere|hai una mano terribile quando invece è buona|hai una mano splendida quando invece è pessima|sta per piovere|hai imparato una parola in giapponese|hai cambiato idea su una cosa importante|ti fa male un dito|hai incontrato qualcuno che conoscete|una ricetta si fa con un ingrediente impossibile|un cibo comune viene da un paese improbabile|manca una carta nel mazzo|hai sentito odore di bruciato|hai comprato qualcosa di inutile|un vicino ha preso un animale particolare|sai riconoscere le carte dal dorso|hai contato tutti i jolly già usciti|hai scoperto un trucco per addormentarti subito|il frigorifero fa un rumore nuovo|hai sognato questa partita|hai un parente con un nome assurdo|c’è una festa nazionale di cui non sapeva niente|hai una regola segreta per scartare|a scuola ti chiamavano con un soprannome ridicolo|esiste un campionato di una cosa assurda|hai trovato una moneta per strada|hai perso una scommessa|ti hanno scambiato per un’altra persona|hai una memoria perfetta per i numeri|sai leggere il labiale|il mazzo è stato mescolato male|una carta è segnata|hai sentito un tuono|sta passando un’ambulanza|il pavimento è storto|il tavolo balla|una luce sta lampeggiando|l’orologio va avanti di cinque minuti|il caffè ha un sapore diverso dal solito|hai mangiato qualcosa di strano oggi|hai ricevuto una chiamata da un numero sconosciuto|hai vinto un premio|ti hanno offerto un lavoro assurdo|un tuo amico si è trasferito all’estero|vuoi cambiare colore di capelli|vuoi iscriverti a un corso improbabile|vuoi imparare a suonare uno strumento rumoroso|hai deciso di non mangiare più un cibo che ami|hai iniziato a collezionare qualcosa di inutile|hai letto che le zanzare hanno una preferenza insolita|il mese prossimo c’è un giorno in più|una città famosa ha cambiato nome|una parola normale ha un plurale assurdo|esiste un verbo che non esiste|un proverbio famoso in origine era diverso|un cibo è stato inventato per sbaglio|un cartone animato è tratto da una storia vera|un cantante famoso è tuo lontano parente|hai conosciuto qualcuno di famoso|nella tua infanzia avevi un vicino celebre|una volta hai dormito in un posto incredibile|sai dire una frase in finlandese|hai un portafortuna segreto|hai una carta che ti porta sfortuna|hai già la carta per chiudere|ti manca una sola carta|stai raccogliendo i re|stai raccogliendo i cuori|hai dimenticato di chi è il turno|le regole dicono una cosa che non dicono|hai sentito suonare il telefono in un’altra stanza|hai visto un’ombra|ti è venuto il singhiozzo'.split('|')},
c:{v:5,t:'Usa la parola «@» in tre frasi diverse, in modo naturale.',l:'praticamente|effettivamente|sostanzialmente|clamoroso|melodia|pinguino|strategia|cosmico|nostalgia|burocrazia|elegante|zucchina|misterioso|ufficiale|medioevo|satellite|leggendario|burrasca|diplomazia|tragedia|geografia|elastico|sospetto|mirtillo|rivoluzione|fragile|televendita|rinascimento|prudenza|calabrone|destino|provincia|archeologo|magnifico|contratto|turista|energia|tartufo|eclissi|velluto|circostanza|sindaco|orchestra|epico|meteorite|cerimonia|delizioso|garanzia|labirinto|pantofola|telecomando|imbarazzante|cavolfiore|filosofia|maratona|scientifico|avventura|tradizione|parabola|polemica|temporaneo|catastrofe|assurdo|romantico|dinosauro|gravità|ottimista|scarabocchio|imprevedibile|cappuccino|telenovela|microscopico|gigantesco|spettacolare|democrazia|investimento|brontolone|capolavoro|invisibile|metropolitana|ginnastica|pettegolezzo|matrioska|trasparente|ippopotamo|acrobazia|maleducato|provvisorio|ventaglio|ombrellone|specchietto|favoloso|esagerato|sottovuoto|guinzaglio|pennichella|scorciatoia|vertigine|caramella|millennio|terrazza|supplente|passeggiata|calcolatrice|inquilino|cespuglio|palcoscenico|campanello|sbadiglio|arrampicata|malinteso|girandola|portinaio|zanzariera|spaghettata|bizzarro|fuochi d’artificio|sonnambulo|sgabello|impareggiabile|baccano|chiacchierata|tramezzino|ghirigoro'.split('|')},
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
Usa un termine medico in una frase.
Inizia tre frasi con «Secondo me».
Inizia tre frasi con «In realtà».
Inizia tre frasi con «Ti dirò».
Inizia una frase con «Ai miei tempi».
Inizia una frase con «Come diceva mia nonna».
Finisci tre frasi con «e basta».
Finisci tre frasi con «o no?».
Finisci una frase con «e vissero tutti felici e contenti».
Usa la stessa parola per iniziare quattro frasi.
Usa tre diminutivi nella stessa frase.
Usa tre aggettivi di fila per descrivere una carta.
Usa una similitudine con un animale.
Usa un modo di dire sul cibo.
Usa un modo di dire sul tempo atmosferico.
Usa una parola in dialetto.
Usa una parola antica come «orsù» o «codesto».
Usa il termine sbagliato per un oggetto comune, senza correggerti.
Usa un tono da documentario per descrivere {a}, in una frase.
Usa un tono da venditore per descrivere un oggetto sul tavolo.
Usa un tono da meteorologo per parlare della partita.
Usa un tono da detective per fare una domanda.
Parla per un turno solo con domande.
Parla per un turno solo con frasi di tre parole.
Parla come se foste in diretta televisiva per una frase.
Parla di una carta come se fosse una persona.
Parla di un oggetto come se ti avesse offeso.
Parla dei tuoi programmi per il 2050.
Parla di un film che non hai visto come se lo conoscessi bene.
Rispondi «dipende» a tre domande.
Rispondi «esatto» a qualcosa che non è una domanda, due volte.
Rispondi a una domanda con un proverbio.
Rispondi a una domanda parlando di tutt’altro.
Rispondi a una domanda con un numero.
Ripeti una frase di {a} trasformandola in domanda, tre volte.
Ripeti due volte la stessa parola nella stessa frase, in tre frasi diverse.
Completa una frase di {a} prima che la finisca, due volte.
Chiedi a {a} di indovinare qualcosa e poi non dire la risposta.
Chiedi a {a} il significato di una parola che conosci.
Chiedi a {a} che cosa ha sognato.
Chiedi a {a} un’opinione su una questione inutile.
Chiedi il permesso per qualcosa che non lo richiede.
Chiedi l’ora due volte nella stessa mano.
Racconta qualcosa al presente come se stesse succedendo adesso.
Racconta una cosa noiosa con grande entusiasmo.
Racconta una cosa entusiasmante con tono annoiato.
Racconta qualcosa che ti è successo cambiando il finale.
Di’ un numero a caso in mezzo a una frase.
Di’ tre volte il nome di {a} nella stessa frase o quasi.
Di’ il nome di una carta sbagliando il seme.
Di’ «come dicevamo» parlando di qualcosa che non avete detto.
Di’ «non per vantarmi» prima di qualcosa di banale.
Di’ «segnatelo» dopo una frase senza importanza.
Di’ una cosa ovvia come se fosse una scoperta.
Di’ uno scioglilingua a voce bassa.
Di’ una parola lunga sillabandola.
Fai tre complimenti a tre oggetti diversi.
Fai una domanda a {a} e rispondi tu.
Fai una promessa esagerata.
Fai un piccolo riassunto della mano a voce alta.
Fai i complimenti a {a} per qualcosa di normalissimo.
Non usare la parola «carta» per tutta la mano.
Non dire nessun numero per tre turni.
Non rispondere subito a {a}: conta fino a tre ogni volta, per tre volte.`.split('\n')},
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
Fai appoggiare a {a} le carte sul tavolo per almeno tre secondi.
Fai dire a {a} quanti punti pensa di avere in mano.
Fai dire a {a} che ha delle carte orribili.
Fai dire a {a} che ha delle belle carte.
Fai dire a {a} quale seme preferisce.
Fai dire a {a} quale carta vorrebbe pescare.
Fai dire a {a} di chi è il turno quando è già chiaro.
Fai dire a {a} «era la mia».
Fai dire a {a} «non ci posso credere» per una carta.
Fai esultare {a}.
Fai pentire {a} di uno scarto.
Fai toccare a {a} una carta degli scarti senza prenderla.
Fai raddrizzare il mazzo a {a}.
Fai ricontare a {a} le proprie carte.
Fai spiegare a {a} perché ha scartato una carta.
Fai ricontrollare a {a} una combinazione già calata.
Fai ammettere a {a} che stai giocando bene.
Fai ammettere a {a} che ha fatto un errore.
Fai discutere {a} su una regola.
Fai guardare a {a} il segnapunti due volte.
Fai fare a {a} una previsione su chi vincerà.
Fai coprire a {a} le proprie carte per paura che tu le veda.
Fai esitare {a} per almeno cinque secondi prima di scartare.
Convinci {a} che stai per chiudere quando non è vero.
Convinci {a} che ti serve una carta che non ti serve.
Chiama un seme con un nome inventato per tutta la mano.
Dai un voto a ogni scarto di {a}, per tre turni.
Festeggia ogni volta che {a} pesca, per tre volte.
Chiedi a {a} di tifare per te.
Sbaglia apposta l’ordine delle carte in una combinazione e poi correggiti.
Prova a pescare quando tocca a {a}.
Proponi a {a} un accordo che non ha senso.
Sfida {a} a indovinare la prossima carta.
Scarta una carta annunciandola con un titolo nobiliare.
Ordina le carte in mano dalla più alla meno simpatica, e spiega a {a} perché.`.split('\n')}
};
const ogniMissione=Object.keys(MISSIONI).flatMap(k=>MISSIONI[k].l.map((_,i)=>k+i));
/* Dall'identificativo al testo e ai punti */
function missione(id){const f=MISSIONI[String(id)[0]],x=f?.l[+String(id).slice(1)];return x==null?null:{x:f.t?f.t.replace('@',x):x,v:f.v}}
