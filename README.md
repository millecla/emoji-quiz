# Emoji quiz

A quiz for Teams meetings: the host shares their screen, players raise their hand in Teams, and the first one gets to guess what the emojis mean. The host records correct and wrong answers.

**Play online:** https://millecla.github.io/emoji-quiz/

## Getting started

1. Open **https://millecla.github.io/emoji-quiz/** - or run it locally: double-click **`Start quiz.bat`** (opens the quiz in Microsoft Edge), or open **`index.html`** directly in Edge or Chrome.
2. Choose a topic, enter the players' names and click **Start quizzen** (Start the quiz).
3. In Teams: share **only the browser window** with the quiz, not your whole screen.

No server or installation is needed. Everything runs in your browser. The internet is only used for the fonts (without internet, the system fonts are used).

**Answer sheet for the host:** Open the quiz in a second browser window and add `#svarark` to the end of the address, e.g.
`https://millecla.github.io/emoji-quiz/#svarark` (or `file:///C:/path/to/emoji-quiz/index.html#svarark` locally). The window follows the quiz automatically and shows the answers. Both windows must be in the same browser and opened from the same address (online or local).

## Settings

- **Topic:** Christmas, Public 360°, Movies, TV series, Music, Video games, Architecture, History and Beer - plus your own.
- **Players:**
  - *Danish and English - everyone can play* (default): Only questions everyone can answer. Answers are shown with both the Danish and English title, and hints and categories are shown in both languages. The screen language can be switched between Danish and English.
  - *Danish only:* All questions - including the purely Danish ones - with Danish titles and texts only.
- **Look:** Automatic (matches the topic) or one of the themes Christmas, Quiz night, Cinema, Concert, Arcade, Museum, Pub and Office.
- **Number of questions** per difficulty (easy 1 point, medium 2 points, hard 3 points), minus points for wrong answers, and "prefer new questions".

Keyboard shortcuts during the game: `1-9` pick player · `R` correct · `F` wrong · `H` hint · `V` show answer · `→` next · `Ctrl+Z` undo.

## Adding and editing questions

**In the quiz (fastest):** Click **Rediger spørgsmål og emner** (Edit questions and topics). Here you can edit, add and delete questions in the selected topic and create entirely new topics (**+ Nyt emne**). Changes are saved in the browser.

**Permanently in the files (also works in other browsers):**
- Each topic is a file in `templates/`. Open e.g. `templates/film.js` in a text editor and add a line like the others:
  ```js
  {d:2,int:true,c:'Film',cEn:'Movie',e:'🦇🦸',a:'Batman',alt:'',h:'Gotham City',hEn:'Gotham City'},
  ```
  `d` = difficulty (1-3) · `int` = everyone can answer (`false` = only included with "Danish only") · `c`/`cEn` = category · `e` = emojis · `a` = answer · `alt` = also accepted (e.g. English title) · `h`/`hEn` = hint in Danish/English.
- To make a topic you created in the quiz permanent: **Rediger → Backup og eksport → Eksportér som skabelonfil** (Edit → Backup and export → Export as template file), paste the text into `templates/egne.js` and reload the page.
- A completely new topic as its own file: copy one of the files in `templates/`, give it a new `id`, and add a `<script src="templates/myfile.js"></script>` line in `index.html`.

Note: If you have edited a built-in topic in the quiz, the browser uses your edited version instead of the file. Click **Gendan standardspørgsmål** (Restore default questions) to see the file's questions again.

## Themes

Colours, background effect (snow, confetti, stars, bubbles ...) and decorations for each theme are defined in `themes.js`. Copy a theme and change the colours to make your own.

## Files

| File | Contents |
|---|---|
| `index.html` | The page you open. Lists the topic files. |
| `app.js` | Game logic |
| `style.css` | Layout and styling |
| `themes.js` | Visual themes |
| `templates/*.js` | Topics with questions |
| `Start quiz.bat` | Opens the quiz in Edge |
