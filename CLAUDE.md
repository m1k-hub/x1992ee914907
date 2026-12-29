# MKSTUDIO: istruzioni per Claude Code

Chi lavora qui conosce già il progetto: non rispiegarlo da zero. Leggi anche `RIPRESA.md`, che dice a che punto siamo.
Rispondi in italiano, senza gergo, col punto principale in cima. Il nome è **MKSTUDIO**, non «MKDESIGN».

## PRIMA COSA, OGNI VOLTA: avere la versione giusta

GitHub non aggiorna da solo la copia sul computer. Prima di guardare o cambiare qualsiasi cosa:

1. `git remote -v` deve dire `m1k-hub/x1992ee914907`. Se la cartella aperta non è questa (oppure non è un deposito git, o è stata scaricata come zip), non lavorarci: scaricare di nuovo con `git clone https://github.com/m1k-hub/x1992ee914907.git` in una cartella nuova e aprire Claude Code lì dentro.
2. `git status`: se ci sono modifiche fatte qui, **non buttarle**. Salvarle in un ramo (`git switch -c mie-modifiche`, `git add -A`, `git commit -m "Modifiche locali"`), poi `git switch main`.
3. `git pull` sul ramo `main`.
4. Controllare che la prima riga di «Versione» in `RIPRESA.md` sia la stessa che si legge su GitHub, e che esista il file indicato lì.
5. Spegnere eventuali server rimasti accesi da una cartella vecchia (stessa porta 5494 = si vede il sito vecchio), riaccendere da qui e ricaricare con Ctrl+F5 (Mac: Cmd+Shift+R).

Il sito è nella cartella `sito/`, il ramo è `main`. **mkstudio.works non serve per controllare:** online c'è una versione più vecchia.

## Accendere il sito

Dalla cartella principale, uno dei due:

```
npx serve sito -l 5494
python -m http.server 5494 -d sito
```

(Su Mac `python3`.) Non aprire `index.html` col doppio clic: il 3D non si carica.

| Indirizzo | Cosa fa |
|---|---|
| `/?prelog=no` | salta il caricamento iniziale |

Dopo una modifica ricaricare con Ctrl+F5 (Mac: Cmd+Shift+R).

## Com'è fatto

Sito statico: HTML, CSS e JavaScript, nessuna compilazione. GSAP arriva da cdnjs, Lenis e three.js sono nel progetto.

La pagina, dall'alto: caricamento → hero bianca col MacBook 3D → si entra nello schermo del portatile → frase → LAVORI → SU DI NOI → SERVIZI in 3D → si esce dal portatile sul fondo pagina coi contatti. Dopo la hero è tutto scuro.

| File in `sito/` | Cosa contiene |
|---|---|
| `index.html` | hero, menu, caricamento e l'ordine degli script (conta: non cambiarlo) |
| `base.js` | `window.mk`: funzioni comuni, `mk.fermo` (movimento ridotto), `mk.aperto` (caricamento finito) |
| `sito.css` | colori, misure e curva comuni, hero, barra |
| `prelog.js`, `prelog-*.js`, `prelog.css` | il caricamento: foto dei materiali, poi il riquadro tirato dalla freccia |
| `capo.js`, `capo.css` | logo in alto e menu |
| `hero.js`, `mosso.js`, `hero-mac.js` | testi della hero, effetto mosso, MacBook 3D |
| `entrata.js`, `centrale/cerniera.js` | ingresso e uscita dal portatile, sfondo a onde grigie, «foglio» che scorre |
| `centrale/servizi.js`, `centrale/servizi.css` | tavola dei LAVORI (testi in `DATI`), scorrimento con Lenis |
| `centrale/frase.js`, `.css` | la frase dopo l'ingresso |
| `centrale/viaggio.js`, `.css` | SERVIZI in 3D: strada, telecamera, ritmo, testi (`TAPPE`) |
| `centrale/viaggio-entrata.js` | l'entrata nei Servizi: la croce gigante che si apre e la strada che ci passa dentro |
| `centrale/viaggio-croci.js` | le croci di linee, i puntini e i gruppetti di crocette |
| `centrale/viaggio-lista.js` | l'elenco a rullo a sinistra |
| `centrale/viaggio-shader.js`, `viaggio-moto.js` | i programmi della scheda video (macchia, cielo, linee, distorsione) e la spinta del mouse |
| `centrale/oggetti/` | i sei gruppi di oggetti 3D, uno per servizio; `base.js` ha materiale e forme comuni |
| `centrale/uscita.js`, `.css` | uscita dal portatile e fondo pagina |
| `centrale/servizi-tela.js` | la copia del foglio che si vede dentro lo schermo durante l'ingresso |
| `centrale/accesso.js` | voci del menu e tastiera |
| `noi.js`, `noi.css` | SU DI NOI |
| `foto/`, `video/`, `centrale/carte/`, `lab/macbook/` | immagini, video, modello 3D e three.js |

### Cose da sapere prima di toccare

- **La pagina non scorre come una pagina normale.** `#srv` è un foglio fisso: lo muove `mkCerniera.oltre` (`O`). Per spostarsi: `O.muovi(quanti pixel)` oppure `mkVai("#lavori")`. `window.scrollTo` non serve a niente.
- **I Servizi in 3D** stanno su una tela ferma sopra il foglio. Nel foglio c'è solo uno spazio vuoto (`#servizi`): quanto se n'è scorso decide dove sta la telecamera. La scena si prepara poco dopo l'apertura della hero.
- **Se una scena 3D non si vede**, aprire `/?prelog=no&errori` e guardare la console: con `errori` si leggono gli sbagli dei programmi della scheda video.
- **Durante l'ingresso si vede una copia disegnata**, non la pagina vera. `servizi-tela.js` ricopia linee, croci, testi e video, ma non i ritagli (`clip-path`) né i testi ruotati. Se cambi la prima schermata dopo l'ingresso, controlla l'ingresso senza saltarlo.
- **Lo sfondo** si regola in `centrale/cerniera.js`: `C1` e `C2` sono i due grigi, `uOra * .05` la velocità.
- **Video:** ognuno ha tre file con lo stesso nome (`-av1.mp4`, `-h264.mp4`, `.webp` per l'immagine ferma). Vanno cambiati insieme. AV1 a 8 bit: a 10 bit Chrome rende verdi i grigi scuri.
- **Telefono:** cambia disposizione a 900 e a 760 pixel.

## Stile, già deciso

- Hero e ingresso nel portatile non si toccano.
- Colori: bianco, nero, grigi e bordò `#7a2226`. Linee grigio scuro `#4b4f57`, croci piccole rosse `#b5444b`. Niente arancione.
- Caratteri: After per le insegne, Urbanist per tutto il resto.
- Sul computer il contenuto sta nella colonna centrale, larga il 68%.
- Servizi: spazio nero, poche croci grandi di sole linee, tanto vuoto. Oggetti 3D opachi, a spigoli vivi: mai lucidi e tondi.
- Movimenti lenti e puliti, ogni cosa entra animata una volta sola. Foto e video scivolano un po' dentro la loro cornice.
- Pochi elementi per schermata. Niente card arrotondate in griglia da tre, ombre morbide, aloni, sfumature viola-blu, bottone «scorri», pallino sopra i titoli.
- Già provati e scartati (altri in `RIPRESA.md`): foto che nascono a quadretti nei Servizi della colonna, un segno rosso che corre sulle linee, foto che segue il mouse, linee verticali su tutto il fondo.
- I lavori mostrati sono solo i quattro che ci sono: non aggiungerne altri senza chiedere.
- Due schede dei Lavori non hanno il bottone «Vai al sito» apposta (`url: ""`): non riaccenderlo senza chiedere.

## Come si lavora

1. Prima si parla, poi si scrive codice. Si cambia solo quello che è stato chiesto, una sezione alla volta.
2. Una sezione nuova parte da un sito vero, guardato dal vivo e nominato in chat prima di costruire. Se ne prende la struttura, non la copia.
3. Prima di dire «fatto», guardare il movimento con una serie di schermate ravvicinate: 1707×890, 1366×680 e 390×844, più l'ingresso dal portatile.
4. File sotto le 500 righe.

## Note, commenti e pubblicazione

- **Questo deposito è pubblico.** Mai metterci password, chiavi, dati di clienti, prezzi o conversazioni.
- **Nessun commento nei file dentro `sito/`:** sono gli stessi che vanno online. Gli appunti si scrivono in `RIPRESA.md`, senza nomi di persone.
- Messaggi dei commit corti e neutri.
- Prima di cominciare `git pull`. Lavorare su un ramo proprio (`git switch -c nome-della-modifica`) e caricare quello, così le modifiche si uniscono senza sovrascriversi.
- **Caricare qui non pubblica il sito.** mkstudio.works si aggiorna a parte, dal computer principale e solo quando viene deciso: non lanciare `vercel deploy`.
- `noindex` in `sito/vercel.json` resta finché non si decide il lancio.
