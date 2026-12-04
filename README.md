# Emoji-quiz

En quiz til Teams-møder: Værten deler sin skærm, deltagerne rækker hånden op i Teams, og den første må gætte, hvad emojierne betyder. Værten registrerer rigtige og forkerte svar.

## Sådan starter du

1. Dobbeltklik på **`Start quiz.bat`** (åbner quizzen i Microsoft Edge) – eller åbn **`index.html`** direkte i Edge eller Chrome.
2. Vælg emne, skriv deltagernes navne, og klik **Start quizzen**.
3. I Teams: Del **kun browservinduet** med quizzen, ikke hele skærmen.

Der skal ingen server eller installation til. Det hele kører i din browser. Internet bruges kun til skrifttyperne (uden internet bruges systemets skrifttyper).

**Svarark til dig:** Åbn `index.html` i et ekstra browservindue og sæt `#svarark` bag på adressen, fx
`file:///C:/_dev/_env/emoji-quiz/index.html#svarark`. Vinduet følger automatisk med quizzen og viser svarene. Begge vinduer skal være i samme browser.

## Indstillinger

- **Emne:** Jul, Public 360°, Film, Tv-serier, Musik, Computerspil, Arkitektur, Historie og Øl – plus dine egne.
- **Deltagere:**
  - *Dansk og engelsk – alle kan være med* (standard): Kun spørgsmål, som alle kan svare på. Svar vises med både dansk og engelsk titel, og hint og kategori står på begge sprog. Skærmens sprog kan skiftes mellem dansk og engelsk.
  - *Kun dansk:* Alle spørgsmål – også de rent danske – og kun danske titler og tekster.
- **Udseende:** Automatisk (passer til emnet) eller et af temaerne Jul, Quizaften, Biograf, Koncert, Arkade, Museum, Pub og Kontor.
- **Antal spørgsmål** pr. sværhedsgrad (let 1 point, mellem 2 point, svær 3 point), minuspoint og "brug helst nye spørgsmål".

Tastaturgenveje under spillet: `1–9` vælg deltager · `R` rigtigt · `F` forkert · `H` hint · `V` vis svar · `→` næste · `Ctrl+Z` fortryd.

## Tilføj og ret spørgsmål

**I quizzen (hurtigst):** Klik **Rediger spørgsmål og emner**. Her kan du rette, tilføje og slette spørgsmål i det valgte emne og oprette helt nye emner (**+ Nyt emne**). Ændringerne gemmes i browseren.

**Fast i filerne (holder også i andre browsere):**
- Hvert emne er en fil i `templates/`. Åbn fx `templates/film.js` i en teksteditor og tilføj en linje som de andre:
  ```js
  {d:2,int:true,c:'Film',cEn:'Movie',e:'🦇🦸',a:'Batman',alt:'',h:'Gotham City',hEn:'Gotham City'},
  ```
  `d` = sværhed (1–3) · `int` = alle kan svare (`false` = kun med ved "Kun dansk") · `c`/`cEn` = kategori · `e` = emojis · `a` = svar · `alt` = også godkendt (fx engelsk titel) · `h`/`hEn` = hint på dansk/engelsk.
- Et emne, du har lavet i quizzen, gøres fast sådan: **Rediger → Backup og eksport → Eksportér som skabelonfil**, kopiér teksten ind i `templates/egne.js` og genindlæs siden.
- Et helt nyt emne som egen fil: Kopiér en af filerne i `templates/`, giv den et nyt `id`, og tilføj en `<script src="templates/minfil.js"></script>`-linje i `index.html`.

Bemærk: Har du rettet i et indbygget emne i quizzen, bruger browseren din rettede udgave frem for filen. Klik **Gendan standardspørgsmål** for at se filens spørgsmål igen.

## Temaer

Farver, baggrundseffekt (sne, konfetti, stjerner, bobler …) og pynt for hvert tema står i `themes.js`. Kopiér et tema og ret farverne for at lave dit eget.

## Filer

| Fil | Indhold |
|---|---|
| `index.html` | Siden, der åbnes. Her står listen over emnefiler. |
| `app.js` | Spillets logik |
| `style.css` | Layout og styling |
| `themes.js` | Visuelle temaer |
| `templates/*.js` | Emner med spørgsmål |
| `Start quiz.bat` | Åbner quizzen i Edge |
