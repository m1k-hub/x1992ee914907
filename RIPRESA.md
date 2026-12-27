# Da dove si riparte (28/12/2026)

## Adesso

Online su https://mkstudio.works c'è la stessa versione che sta in `sito/`: pagina centrale scura, con **tre versioni dei Servizi fra cui scegliere**.

| Versione | Link | Cosa succede | File |
|---|---|---|---|
| 1. Pannelli (si apre questa) | https://mkstudio.works/?s=1 | i servizi arrivano da destra e si coprono: bianco, nero, bordò | `centrale/pannelli.js` |
| 2. Fascia | https://mkstudio.works/?s=2 | parola e fascia ferme, le voci ci scorrono dentro e l'immagine cambia | `centrale/fascia.js` |
| 3. Fogli | https://mkstudio.works/?s=3 | SERVIZI gigante si sfoca, tre fogli storti si impilano sopra | `centrale/fogli.js` |

## Prossimo passo: scegliere i Servizi

Scelta la versione:
1. togliere i file delle altre due e le loro righe in `index.html`;
2. in `centrale/servizi.js` togliere la lettura di `?s=` e lasciare solo quella scelta;
3. attenzione: `pannelli.js` contiene `mkFilmato`, che serve anche a `fascia.js`. Se resta la 2, va spostato lì;
4. se restano la 1 o la 2, in `servizi-tela.js` si può togliere la riga di `mkCopiaServizi`, che serve solo alla 3.

## Dopo

- Frase della hero «Il primo contatto con il tuo brand è il sito web.»: da rivedere.
- Testi dei Servizi: provvisori.
- Sezione Contatti: da fare. Per ora ci sono solo i contatti nel fondo pagina.
- Video di 20 secondi dello studio: pronto, non è in questo deposito. Da decidere dove va.
- Scurire anche la hero, per legarla al resto: proposto, non deciso.
- Contrasti dei colori secondo le norme di accessibilità (AA): palette da approvare.
- Foto della scheda Portfolio: provvisoria.
- Lancio: togliere `noindex`, solo quando si decide.

## Provato

In Chrome a 1707, 1366 e 390 pixel di larghezza: le tre versioni, l'ingresso dal portatile, il menu, il ritorno alla hero. Nessun errore.

**Non ancora provato:** telefono vero, Safari.

**Difetto noto:** qualche piccolo scatto la prima volta che partono i video e quando si arriva ai Lavori.

## Diario

Aggiungere qui sotto, dalla più recente: data, cosa è cambiato, cosa resta da provare.

- **28/12/2026** Progetto preparato per continuare su un altro computer.
- **27/12/2026** Online la pagina centrale scura con le tre versioni dei Servizi. Linee più scure. Sfondo a onde grigie più visibile. I Lavori sono diventati una tavola con quattro schede.
