# Segnapunti Scala 40

Un tavolo da Scala 40 per due: segna mani, punti e partite, e rende ogni mano un po' diversa con imprevisti, poteri e missioni segrete.

![Una partita in corso](anteprima.png)

## Che cosa fa

- **Punti:** si toccano le carte rimaste in mano e la somma si fa da sola. Limite a 101, 201 o 301; ogni mano si può correggere o eliminare.
- **Imprevisti:** 27 carte, una per mano. Quelle che toccano i punti entrano nel conto da sole.
- **Poteri:** 10 in tutto, tre a testa pescati a sorte. Ciascuno vale una volta a partita.
- **Missioni segrete:** 26 obiettivi che tolgono 5, 10 o 15 punti.
- **Storico e sfide:** testa a testa, posta in palio con i pegni da riscuotere, 12 medaglie e una gara che cambia ogni mese.

## Aprirlo

Sono file statici, senza installazione né compilazione: basta aprire `index.html` in un browser.

Per averlo online con GitHub Pages: **Settings → Pages → Deploy from a branch**, ramo `main`, cartella `/ (root)`. Dopo la prima visita funziona anche senza rete e si può aggiungere alla schermata Home.

## Dove finiscono i dati

Partite e nomi restano nel browser del dispositivo (`localStorage`) e non passano da nessun server. Due telefoni quindi non si sincronizzano da soli: in **Regole → I vostri dati** si copiano da uno e si uniscono sull'altro.

La stessa pagina funziona anche come artifact di Claude: lì usa l'archivio condiviso della pagina.

## Aggiungere carte

Imprevisti, poteri, missioni, medaglie e idee per la posta stanno in `mazzi.js`. Per un imprevisto o una missione basta una riga:

```js
assi: {n: 'Assi pesanti', d: 'Ogni asso rimasto in mano costa 20 punti.', ace: 20, art: ['As', 'Ah', 'Ac']},
```

I campi disponibili sono spiegati in cima al file.

| File | Contenuto |
| --- | --- |
| `index.html` | Struttura della pagina |
| `style.css` | Aspetto |
| `mazzi.js` | Imprevisti, poteri, missioni, medaglie |
| `figure.js` | Illustrazioni in SVG |
| `app.js` | Calcoli, comandi e salvataggio |
| `sw.js`, `manifest.webmanifest` | Uso senza rete e installazione |
