// game.js — Vowel Thief: the state machine and the screen wiring.
// The twist: a thief stole every vowel. The consonants stay; you put the vowels back.
// One game is 10 rounds, 3 lives, rising difficulty. Keyboard and mouse both work.

import { VOWELS, pickWords, pickDeck, vowelSlots, maskWord } from './words.js';
import {
  ROUNDS_PER_GAME, LIVES_PER_GAME, HINTS_PER_GAME, HINT_COST,
  tierForRound, timeLimitForRound, roundScore, isCorrectGuess, correctSlotCount,
} from './scoring.js';

const $ = (id) => document.getElementById(id);

// Small deterministic random for screenshot mode (?shot=...&seed=N).
function seededRand(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const state = {
  screen: 'start', // start | play | end
  round: 0,
  deck: [],
  word: null,
  slots: [],
  filled: {}, // pos -> letter, plus locked:true for hinted slots
  locked: new Set(),
  selected: -1,
  score: 0,
  lives: LIVES_PER_GAME,
  streak: 0,
  bestStreak: 0,
  solved: 0,
  answered: 0,
  hintsLeft: HINTS_PER_GAME,
  secondsLeft: 0,
  timer: null,
  shotMode: false,
};

// ---------- screens ----------

function showScreen(name) {
  state.screen = name;
  for (const s of ['start', 'play', 'end']) {
    $(`screen-${s}`).classList.toggle('hidden', s !== name);
  }
}

function bestScore() {
  return Number(localStorage.getItem('vowel-thief-best') || 0);
}

// ---------- game flow ----------

function buildDeck(rand = Math.random) {
  return pickDeck(rand);
}

export function startGame() {
  state.deck = buildDeck();
  state.round = 0;
  state.score = 0;
  state.lives = LIVES_PER_GAME;
  state.streak = 0;
  state.bestStreak = 0;
  state.solved = 0;
  state.answered = 0;
  state.hintsLeft = HINTS_PER_GAME;
  $('best-line').textContent = bestScore() > 0
    ? `Best score so far: ${bestScore()}`
    : 'No best score yet — set one!';
  showScreen('play');
  nextRound();
}

function nextRound() {
  state.round++;
  if (state.round > ROUNDS_PER_GAME || state.lives <= 0) return endGame();
  const entry = state.deck[state.round - 1];
  state.word = entry.w;
  state.category = entry.c;
  state.slots = vowelSlots(state.word);
  state.filled = {};
  state.locked = new Set();
  state.selected = state.slots[0];
  state.secondsLeft = timeLimitForRound(state.round);
  $('round-label').textContent = `Round ${state.round} / ${ROUNDS_PER_GAME}`;
  $('category-chip').textContent = `Hint: ${state.category}`;
  $('feedback').textContent = '';
  $('feedback').className = 'feedback';
  $('message').textContent = 'Type the missing vowels — A E I O U';
  $('hint-btn').disabled = state.hintsLeft <= 0;
  $('hint-btn').textContent = `💡 Hint (${state.hintsLeft} left, −${HINT_COST} pts)`;
  renderHud();
  renderTiles();
  renderVowelButtons();
  startTimer();
}

function endGame() {
  stopTimer();
  const best = bestScore();
  if (state.score > best) localStorage.setItem('vowel-thief-best', String(state.score));
  $('final-score').textContent = state.score;
  $('final-solved').textContent = `${state.solved} / ${state.answered}`;
  $('final-streak').textContent = state.bestStreak;
  $('final-acc').textContent = state.answered === 0
    ? '—' : `${Math.round((100 * state.solved) / state.answered)}%`;
  $('final-best').textContent = Math.max(best, state.score);
  $('final-title').textContent = state.lives <= 0 && state.solved < ROUNDS_PER_GAME
    ? 'Out of lives!'
    : state.solved === ROUNDS_PER_GAME ? 'Perfect heist!' : 'Case closed!';
  $('final-sub').textContent = state.solved === ROUNDS_PER_GAME
    ? 'Every vowel recovered. The thief has nothing left to steal.'
    : state.lives <= 0
      ? 'The thief got away this time — but the vowels are still out there.'
      : 'Not every vowel came home. Run it back?';
  showScreen('end');
}

// ---------- timer ----------

function startTimer() {
  stopTimer();
  if (state.shotMode) return; // frozen frame for screenshots
  renderTimer();
  state.timer = setInterval(() => {
    state.secondsLeft = Math.max(0, state.secondsLeft - 0.1);
    renderTimer();
    if (state.secondsLeft <= 0) {
      stopTimer();
      missRound("Time's up!");
    }
  }, 100);
}

function stopTimer() {
  if (state.timer) { clearInterval(state.timer); state.timer = null; }
}

function renderTimer() {
  const limit = timeLimitForRound(state.round);
  const pct = Math.max(0, (state.secondsLeft / limit) * 100);
  $('timer-fill').style.width = `${pct}%`;
  $('timer-fill').classList.toggle('low', state.secondsLeft <= 5);
  $('timer-num').textContent = `${Math.ceil(state.secondsLeft)}s`;
}

// ---------- rendering ----------

function renderHud() {
  $('hud-score').textContent = state.score;
  $('hud-lives').textContent = '❤'.repeat(state.lives) + '🤍'.repeat(LIVES_PER_GAME - state.lives);
  $('hud-streak').textContent = state.streak > 1 ? `🔥 x${state.streak}` : '—';
}

function renderTiles() {
  const box = $('tiles');
  box.innerHTML = '';
  [...state.word].forEach((ch, i) => {
    const tile = document.createElement('div');
    const isSlot = state.slots.includes(i);
    tile.className = 'tile' + (isSlot ? ' blank' : ' fixed')
      + (isSlot && state.selected === i ? ' selected' : '')
      + (isSlot && state.locked.has(i) ? ' hinted' : '');
    tile.textContent = isSlot ? (state.filled[i] || '') : ch.toUpperCase();
    if (isSlot) tile.addEventListener('click', () => { state.selected = i; renderTiles(); });
    box.appendChild(tile);
  });
  $('masked-word').textContent = maskWord(state.word);
}

function renderVowelButtons() {
  const row = $('vowel-buttons');
  row.innerHTML = '';
  for (const v of VOWELS) {
    const b = document.createElement('button');
    b.className = 'vowel-btn';
    b.textContent = v.toUpperCase();
    b.addEventListener('click', () => typeVowel(v));
    row.appendChild(b);
  }
}

// ---------- input ----------

function typeVowel(v) {
  if (state.screen !== 'play' || state.selected < 0) return;
  if (state.locked.has(state.selected)) return;
  state.filled[state.selected] = v;
  // advance to the next unfilled, unlocked slot
  const next = state.slots.find((p) => p > state.selected && !state.filled[p] && !state.locked.has(p))
    ?? state.slots.find((p) => !state.filled[p] && !state.locked.has(p));
  state.selected = next ?? -1;
  renderTiles();
}

function eraseVowel() {
  if (state.screen !== 'play') return;
  let target = state.selected;
  if (target < 0 || state.filled[target] === undefined || state.locked.has(target)) {
    const filledSlots = state.slots.filter((p) => state.filled[p] && !state.locked.has(p));
    target = filledSlots[filledSlots.length - 1];
  }
  if (target === undefined) return;
  delete state.filled[target];
  state.selected = target;
  renderTiles();
}

function currentGuess() {
  return [...state.word].map((ch, i) => (state.slots.includes(i) ? (state.filled[i] || '_') : ch)).join('');
}

function submitGuess() {
  if (state.screen !== 'play') return;
  if (state.slots.some((p) => !state.filled[p])) {
    $('message').textContent = 'Fill every blank first — the thief left no vowel behind.';
    return;
  }
  stopTimer();
  const guess = currentGuess();
  state.answered++;
  if (isCorrectGuess(guess, state.word)) {
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.solved++;
    const pts = roundScore(state.word.length, state.secondsLeft, state.streak);
    state.score += pts;
    $('tiles').classList.add('correct');
    $('feedback').textContent = `✓ ${state.word.toUpperCase()} — +${pts} pts${state.streak > 1 ? ` (streak x${state.streak})` : ''}`;
    $('feedback').className = 'feedback good';
    $('message').textContent = 'Vowels recovered. On to the next word!';
    renderHud();
    setTimeout(() => { $('tiles').classList.remove('correct'); nextRound(); }, 1100);
  } else {
    const got = correctSlotCount(state.filled, state.word);
    missRound(`✗ ${guess.toUpperCase()} — only ${got}/${state.slots.length} vowels right. It was ${state.word.toUpperCase()}.`);
  }
}

function missRound(text) {
  state.lives--;
  state.streak = 0;
  state.answered++;
  $('tiles').classList.add('wrong');
  $('feedback').textContent = text;
  $('feedback').className = 'feedback bad';
  $('message').textContent = state.lives > 0 ? 'Shake it off — next word!' : '';
  // reveal the answer on the tiles
  [...$('tiles').children].forEach((tile, i) => {
    if (state.slots.includes(i)) tile.textContent = state.word[i].toUpperCase();
  });
  renderHud();
  setTimeout(() => { $('tiles').classList.remove('wrong'); nextRound(); }, 1800);
}

function useHint() {
  if (state.screen !== 'play' || state.hintsLeft <= 0) return;
  const open = state.slots.find((p) => !state.filled[p] && !state.locked.has(p));
  if (open === undefined) return;
  state.hintsLeft--;
  state.score = Math.max(0, state.score - HINT_COST);
  state.filled[open] = state.word[open];
  state.locked.add(open);
  if (state.selected === open) {
    state.selected = state.slots.find((p) => !state.filled[p]) ?? -1;
  }
  $('hint-btn').disabled = state.hintsLeft <= 0;
  $('hint-btn').textContent = `💡 Hint (${state.hintsLeft} left, −${HINT_COST} pts)`;
  $('message').textContent = `Hint: position ${open + 1} is “${state.word[open].toUpperCase()}”. −${HINT_COST} pts.`;
  renderHud();
  renderTiles();
}

// ---------- screenshot staging (?shot=start|play|end&seed=N) ----------

function stageShot(shot, seed) {
  state.shotMode = true;
  const rand = seededRand(seed || 1);
  if (shot === 'play') {
    state.deck = buildDeck(rand);
    state.round = 4;
    state.score = 340;
    state.lives = 3;
    state.streak = 3;
    state.bestStreak = 3;
    state.solved = 3;
    state.answered = 3;
    state.hintsLeft = 1;
    const entry = { w: 'dolphin', c: 'Animal' };
    state.word = entry.w;
    state.category = entry.c;
    state.slots = vowelSlots(entry.w);
    state.filled = { 1: 'o' };
    state.locked = new Set();
    state.selected = 4;
    state.secondsLeft = 14;
    showScreen('play');
    $('round-label').textContent = 'Round 4 / 10';
    $('category-chip').textContent = 'Hint: Animal';
    $('feedback').textContent = '';
    $('message').textContent = 'Type the missing vowels — A E I O U';
    $('hint-btn').textContent = '💡 Hint (1 left, −40 pts)';
    renderHud();
    renderTiles();
    renderVowelButtons();
    renderTimer();
  } else if (shot === 'end') {
    state.score = 1240;
    state.solved = 8;
    state.answered = 10;
    state.bestStreak = 5;
    state.lives = 1;
    $('final-score').textContent = '1240';
    $('final-solved').textContent = '8 / 10';
    $('final-streak').textContent = '5';
    $('final-acc').textContent = '80%';
    $('final-best').textContent = '1240';
    $('final-title').textContent = 'Case closed!';
    $('final-sub').textContent = 'Not every vowel came home. Run it back?';
    showScreen('end');
  } else {
    $('best-line').textContent = 'Best score so far: 1240';
    showScreen('start');
  }
}

// ---------- boot ----------

function boot() {
  $('start-btn').addEventListener('click', startGame);
  $('again-btn').addEventListener('click', startGame);
  $('hint-btn').addEventListener('click', useHint);
  $('submit-btn').addEventListener('click', submitGuess);
  $('clear-btn').addEventListener('click', () => {
    if (state.screen !== 'play') return;
    state.filled = {};
    state.locked.forEach((p) => { state.filled[p] = state.word[p]; });
    state.selected = state.slots.find((p) => !state.locked.has(p)) ?? -1;
    renderTiles();
  });
  document.addEventListener('keydown', (e) => {
    if (state.screen !== 'play') {
      if ((e.key === 'Enter' || e.key === ' ') && state.screen !== 'play') startGame();
      return;
    }
    const k = e.key.toLowerCase();
    if (VOWELS.includes(k)) typeVowel(k);
    else if (e.key === 'Backspace') { e.preventDefault(); eraseVowel(); }
    else if (e.key === 'Enter') submitGuess();
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const idx = state.slots.indexOf(state.selected);
      const next = state.slots[idx + (e.key === 'ArrowRight' ? 1 : -1)];
      if (next !== undefined) { state.selected = next; renderTiles(); }
    }
  });
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (shot) stageShot(shot, Number(params.get('seed') || 1));
  else showScreen('start');
  // Readiness flag for the screenshot driver: the staged scene is fully rendered.
  window.__shotReady = true;
}

boot();
