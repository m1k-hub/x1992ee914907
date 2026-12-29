# Da dove si riparte (29/12/2026)

## Adesso

In `sito/` c'è la versione nuova. **Online su https://mkstudio.works c'è ancora quella del 27/12**: per vedere questa va accesa in locale (`CLAUDE.md`).

La pagina: hero bianca col portatile → si entra nello schermo → frase → LAVORI → SU DI NOI → **SERVIZI in 3D** → GALLERIA → si esce dal portatile sul fondo pagina.

## Servizi: lo spazio delle croci

Spazio nero, croci 3D di sole linee, un filo che parte dal centro dello schermo e la telecamera che lo segue. A ogni servizio compare il suo gruppo di oggetti 3D, accanto al filo.

- **Strada:** semplice. Dritta verso dentro, poi una curva larga a sinistra, una a destra e così via, una per servizio. Alla fine prosegue dritta.
- **Oggetti e testo si scambiano di lato:** in 01, 03 e 05 oggetto a destra e testo a sinistra, in 02, 04 e 06 il contrario. Gli oggetti stanno sempre dietro al filo (tranne sul telefono).
- **Croci:** la croce del sito, quattro bracci col vuoto in mezzo, solo i contorni, nessun riempimento. Sono ferme nello spazio e **non si spengono mai**: lontane sono nel buio, avvicinandosi si accendono, spariscono solo quando ci si passa oltre.
- **Stelle:** crocette singole, sparse, grigio scuro.
- **Elenco a sinistra:** piccolo, gira come la rotella dell'ora sul telefono, tutte le voci della stessa misura.
- **SERVIZI** in basso a sinistra. Il testo dei servizi sta sempre ad almeno 100 pixel dai bordi (computer).
- Restano la macchia che sale all'inizio, i puntini, la distorsione ai lati e lo scorrimento pesante.

Già provati e scartati: la galassia, la strada a spirale con tante linee, le card coi video, gli oggetti lucidi e tondi, le croci che si disegnano da sole a ogni servizio, le croci tutte in fila, troppe croci insieme, le lettere MK al posto delle croci, le stelle a gruppetti.

### Dove si cambia cosa

| Cosa | Dove |
|---|---|
| Posizione delle croci all'arrivo | `ARRIVO` in `sito/centrale/viaggio-croci.js` |
| Posizione delle croci davanti ai servizi | `SOSTE`, stesso file, una riga per servizio |
| Zone da lasciare libere dalle croci (elenco, oggetto, testo) | `ZONE`, stesso file |
| Le stesse cose sul telefono | `ARRIVO_T`, `SOSTE_T`, `ZONE_T` |
| Testi dei sei servizi | `TAPPE` in `sito/centrale/viaggio.js` |
| Forma della strada: tratto dritto, passo fra i servizi, coda, larghezza delle curve | `INIZIO`, `LEG`, `CODA`, `LARGA`, stesso file |
| Quanto si scorre fra un servizio e l'altro | `RITMO`, stesso file |
| Grandezza e posizione delle scritte | `sito/centrale/viaggio.css` |

Una croce si scrive `[x, y, altezza, distanza, inclinazione]`: `x` e `y` vanno da 0 a 1 sullo schermo, l'altezza è una frazione dello schermo, la distanza va da circa 28 (vicina) a 145 (lontana), l'inclinazione è un numero da 0 a 4. Se una croce si accavalla a un'altra o finisce sulla strada, dietro un oggetto o dietro un testo viene spostata, e se non c'è posto non viene messa.

## Da fare

- Giudicare la strada nuova e lo spazio delle croci: a metà di alcune curve è piuttosto vuoto.
- Numerini dell'elenco a sinistra: molto piccoli, decidere se toglierli o alzarli.
- Giudicare Galleria e fondo pagina.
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

- **29/12/2026, sera** Servizi: strada semplice che parte dal centro, oggetti e testo che si scambiano di lato, croci che restano sempre, stelle sparse, elenco dimezzato, pellicola del Video chiusa ad anello.
- **29/12/2026** Servizi in 3D nello spazio delle croci, Galleria, uscita dal portatile e fondo pagina nuovo. Tolte le tre versioni dei Servizi di prima.
- **28/12/2026** Progetto preparato per continuare su un altro computer.
- **27/12/2026** Online la pagina centrale scura con le tre versioni dei Servizi. Linee più scure. Sfondo a onde grigie più visibile. I Lavori sono diventati una tavola con quattro schede.
