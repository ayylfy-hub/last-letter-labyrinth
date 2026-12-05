# last-letter-labyrinth

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/ayylfy-hub/last-letter-labyrinth/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/ayylfy-hub/last-letter-labyrinth/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A fast, juicy word-chain maze game built for the make.fun bounty
**"Build a Word Game People Want to Play"**.

## The hook (first 10 seconds)

The maze deals you a word — say **DRAGON**. Your word must start with its
last letter: **N**. Play **NEBULA**, and the next word must start with **A**.
One chain, 90 seconds, three hearts. Every decision is instant and readable:
follow the glowing letter, or lose a heart.

## How to play

- **Chain rule** — each word (3+ letters) must start with the last letter of
  the previous word. A built-in dictionary of 1,000+ common English words
  judges every play. No repeats in a run.
- **Clock** — 90 seconds. Correct words add +2s; levelling up (every 8 words)
  adds +8s.
- **Scoring** — 10 points per letter, +25 per rare letter (J/Q/X/Z), +50 for
  words of 7+ letters, +100 more at 9+. Clean streaks build a multiplier up
  to ×5.
- **Trap rounds** — from level 2, some rounds ban one letter. Use it and you
  lose a heart.
- **Hearts** — wrong starting letter, banned letter, repeat word, or a word
  outside the dictionary each cost one of three hearts.
- **Hints** — 3 per run; a hint reveals a fitting word but resets the streak.
- Pause, sound toggle, best score saved on-device, full game-over summary
  (words chained, best streak, longest word, level, full chain) and restart.

Keyboard (type + Enter) and touch friendly, responsive from phone to desktop.

## Run it

Open `game/index.html` in any browser. It is a single self-contained file —
no external assets, fonts, CDNs or network requests; it works fully offline.

## Validate

```sh
node main.ts
```

Checks that `game/index.html` exists, contains no external URLs/assets, ships
a 1,000+ word dictionary and all screens, and that at least three screenshots
(including a phone-size render) exist. Writes `out/report.json`.

## Layout

- `game/index.html` — the whole game (HTML/CSS/JS, dictionary embedded)
- `main.ts` — Node validator / report writer
- `screenshots/` — real Chromium renders (desktop title, desktop gameplay, phone)
- `dossier.json` — entry metadata
- `vendor/` — reserved for the make.fun kit file (`makefun-frontend.ts`),
  to be copied unchanged from the official kit before submission

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
