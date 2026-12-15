<p align="center">
  <img src="icons/icon-192.png" width="96" alt="Logic Arcade icon">
</p>

<h1 align="center">Logic Arcade</h1>

<p align="center">
  A calm, Duolingo-style trainer for LSAT-style logic games.<br>
  No timer, no lives, endless fresh games. Runs full screen on iPhone.
</p>

<p align="center">
  <a href="https://orangesamuraig.github.io/LSAT-logic-game/"><b>▶ Play it</b></a>
</p>

<p align="center">
  <img src="screenshots/path.png" width="200" alt="Lesson path">
  <img src="screenshots/question.png" width="200" alt="A question with the rules on screen">
  <img src="screenshots/feedback.png" width="200" alt="Answer feedback">
  <img src="screenshots/sketch.png" width="200" alt="Sketch board">
</p>

## What it is

Logic Arcade turns analytical-reasoning logic games (the "logic games" from the LSAT) into short, low-stress lessons. Every game is generated on the spot, so you never run out of new ones, and each game is checked by a built-in solver so it always has a valid answer and no pointless rules.

## Features

- **Lesson path.** Units move from easy ordering and grouping games up to hard mixed games. The path never ends.
- **Endless practice.** Play game after game without going back to the path. End the session whenever you want and keep your XP.
- **Daily puzzle.** One shared game per day, worth double XP.
- **Real LSAT question types.** Which order could work, must be true, could be true, cannot be true / EXCEPT, "if" questions and complete-and-accurate-list questions.
- **Rules always on screen.** The setup and numbered rules sit right above every question.
- **Sketch board.** Place letter tiles in order slots, or sort them into In and Out for grouping games. "Check sketch" tells you whether your diagram still works or which rule it breaks.
- **Explanations.** Wrong answers show which rule they break, or a valid arrangement that proves they aren't forced.
- **Low stress.** No timer and no lives. You move along the path however many you get right.
- **Gamified.** XP, levels and ranks (Rookie up to 180 Legend), answer streaks, a daily XP goal, day streaks, 11 badges, sound effects and a friendly tile mascot.
- **Stats.** Accuracy by question type, so you can see what to drill.

## Game types

| Type | What you do | Example rules |
| --- | --- | --- |
| Ordering | Put 5–7 items in a sequence | "Kwon is earlier than Lopez." "Exactly one lecture comes between Farrow and Hale." "If Gupta is first, then Hale is earlier than Jansen." |
| Grouping | Pick exactly *k* of 6–8 items | "If Fong is selected, then Hart is not selected." "Gill is appointed if, and only if, Moss is appointed." |

Easy, medium and hard games differ in the number of items and rules and in how tightly the rules pin down the answer.

## Put it on your iPhone (full screen)

1. Open **https://orangesamuraig.github.io/LSAT-logic-game/** in **Safari**.
2. Tap the **Share** button, then **Add to Home Screen**, then **Add**.
3. Open Logic Arcade from the new icon. It launches full screen, like a regular app.

Progress (XP, streaks, badges and path position) is saved on your device in the browser's local storage. Clearing Safari's website data resets it.

## How it works

Everything lives in a single `index.html` with no build step and no dependencies.

- **Generator.** Picks a theme, items and a random set of rules, then enumerates every possible arrangement (up to 5,040 orderings or every *k*-subset) and keeps the rule set only if the number of valid solutions falls in a target range and every rule actually matters.
- **Questions.** Built from the solution set: statements true in every solution become "must be true" answers, statements true in none become "cannot be true" answers, and so on. Explanations come from the solver too, either a counterexample arrangement or the rules a choice conflicts with.
- **Daily puzzle.** Seeded from the date, so it is the same game all day.

## Run it locally

Download the repo and open `index.html` in any modern browser. No server needed.

## License

GPL-3.0. See [LICENSE](LICENSE).
