export const GAME_SECONDS = 30;
export const ROUND_MS = 1800;
export const WORDS = Object.freeze([
  { word: 'Data', useful: true },
  { word: 'Insight', useful: true },
  { word: 'Signal', useful: true },
  { word: 'Noise', useful: false },
  { word: 'Bias', useful: false },
  { word: 'Error', useful: false },
]);

export function shuffledWords(random = Math.random) {
  const words = WORDS.map(item => ({ ...item }));
  for (let i = words.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }
  return words;
}

export function scorePick(score, useful) {
  return Math.max(0, score + (useful ? 1 : -1));
}

export function secondsRemaining(deadline, now) {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}
