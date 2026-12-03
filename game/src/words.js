// words.js — the word bank for Vowel Thief.
// Every entry is an everyday English word with at least two vowels, grouped by
// category so the round can show a fair hint. All words here are original picks
// for this game: no word list was copied from anywhere.

export const VOWELS = ['a', 'e', 'i', 'o', 'u'];

/** { w: word, c: category } — length 4-5: rounds 1-3, 6-7: rounds 4-6, 8-10: rounds 7-10. */
export const WORDS = [
  // ---- short words (4-5 letters) ----
  { w: 'tiger', c: 'Animal' }, { w: 'eagle', c: 'Animal' }, { w: 'panda', c: 'Animal' },
  { w: 'rabbit', c: 'Animal' }, { w: 'turtle', c: 'Animal' }, { w: 'falcon', c: 'Animal' },
  { w: 'coyote', c: 'Animal' }, { w: 'badger', c: 'Animal' }, { w: 'jaguar', c: 'Animal' },
  { w: 'pizza', c: 'Food' }, { w: 'banana', c: 'Food' }, { w: 'tomato', c: 'Food' },
  { w: 'potato', c: 'Food' }, { w: 'cheese', c: 'Food' }, { w: 'cookie', c: 'Food' },
  { w: 'burger', c: 'Food' }, { w: 'pasta', c: 'Food' }, { w: 'orange', c: 'Food' },
  { w: 'lemon', c: 'Food' }, { w: 'carrot', c: 'Food' }, { w: 'bread', c: 'Food' },
  { w: 'butter', c: 'Food' }, { w: 'mango', c: 'Food' }, { w: 'garlic', c: 'Food' },
  { w: 'piano', c: 'Music' }, { w: 'guitar', c: 'Music' }, { w: 'violin', c: 'Music' },
  { w: 'trumpet', c: 'Music' }, { w: 'soccer', c: 'Sport' }, { w: 'tennis', c: 'Sport' },
  { w: 'hockey', c: 'Sport' }, { w: 'planet', c: 'Science' }, { w: 'rocket', c: 'Science' },
  { w: 'magnet', c: 'Science' }, { w: 'oxygen', c: 'Science' }, { w: 'comet', c: 'Science' },
  { w: 'plasma', c: 'Science' }, { w: 'orbit', c: 'Science' }, { w: 'laser', c: 'Science' },
  { w: 'fossil', c: 'Science' }, { w: 'ocean', c: 'Nature' }, { w: 'river', c: 'Nature' },
  { w: 'forest', c: 'Nature' }, { w: 'desert', c: 'Nature' }, { w: 'jungle', c: 'Nature' },
  { w: 'garden', c: 'Nature' }, { w: 'flower', c: 'Nature' }, { w: 'autumn', c: 'Nature' },
  { w: 'winter', c: 'Nature' }, { w: 'summer', c: 'Nature' }, { w: 'prairie', c: 'Nature' },
  { w: 'monsoon', c: 'Nature' }, { w: 'zebra', c: 'Animal' }, { w: 'koala', c: 'Animal' },
  { w: 'coral', c: 'Nature' }, { w: 'maple', c: 'Nature' },
  { w: 'season', c: 'Nature' }, { w: 'cloud', c: 'Nature' }, { w: 'breeze', c: 'Nature' }, { w: 'meadow', c: 'Nature' }, { w: 'valley', c: 'Nature' },
  { w: 'canyon', c: 'Nature' }, { w: 'island', c: 'Nature' }, { w: 'castle', c: 'Place' },
  { w: 'bridge', c: 'Place' }, { w: 'market', c: 'Place' }, { w: 'school', c: 'Place' },
  { w: 'museum', c: 'Place' }, { w: 'library', c: 'Place' }, { w: 'harbor', c: 'Place' },
  { w: 'village', c: 'Place' }, { w: 'airport', c: 'Place' }, { w: 'station', c: 'Place' },
  { w: 'camera', c: 'Everyday' }, { w: 'window', c: 'Everyday' }, { w: 'pillow', c: 'Everyday' },
  { w: 'blanket', c: 'Everyday' }, { w: 'mirror', c: 'Everyday' }, { w: 'candle', c: 'Everyday' },
  { w: 'bottle', c: 'Everyday' }, { w: 'pocket', c: 'Everyday' }, { w: 'jacket', c: 'Everyday' },
  { w: 'pencil', c: 'Everyday' }, { w: 'paper', c: 'Everyday' }, { w: 'ladder', c: 'Everyday' },
  { w: 'hammer', c: 'Everyday' }, { w: 'basket', c: 'Everyday' }, { w: 'table', c: 'Everyday' },
  { w: 'chair', c: 'Everyday' }, { w: 'bicycle', c: 'Everyday' }, { w: 'umbrella', c: 'Everyday' },
  { w: 'suitcase', c: 'Everyday' }, { w: 'backpack', c: 'Everyday' }, { w: 'telephone', c: 'Everyday' },
  { w: 'computer', c: 'Everyday' }, { w: 'keyboard', c: 'Everyday' }, { w: 'rainbow', c: 'Nature' },
  { w: 'sunset', c: 'Nature' }, { w: 'thunder', c: 'Nature' }, { w: 'blossom', c: 'Nature' },
  { w: 'dolphin', c: 'Animal' }, { w: 'penguin', c: 'Animal' }, { w: 'giraffe', c: 'Animal' },
  { w: 'elephant', c: 'Animal' }, { w: 'kangaroo', c: 'Animal' }, { w: 'butterfly', c: 'Animal' },
  { w: 'octopus', c: 'Animal' }, { w: 'hamster', c: 'Animal' }, { w: 'leopard', c: 'Animal' },
  { w: 'pelican', c: 'Animal' }, { w: 'sparrow', c: 'Animal' }, { w: 'buffalo', c: 'Animal' },
  { w: 'cheetah', c: 'Animal' }, { w: 'gorilla', c: 'Animal' }, { w: 'monkey', c: 'Animal' },
  { w: 'chocolate', c: 'Food' }, { w: 'sandwich', c: 'Food' }, { w: 'popcorn', c: 'Food' },
  { w: 'pancake', c: 'Food' }, { w: 'avocado', c: 'Food' }, { w: 'volcano', c: 'Science' },
  { w: 'glacier', c: 'Science' }, { w: 'tornado', c: 'Science' }, { w: 'neutron', c: 'Science' },
  { w: 'gravity', c: 'Science' }, { w: 'mountain', c: 'Nature' }, { w: 'lightning', c: 'Nature' },
  { w: 'theater', c: 'Place' }, { w: 'hospital', c: 'Place' }, { w: 'baseball', c: 'Sport' },
  { w: 'marathon', c: 'Sport' }, { w: 'stadium', c: 'Sport' }, { w: 'victory', c: 'Sport' },
  { w: 'scissors', c: 'Everyday' }, { w: 'weather', c: 'Nature' }, { w: 'lantern', c: 'Everyday' },
  { w: 'treasure', c: 'Everyday' }, { w: 'adventure', c: 'Everyday' }, { w: 'fireworks', c: 'Everyday' },
];

/** Words for a round tier: tier 0 = short (4-5), 1 = medium (6-7), 2 = long (8-10). */
export function wordsForTier(tier) {
  const [lo, hi] = [[4, 5], [6, 7], [8, 10]][tier] ?? [4, 10];
  return WORDS.filter(({ w }) => w.length >= lo && w.length <= hi);
}

/** Pick `count` distinct words for the given tier, shuffled with `rand` (0..1). */
export function pickWords(tier, count, rand = Math.random) {
  const pool = [...wordsForTier(tier)];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

/**
 * A full 10-round deck: 3 short + 3 medium + 4 long words, all distinct,
 * in round order. One shuffle per tier, so no word ever repeats in a game.
 */
export function pickDeck(rand = Math.random) {
  return [
    ...pickWords(0, 3, rand),
    ...pickWords(1, 3, rand),
    ...pickWords(2, 4, rand),
  ];
}

/** Positions of the vowels in a word: the blanks the player must fill. */
export function vowelSlots(word) {
  const slots = [];
  for (let i = 0; i < word.length; i++) {
    if (VOWELS.includes(word[i])) slots.push(i);
  }
  return slots;
}

/** The masked display of a word: vowels replaced by blanks, consonants shown. */
export function maskWord(word) {
  return [...word].map((ch) => (VOWELS.includes(ch) ? '_' : ch)).join('');
}
