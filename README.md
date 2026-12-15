<p align="center">
  <img src="public/icons/icon-192.png" width="96" alt="Logician app icon">
</p>

<h1 align="center">Logician</h1>

<p align="center">
  A calm, modern trainer for LSAT-style logic games.<br>
  A daily puzzle or endless play, with no timer. Installs full screen on iPhone.
</p>

<p align="center">
  <a href="https://orangesamuraig.github.io/LSAT-logic-game/"><b>Play it →</b></a>
</p>

<p align="center">
  <img src="screenshots/home.png" width="180" alt="Home screen with the daily goal, daily puzzle and endless mode">
  <img src="screenshots/question.png" width="180" alt="A question with the rules on screen">
  <img src="screenshots/feedback.png" width="180" alt="Feedback after a wrong answer, with explanations">
  <img src="screenshots/sketch.png" width="180" alt="The sketch board for a grouping game">
  <img src="screenshots/results.png" width="180" alt="Session results with XP, accuracy and new badges">
</p>

## What it is

Logician turns analytical-reasoning logic games, the "logic games" from the LSAT, into a short, low-stress daily habit. Every game is generated on the spot from tens of thousands of names and an open-ended mix of scenarios, so you won't see the same game twice. A built-in solver checks every game, so each one has a valid answer, every rule matters, and every question has exactly one correct choice.

## Modes

| Mode | What it is |
| --- | --- |
| **Daily puzzle** | One new game a day, the same all day, worth double XP. |
| **Endless** | Fresh ordering, grouping and assignment games back to back until you stop. Pick Easy, Medium or Hard. |
| **Review mistakes** | Replays questions you got wrong, each with its original game and rules. Get one right and it leaves your list. |

## Game types

| Type | What you do | Example rules |
| --- | --- | --- |
| **Ordering** | Put 5–7 items in sequence: by time, by day of the week, left to right, by floor, by finishing place or by rank. Some games add categories, like returning and new guests. | "Kwon is earlier than Lopez." "Exactly one lecture is between Farrow and Hale." "No two slow songs are consecutive." |
| **Grouping** | Choose exactly *k*, at least *k*, or between *j* and *k* of 5–8 items. | "If Fong is selected, then Hart is not selected." "Gill is appointed if, and only if, Moss is appointed." "At most one of Ada, Bea and Cleo is invited." |
| **Assignment** | Place 5–7 items into 2 or 3 groups. | "Cohen and Murphy are on the same team." "More students are on the blue team than on the green team." "Exactly two of Lynx, Urchin and Elk are in the same room." |

Easy, Medium and Hard differ in the number of items and rules and in how tightly the rules pin down the answer.

## Question types

- Acceptable arrangement, and partial lists such as "the first three, in order" or "everyone NOT selected"
- Must be true, could be true, cannot be true, must be false
- EXCEPT questions: "each could be true EXCEPT" and "each could be false EXCEPT"
- Conditional questions that add a new rule: "If Gupta is third, which must be true?"
- Complete-and-accurate-list, "how many could be…", earliest or latest position, minimum or maximum number selected
- "Which pair cannot both be selected?" and "Which one could (or CANNOT) be third?"

## Features

- **Rules always on screen.** The numbered rules sit above every question, with the full setup one tap away.
- **Sketch board.** Place letter tiles in slots, or sort them into columns for grouping and assignment games. "Check sketch" says whether your diagram still works or which rule it breaks.
- **Cross out choices.** Strike through answers you've eliminated, like on the digital LSAT.
- **Hints.** Up to two per question. Each removes a wrong answer and explains why it's wrong.
- **Explanations.** Every answer shows why it's right, which rules a wrong choice breaks, or a valid arrangement that proves it isn't forced.
- **Progress.** XP, levels and ranks (Rookie up to 180 Legend), a daily XP goal, day streaks, a weekly chart, accuracy by question type and 12 badges.
- **Strategy notes.** A new logic-games tip on the home screen each day.
- **Low stress.** No timer and no lives. Leave any session at any time.
- **Look and feel.** Designed like a law student's desk: warm paper surfaces, a graph-paper sketch board and letter tiles, one terracotta accent used sparingly, Apple's system font with a Newsreader serif for page titles, and Light, Dark or Auto themes. Frosted glass only on the floating bars, quiet motion, and one confetti moment when you finish a session. Redesigned with [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0).

## Put it on your iPhone (full screen)

1. Open **https://orangesamuraig.github.io/LSAT-logic-game/** in **Safari**.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open it from the new icon. It launches full screen, like a regular app.

Progress (XP, streaks, badges, stats and your mistake list) is saved on your device in the browser's local storage. Clearing Safari's website data resets it.

## Tech stack

- **React 18** for the interface
- **Tailwind CSS 3** for styling, with a warm paper palette from CSS variables and light and dark themes
- **Framer Motion** for sheets, **Lucide** for icons, **canvas-confetti** for the end-of-session moment
- **Vite** for development and builds

The puzzle engine is plain JavaScript with no dependencies.

## Project structure

```
index.html                       App shell, iPhone home-screen and PWA tags
src/main.jsx                     Entry point
src/App.jsx                      Tabs, routing and saved progress
src/components/Home.jsx          Home: daily goal, daily puzzle, endless, review, strategy note
src/components/Session.jsx       A play session: intro, questions, feedback, results
src/components/SketchBoard.jsx   Tap-to-place diagram board
src/components/Progress.jsx      Level, stats, weekly chart, badges, settings
src/components/ui.jsx            Shared pieces: logo, sheets, toggles, rings, bars
src/lib/engine.js                Name pools, scenarios, generator, solver, questions
src/lib/game.js                  Game loading and sketch checking
src/lib/store.js                 Progress storage, levels, badges, tips
src/lib/sound.js                 Synthesized sound effects
public/                          Icons and the web app manifest
```

## How it works

- **Names.** About 32,000 names: real surnames, first names, cities, foods, animals, music genres, flowers, gemstones and stars, plus generated titles, company names, boat names, robot codes and invented names. Each game draws a fresh set with distinct first letters, so sketch tiles never clash.
- **Scenarios.** About half of all games use one of 127 hand-written scenarios. The rest are assembled on the spot from parts: dozens of setups, ways of pacing an order, group types and group labels.
- **Generator.** Picks a scenario, items and a random set of rules, then enumerates every possible arrangement (up to 5,040 orderings, every subset for grouping, or every assignment) and keeps the rule set only if the number of valid solutions falls in a target range and every rule actually matters.
- **Questions.** Built from the solution set: statements true in every solution become "must be true" answers, statements true in none become "cannot be true" answers, and so on. Question types and their order are shuffled for each game.
- **Repeatable games.** Every game comes from a numeric seed. The daily puzzle is seeded from the date, and Review mistakes rebuilds a missed question's game exactly from its saved seed.

## Develop and deploy

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

The live site is served by GitHub Pages from the `gh-pages` branch, which holds the built contents of `dist/`. To publish a new version, build and push `dist/` to `gh-pages`.

## License

GPL-3.0. See [LICENSE](LICENSE).
