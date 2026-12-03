// test/verify.mjs — node checks for Vowel Thief. Run: node test/verify.mjs
// Checks the word bank, the scoring math, and plays a scripted 10-round game
// through the real rules (deck -> guess -> score -> lives -> end).
import { WORDS, VOWELS, pickWords, pickDeck, vowelSlots, maskWord, wordsForTier } from '../game/src/words.js';
import {
  ROUNDS_PER_GAME, LIVES_PER_GAME, tierForRound, timeLimitForRound,
  roundScore, isCorrectGuess, correctSlotCount, streakMultiplier,
} from '../game/src/scoring.js';

let failures = 0;
function check(name, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures++;
}

// Deterministic rand for the scripted game.
function seededRand(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- 1. word bank ----
check('word bank has 120+ words', WORDS.length >= 120, `${WORDS.length} words`);
const seen = new Set();
let bankOk = true;
for (const { w } of WORDS) {
  if (!/^[a-z]{4,10}$/.test(w)) { bankOk = false; console.log(`  bad word: ${w}`); }
  if (vowelSlots(w).length < 2) { bankOk = false; console.log(`  <2 vowels: ${w}`); }
  if (seen.has(w)) { bankOk = false; console.log(`  duplicate: ${w}`); }
  seen.add(w);
}
check('every word is 4-10 lowercase letters, >=2 vowels, unique', bankOk);
for (const tier of [0, 1, 2]) {
  check(`tier ${tier} pool covers its rounds`, wordsForTier(tier).length >= 10,
    `${wordsForTier(tier).length} words`);
}

// ---- 2. masking ----
let maskOk = true;
for (const { w } of WORDS) {
  const m = maskWord(w);
  if (m.length !== w.length) maskOk = false;
  for (let i = 0; i < w.length; i++) {
    const isVowel = VOWELS.includes(w[i]);
    if (isVowel && m[i] !== '_') maskOk = false;
    if (!isVowel && m[i] !== w[i]) maskOk = false;
  }
}
check('maskWord blanks exactly the vowels', maskOk);
check('maskWord example', maskWord('computer') === 'c_mp_t_r', maskWord('computer'));

// ---- 3. scoring math ----
check('tierForRound boundaries',
  tierForRound(1) === 0 && tierForRound(3) === 0 && tierForRound(4) === 1
  && tierForRound(6) === 1 && tierForRound(7) === 2 && tierForRound(10) === 2);
check('timeLimitForRound shrinks 25s -> 12s',
  timeLimitForRound(1) === 25 && timeLimitForRound(10) === 12,
  `r1=${timeLimitForRound(1)}s r10=${timeLimitForRound(10)}s`);
check('streakMultiplier caps at x2',
  streakMultiplier(0) === 1 && streakMultiplier(5) === 1.5 && streakMultiplier(30) === 2);
check('roundScore: 8 letters, 10s left, streak 3',
  roundScore(8, 10, 3) === Math.round((100 + 80 + 50) * 1.3),
  `got ${roundScore(8, 10, 3)}`);
check('isCorrectGuess is case/space tolerant',
  isCorrectGuess(' Computer ', 'computer') && !isCorrectGuess('computor', 'computer'));
check('correctSlotCount counts matching vowels',
  correctSlotCount({ 1: 'o', 4: 'u', 6: 'x' }, 'computer') === 2);

// ---- 4. scripted full game (all correct, seed 7) ----
{
  const rand = seededRand(7);
  const deck = pickDeck(rand);
  check('scripted deck: 10 distinct words, tiers in order', new Set(deck.map((d) => d.w)).size === 10
    && deck.slice(0, 3).every((d) => d.w.length <= 5)
    && deck.slice(3, 6).every((d) => d.w.length >= 6 && d.w.length <= 7)
    && deck.slice(6).every((d) => d.w.length >= 8),
    deck.map((d) => d.w).join(', '));
  let score = 0, streak = 0, solved = 0;
  deck.forEach((entry, i) => {
    const round = i + 1;
    const guess = entry.w; // the player types the full word back
    if (isCorrectGuess(guess, entry.w)) {
      streak++;
      solved++;
      score += roundScore(entry.w.length, timeLimitForRound(round) - 5, streak);
    }
  });
  check('scripted perfect game: 10/10 solved, score > 0', solved === 10 && score > 0,
    `score=${score} streak=${streak}`);
}

// ---- 5. scripted game over (3 misses in a row) ----
{
  const rand = seededRand(11);
  let lives = LIVES_PER_GAME, round = 0, streak = 0;
  while (lives > 0 && round < ROUNDS_PER_GAME) {
    round++;
    const entry = pickWords(tierForRound(round), 1, rand)[0];
    const wrong = entry.w.slice(0, -1) + 'z'; // a wrong last letter
    if (!isCorrectGuess(wrong, entry.w)) { lives--; streak = 0; }
  }
  check('scripted 3 misses: game over at round 3, 0 lives',
    lives === 0 && round === 3, `lives=${lives} round=${round}`);
}

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
