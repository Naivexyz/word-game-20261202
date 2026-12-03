# Vowel Thief — steal back the vowels

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Naivexyz/word-game-20261202/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Naivexyz/word-game-20261202/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small, complete word game for make.fun's **"Build a Word Game People Want to Play"** bounty ($100 pool). Open `game/index.html` — no install, no network, no account.

## The twist

A thief stole every vowel. The consonants stayed behind. Each round shows a word with its vowels blanked — `C_MPUT_R` — and you put the vowels back before the clock runs out. Only vowels can fill the blanks, so every guess is a small act of reconstruction, not a spelling test: you know the shape of the word, you just have to hear it again in your head.

## How to play

- **10 rounds, 3 lives.** Words get longer as you go: rounds 1–3 are 4–5 letters, 4–6 are 6–7, 7–10 are 8–10. The clock shrinks from 25s to 12s.
- **Guess:** type the missing vowels with the keyboard (`A E I O U`) or click the vowel buttons, then `Enter` or **Check**. `Backspace` erases, `←` `→` move between blanks.
- **Score:** 100 + 10 per letter + 5 per second left, times your streak multiplier (up to ×2). A wrong guess or a timeout costs a life and shows the answer.
- **Hint:** reveals one vowel for −40 pts, 2 per game.
- Best score is kept on your machine (localStorage).

## Why it is fun

- **One idea, fully played out.** Every round is the same satisfying snap — a blanked word clicking back into a real word — with rising length and falling time keeping it tense.
- **Readable feedback.** Correct tiles turn green with the points earned; a wrong guess shakes, shows how many vowels you got right, and reveals the answer so you learn it.
- **A fair hint.** The category (`Hint: Animal`) is always visible, so you are never guessing blind.

## Run it

Serve `game/` with any static server and open `index.html`, or just open the file directly:

```sh
node serve.ts        # serves game/ on http://localhost:8080
```

## Files

| File | Job |
|---|---|
| `game/index.html` | Screens: start / how-to-play, play, end |
| `game/style.css` | The whole look: dark board, gold tiles |
| `game/src/words.js` | The 120+ word bank, categories, masking |
| `game/src/scoring.js` | Pure rules: timer, points, streak, tiers |
| `game/src/game.js` | State machine, input, timer, screenshots |
| `main.ts` | Hands the entry in (copies `game/` + `screenshots/`, writes `dossier.json`) |
| `vendor/makefun-game.ts` | make.fun's dossier library, copied unchanged from the kit |
| `test/verify.mjs` | Node checks: word bank, scoring, a scripted full game |

## Verification (run 2026-12-02, all passing)

`node test/verify.mjs` — **16/16 checks pass**: 139-word bank (every word 4–10 letters, ≥2 vowels, unique; tier pools 22/97/20), masking blanks exactly the vowels, scoring math, a scripted perfect 10-round game (score 3502, streak 10), and a scripted 3-miss game over at round 3.

Real browser playthrough (`node play-probe.mjs`, headless Chrome over CDP) — **passed**: round 1 `Z_BR_` solved as ZEBRA for +298 pts; round 2 wrong guess `AAGLA` vs EAGLE scored 1/3 vowels right, cost one life (❤❤🤍) and revealed the answer. Zero console errors.

Screenshots (`node shoot.mjs`, 1280×800 JPEG, each under 256 KiB): `1-start.jpg` (how-to-play), `2-play.jpg` (round 4 in progress, DOLPHIN, 14s left), `3-end.jpg` (final score 1240, 8/10 solved).
