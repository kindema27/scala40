# Segnapunti Scala 40

Un tavolo da Scala 40 per due: segna mani, punti e partite, e rende ogni mano diversa con imprevisti, azioni e missioni segrete.

**[Apri il segnapunti](https://kindema27.github.io/scala40/)**

![Una partita in corso](anteprima.png)

![Lo stesso tavolo ai tre livelli di caos](anteprima-caos.png)

## Che cosa fa

- **Punti:** si toccano le carte rimaste in mano e la somma si fa da sola. Limite a 101, 201 o 301; ogni mano si può correggere o eliminare.
- **Imprevisti:** 102 carte, una per mano. Quelle che toccano i punti entrano nel conto da sole.
- **Azioni:** 54 in tutto. Tre a testa all'inizio, poi una nuova ogni 5 mani giocate. Ciascuna vale una volta.
- **Missioni segrete:** una busta a testa a ogni mano, con qualcosa da far fare o dire all'altro senza farsi scoprire. Se riesce si tolgono punti, se ti scopre si prendono. Nel mazzo ce ne sono 1.494 e prima di ripetersi devono uscire quasi tutte.
- **Caos:** dopo 5 mani i punti di chi perde valgono doppio, dopo 10 triplo, dopo 15 quadruplo, e il paesaggio scende un passo alla volta all'inferno. Si può spegnere quando si inizia una partita.
- **Storico e sfide:** testa a testa, posta in palio con i pegni da riscuotere, 14 medaglie e una gara che cambia ogni mese.

## Aprirlo

Sono file statici, senza installazione né compilazione: basta aprire `index.html` in un browser. Dopo la prima visita al sito funziona anche senza rete, e si può aggiungere alla schermata Home.

## Dove finiscono i dati

Dopo l'accesso con Google, partite e nomi stanno in un database Firestore e seguono l'account: si può cambiare telefono e segnare in due sulla stessa partita. Sul dispositivo resta una copia, così si gioca anche senza rete. Possono leggere e scrivere solo gli indirizzi elencati nelle regole del database, non in questo codice.

Senza accesso tutto resta nel browser del dispositivo. Al primo accesso le partite già segnate passano online da sole.

Per usare un database proprio si cambia la configurazione in `nuvola/sorgente.js` e si ricrea `nuvola.js`:

```sh
npm install firebase esbuild
npx esbuild nuvola/sorgente.js --bundle --format=esm --minify --target=es2020 --outfile=nuvola.js
```

La stessa pagina funziona anche come artifact di Claude: lì usa l'archivio condiviso della pagina.

## Aggiungere carte e missioni

Imprevisti e azioni stanno in `mazzi.js`, le missioni in `missioni.js`. Per un imprevisto basta una riga:

```js
assi: {n: 'Assi pesanti', d: 'Ogni asso rimasto in mano costa 20 punti.', ace: 20, art: ['As', 'Ah', 'Ac']},
```

Le missioni nuove vanno in fondo al loro elenco: la posizione serve a ricordare quali sono già uscite. I campi sono spiegati in cima ai due file.

| File | Contenuto |
| --- | --- |
| `index.html` | Struttura della pagina |
| `style.css` | Aspetto |
| `mazzi.js` | Imprevisti, azioni, medaglie |
| `spiegazioni.js` | Spiegazioni lunghe di imprevisti e azioni |
| `missioni.js` | Missioni segrete |
| `figure.js` | Carte e icone |
| `app.js` | Calcoli, comandi e salvataggio |
| `nuvola/sorgente.js`, `nuvola.js` | Accesso Google e database online |
| `img/` | Figure e paesaggi, modellati in 3D |
| `modelli/` | Gli script Blender che li generano |
| `sw.js`, `manifest.webmanifest` | Uso senza rete e installazione |
