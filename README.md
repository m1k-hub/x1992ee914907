# MKSTUDIO, il sito

Online: https://mkstudio.works

| Cosa | Dove |
|---|---|
| Il sito, pronto da aprire | `sito/` |
| Istruzioni per Claude Code: struttura, regole, trappole | `CLAUDE.md` (lo legge da solo) |
| Dove siamo arrivati e cosa manca | `RIPRESA.md` |

## Se hai già scaricato il progetto e lo vedi vecchio

La copia sul computer non si aggiorna da sola. Apri Claude Code dentro la cartella `x1992ee914907` e scrivi:

> Segui «Prima cosa, ogni volta» in CLAUDE.md: aggiorna il progetto senza perdere le mie modifiche, accendi il sito e dimmi che versione vedo.

Attenzione: https://mkstudio.works mostra una versione più vecchia. Quella nuova si vede solo accendendola dal computer.

## Per ripartire su un altro computer

1. Scarica il progetto:

   ```
   git clone https://github.com/m1k-hub/x1992ee914907.git
   ```

2. Apri Claude Code dentro la cartella `x1992ee914907` e scrivi:

   > Leggi CLAUDE.md e RIPRESA.md, accendi il sito in locale e dimmi da dove ripartiamo.

3. Il sito si vede su http://localhost:5494

Non c'è niente da installare per il sito: sono file HTML, CSS e JavaScript normali. Serve solo Node oppure Python per accenderlo in locale.
