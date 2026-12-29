# Da dove si riparte (29/12/2026)

## Versione

**29/12/2026, notte.** Per riconoscerla: esiste `sito/centrale/viaggio-entrata.js`, non esiste più `sito/centrale/galleria.js`, e nei Servizi si entra passando dentro una croce gigante. Se non è così la copia è vecchia: vedere «Prima cosa, ogni volta» in `CLAUDE.md`.

## Adesso

**Online su https://mkstudio.works c'è ancora la versione del 27/12**: per vedere questa va accesa in locale (`CLAUDE.md`).

La pagina: hero bianca col portatile → si entra nello schermo → frase → LAVORI → SU DI NOI → **SERVIZI in 3D** → si esce dal portatile sul fondo pagina. La Galleria è stata tolta.

## Servizi: lo spazio delle croci

Spazio nero, croci 3D di sole linee, un filo che fa da guida e la telecamera che lo segue da dietro. A ogni servizio compare il suo gruppo di oggetti 3D, accanto al filo.

- **Entrata:** una croce gigante di sole linee in mezzo alla strada. Il filo arriva da destra, va a sinistra verso la croce, i quattro bracci si aprono, ci si passa dentro e con **una curva sola**, leggera, verso destra si arriva al primo servizio. Niente rettilineo, niente curve in più.
- **Filo:** la punta luminosa corre avanti; davanti a lei si vede una traccia tenue del percorso.
- **Strada dopo il primo servizio:** curve larghe tutte uguali, una a sinistra e una a destra, una per servizio. Alla fine prosegue dritta.
- **Scorrimento:** alleggerito e accorciato, circa 6 scatti di rotella fra un servizio e l'altro.
- **Oggetti e testo si scambiano di lato:** in 01, 03 e 05 oggetto a destra e testo a sinistra, in 02, 04 e 06 il contrario. Gli oggetti stanno sempre dietro al filo (tranne sul telefono).
- **Croci:** la croce del sito, quattro bracci col vuoto in mezzo, solo i contorni, nessun riempimento. Sono ferme nello spazio e **non si spengono mai**: lontane sono nel buio, avvicinandosi si accendono, spariscono solo quando ci si passa oltre.
- **Stelle:** crocette singole, sparse, grigio scuro.
- **Elenco a sinistra:** piccolo, gira come la rotella dell'ora sul telefono, tutte le voci della stessa misura.
- **SERVIZI** in basso a sinistra. Il testo dei servizi sta sempre ad almeno 100 pixel dai bordi (computer).
- Restano la macchia che sale all'inizio, i puntini e la distorsione ai lati.

Già provati e scartati: l'entrata dritta, la linea già tutta tracciata con la telecamera che ci si posa sopra, due curve di fila dopo la croce, la galassia, la strada a spirale con tante linee, le card coi video, gli oggetti lucidi e tondi, le croci che si disegnano da sole a ogni servizio, le croci tutte in fila, troppe croci insieme, le lettere MK al posto delle croci, le stelle a gruppetti.

### Dove si cambia cosa

| Cosa | Dove |
|---|---|
| Posizione delle croci all'arrivo | `ARRIVO` in `sito/centrale/viaggio-croci.js` |
| Posizione delle croci davanti ai servizi | `SOSTE`, stesso file, una riga per servizio |
| Zone da lasciare libere dalle croci (elenco, oggetto, testo) | `ZONE`, stesso file |
| Le stesse cose sul telefono | `ARRIVO_T`, `SOSTE_T`, `ZONE_T` |
| Testi dei sei servizi | `TAPPE` in `sito/centrale/viaggio.js` |
| Strada fra i servizi: passo, coda, larghezza delle curve | `LEG`, `CODA`, `LARGA`, stesso file |
| Strada dell'entrata: giro attorno alla croce, curva dopo, spostamento di lato | `AVVITA`, `PIEGA`, `FIANCO` e `strada()` in `sito/centrale/viaggio-entrata.js` |
| Quanto corre avanti la punta del filo | `guida` in `sito/centrale/viaggio.js` |
| Quanto si scorre fra un servizio e l'altro | `RITMO`, stesso file |
| Quanto è pesante lo scorrimento | `O.muovi` e `SPINTA` in `sito/centrale/servizi.js` |
| Grandezza e posizione delle scritte | `sito/centrale/viaggio.css` |

Una croce si scrive `[x, y, altezza, distanza, inclinazione]`: `x` e `y` vanno da 0 a 1 sullo schermo, l'altezza è una frazione dello schermo, la distanza va da circa 28 (vicina) a 145 (lontana), l'inclinazione è un numero da 0 a 4. Se una croce si accavalla a un'altra o finisce sulla strada, dietro un oggetto o dietro un testo viene spostata, e se non c'è posto non viene messa.

## Da fare

- Giudicare l'entrata nuova e lo scorrimento più leggero. A metà di alcune curve lo spazio è piuttosto vuoto.
- Numerini dell'elenco a sinistra: molto piccoli, decidere se toglierli o alzarli.
- Giudicare il fondo pagina e il pezzo vuoto, circa uno schermo, fra i Servizi e l'uscita dal portatile.
- Testi dei Servizi: provvisori.
- Materiale degli oggetti 3D: ora è opaco, da decidere se cambiarlo.
- Frase della hero: da rivedere.
- Foto della scheda Portfolio: provvisoria.
- Lancio: togliere `noindex`, solo quando si decide.

## Provato

In Chrome a 1707 e 390 pixel di larghezza: tutto il giro dei Servizi avanti e indietro, fluido e senza errori.

**Non ancora provato:** telefono vero, Safari.

## Diario

Aggiungere qui sotto, dalla più recente: data, cosa è cambiato, cosa resta da provare.

- **29/12/2026, notte** Servizi: entrata dentro la croce gigante, filo che fa da guida, una curva sola fino al primo servizio, scorrimento più leggero. Tolta la Galleria, anche dal fondo pagina.
- **29/12/2026, sera** Servizi: strada semplice che parte dal centro, oggetti e testo che si scambiano di lato, croci che restano sempre, stelle sparse, elenco dimezzato, pellicola del Video chiusa ad anello.
- **29/12/2026** Servizi in 3D nello spazio delle croci, Galleria, uscita dal portatile e fondo pagina nuovo. Tolte le tre versioni dei Servizi di prima.
- **28/12/2026** Progetto preparato per continuare su un altro computer.
- **27/12/2026** Online la pagina centrale scura con le tre versioni dei Servizi. Linee più scure. Sfondo a onde grigie più visibile. I Lavori sono diventati una tavola con quattro schede.
