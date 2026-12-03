// scoring.js — the pure rules of Vowel Thief: timing, points and difficulty.
// No DOM here, so the rules can be tested on their own (see test/verify.mjs).

export const ROUNDS_PER_GAME = 10;
export const LIVES_PER_GAME = 3;
export const HINTS_PER_GAME = 2;
export const HINT_COST = 40;

/** Round tier from the round number (1-based): 1-3 short, 4-6 medium, 7-10 long. */
export function tierForRound(round) {
  if (round <= 3) return 0;
  if (round <= 6) return 1;
  return 2;
}

/** Seconds on the clock for a round: 25s early, shrinking to 12s late. */
export function timeLimitForRound(round) {
  return Math.max(12, 27 - 2 * round);
}

/** Streak multiplier: +10% per correct answer in a row, capped at x2. */
export function streakMultiplier(streak) {
  return Math.min(2, 1 + 0.1 * streak);
}

/**
 * Points for solving a word.
 *   base 100 + 10 per letter + 5 per second left, times the streak multiplier.
 * Returns an integer.
 */
export function roundScore(wordLength, secondsLeft, streak) {
  const raw = (100 + 10 * wordLength + 5 * Math.max(0, secondsLeft)) * streakMultiplier(streak);
  return Math.round(raw);
}

/** Is a typed guess right? Case-insensitive, ignores surrounding spaces. */
export function isCorrectGuess(guess, word) {
  return guess.trim().toLowerCase() === word.toLowerCase();
}

/** How many of the filled vowel slots match the word, for partial feedback. */
export function correctSlotCount(filled, word) {
  let n = 0;
  for (const [pos, letter] of Object.entries(filled)) {
    if (word[Number(pos)] === letter) n++;
  }
  return n;
}
