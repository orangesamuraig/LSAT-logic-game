<p align="center">
  <img src="icons/icon-192.png" width="110" alt="Barry the bear, the Logic Arcade mascot">
</p>

<h1 align="center">Logician</h1>

<p align="center">
  A calm, good-looking trainer for LSAT-style logic games.<br>
  Daily puzzle or endless play. No timer. Installs full screen on iPhone.
</p>

<p align="center">
  <a href="https://orangesamuraig.github.io/LSAT-logic-game/"><b>▶ Play it</b></a>
</p>

<p align="center">
  <img src="screenshots/home.png" width="180" alt="Home screen">
  <img src="screenshots/question.png" width="180" alt="A question with the rules on screen, a crossed-out choice and a hint">
  <img src="screenshots/feedback.png" width="180" alt="Answer feedback">
  <img src="screenshots/sketch.png" width="180" alt="Sketch board">
  <img src="screenshots/results.png" width="180" alt="Session results">
</p>

## What it is

Logic Arcade turns analytical-reasoning logic games (the "logic games" from the LSAT) into a short, low-stress daily habit. Every game is generated on the spot, so you never run out of new ones, and a built-in solver checks each game so it always has a valid answer and no pointless rules. 

## Modes

| Mode | What it is |
| --- | --- |
| **Daily puzzle** | One new game each day, the same for the whole day, worth double XP. |
| **Endless** | Fresh ordering and grouping games back to back until you stop. Choose Easy, Medium or Hard. |
| **Review mistakes** | Replays questions you got wrong, each with its own game and rules. Get one right and it leaves your list. |

## Features

- **Real LSAT question types.** Which order could work, must be true, could be true, cannot be true / EXCEPT, "if" questions and complete-and-accurate-list questions.
- **Rules always on screen.** The numbered rules sit above every question, with the full setup one tap away.
- **Cross out choices.** Tap ⊘ beside an answer to strike it through, like the digital LSAT.
- **Hints.** Up to two per question. Each one removes a wrong answer and tells you why it's wrong.
- **Sketch board.** Place letter tiles in order slots, or sort them into In and Out for grouping games. "Check sketch" tells you whether your diagram still works or which rule it breaks.
- **Explanations.** Every answer shows why it's right, or which rule it breaks, or a valid arrangement that proves it isn't forced.
- **Gamified.** XP, levels and ranks (Rookie up to 180 Legend), answer streaks, a daily XP goal ring, a 7-day streak strip, 12 badges, confetti and sound effects.
- **Profile.** Weekly XP chart, accuracy by question type, badges and settings.
- **Barry's tips.** A new logic-games tip every day.
- **Low stress.** No timer and no lives. Leave any time.
- **Light and dark mode.** Follows your phone's setting.

## Game types

| Type | What you do | Example rules |
| --- | --- | --- |
| Ordering | Put 5–7 items in a sequence: by time, day of the week, left to right, floor, finishing place or rank. Some games add categories (like fast and slow songs). | "Kwon is earlier than Lopez." "Exactly one lecture comes between Farrow and Hale." "If Gupta is first, then Hale is earlier than Jansen." |
| Grouping | Pick exactly *k*, at least *k*, or between *j* and *k* of 5–8 items | "If Fong is selected, then Hart is not selected." "Gill is appointed if, and only if, Moss is appointed." |

| Assignment | Place 5–7 items into 2 or 3 groups | "Cohen and Murphy are on the same team." "More students are on the blue team than on the green team." "If Fong is on the morning shift, then Hart is on the evening shift." |

Easy, Medium and Hard games differ in the number of items and rules and in how tightly the rules pin down the answer.

## Put it on your iPhone (full screen)

1. Open **https://orangesamuraig.github.io/LSAT-logic-game/** in **Safari**.
2. Tap the **Share** button, then **Add to Home Screen**, then **Add**.
3. Open Logic Arcade from the new Barry icon. It launches full screen, like a regular app.

Progress (XP, streaks, badges, stats and your mistake list) is saved on your device in the browser's local storage. Clearing Safari's website data resets it.

## Tech stack

- **React 18** for the interface
- **Tailwind CSS 3** for styling, with light and dark themes
- **Framer Motion** for animation, **Lucide** for icons, **canvas-confetti** for celebrations
- **Vite** for development and builds

The puzzle engine is plain JavaScript with no dependencies.

## Project structure

```
index.html                  App shell, iPhone home-screen and PWA tags
src/main.jsx                Entry point
src/App.jsx                 Tabs, routing and saved progress
src/components/Home.jsx     Home screen: daily goal, modes, strategy note
src/components/Session.jsx  A play session: intro, questions, feedback, results
src/components/SketchBoard.jsx  Tap-to-place diagram board
src/components/Progress.jsx Level, stats, weekly chart, badges, settings
src/components/ui.jsx       Shared pieces: logo, sheets, toggles, rings, bars
src/lib/engine.js           Name pools, scenarios, generator, solver, questions
src/lib/game.js             Game loading and sketch checking
src/lib/store.js            Progress storage, levels, badges, tips
src/lib/sound.js            Synthesized sound effects
public/                     Icons and the web app manifest
```

## Develop and deploy

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

The live site is served by GitHub Pages from the `gh-pages` branch, which holds the contents of `dist/`.

## How it works

- **Generator.** Picks a theme, items and a random set of rules, then enumerates every possible arrangement (up to 5,040 orderings, or every *k*-subset for grouping) and keeps the rule set only if the number of valid solutions falls in a target range and every rule actually matters.
- **Questions.** Built from the solution set: statements true in every solution become "must be true" answers, statements true in none become "cannot be true" answers, and so on. Explanations come from the solver too: either a counterexample arrangement, or the rules a choice conflicts with.
- **Repeatable games.** Every game comes from a numeric seed. The daily puzzle is seeded from the date, and Review mistakes rebuilds a missed question's game exactly from its saved seed.

## Run it locally

Run `npm install` and `npm run dev`, or build with `npm run build` and serve `dist/` with any static server.

## License

GPL-3.0. See [LICENSE](LICENSE).
