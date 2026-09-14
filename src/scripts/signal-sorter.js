import { GAME_SECONDS, ROUND_MS, shuffledWords, scorePick, secondsRemaining } from './game-state.js';

export function initSignalSorter() {
  const board = document.querySelector('#signal-board');
  if (!board) return;
  const start = document.querySelector('#game-start');
  const reset = document.querySelector('#game-reset');
  const scoreLabel = document.querySelector('#signal-score');
  const timeLabel = document.querySelector('#signal-time');
  const status = document.querySelector('#signal-status');
  const announcement = document.querySelector('#game-announcement');
  let score = 0;
  let running = false;
  let deadline = 0;
  let nextRound = 0;
  let pausedAt = null;
  let timer = null;
  let words = [];

  // Reuse the six buttons: focus doesn't disappear when the words shuffle.
  const buttons = Array.from({ length: 6 }, (_, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'signal-token';
    button.addEventListener('click', () => pick(index));
    return button;
  });

  function newRound() {
    words = shuffledWords();
    buttons.forEach((button, index) => {
      button.textContent = '';
      const shortcut = document.createElement('small');
      shortcut.textContent = String(index + 1);
      shortcut.setAttribute('aria-hidden', 'true');
      button.append(shortcut, document.createTextNode(words[index].word));
      button.setAttribute('aria-label', `${index + 1}: ${words[index].word}`);
      button.setAttribute('aria-disabled', 'false');
      delete button.dataset.result;
    });
  }

  function pick(index) {
    if (!running || pausedAt !== null) return;
    if (performance.now() >= deadline) { finish(); return; }
    const button = buttons[index];
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    const { useful, word } = words[index];
    score = scorePick(score, useful);
    scoreLabel.textContent = String(score);
    button.dataset.result = useful ? 'correct' : 'incorrect';
    // aria-disabled preserves keyboard focus; the guard above prevents double scoring.
    button.setAttribute('aria-disabled', 'true');
    announcement.textContent = `${word}: ${useful ? 'plus one' : 'minus one, with a minimum of zero'}. Score ${score}.`;
  }

  function finish() {
    running = false;
    clearInterval(timer);
    timeLabel.textContent = '0';
    status.textContent = 'Finished';
    buttons.forEach(button => button.setAttribute('aria-disabled', 'true'));
    start.disabled = false;
    start.textContent = 'Play again';
    announcement.textContent = `Time's up! Your final score is ${score}. Select Play again for another round.`;
  }

  function tick() {
    if (!running || pausedAt !== null) return;
    const now = performance.now();
    timeLabel.textContent = String(secondsRemaining(deadline, now));
    if (now >= deadline) { finish(); return; }
    if (now >= nextRound) {
      newRound();
      nextRound = now + ROUND_MS;
    }
  }

  start.addEventListener('click', () => {
    clearInterval(timer);
    score = 0;
    scoreLabel.textContent = '0';
    timeLabel.textContent = String(GAME_SECONDS);
    running = true;
    pausedAt = null;
    deadline = performance.now() + GAME_SECONDS * 1000;
    nextRound = performance.now() + ROUND_MS;
    newRound();
    board.replaceChildren(...buttons);
    status.textContent = 'Playing';
    start.disabled = true;
    start.textContent = 'Playing';
    announcement.textContent = 'Game started. Pick Data, Insight, or Signal. Words shuffle every 1.8 seconds.';
    timer = setInterval(tick, 100);
    board.focus({ preventScroll: true });
  });

  reset.addEventListener('click', () => {
    clearInterval(timer);
    running = false;
    pausedAt = null;
    score = 0;
    scoreLabel.textContent = '0';
    timeLabel.textContent = String(GAME_SECONDS);
    status.textContent = 'Ready';
    start.textContent = 'Start';
    start.disabled = false;
    const placeholder = document.createElement('p');
    placeholder.className = 'game-placeholder';
    placeholder.textContent = 'Ready when you are.';
    board.replaceChildren(placeholder);
    announcement.textContent = 'Game reset.';
  });

  board.addEventListener('keydown', event => {
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey || !/^[1-6]$/.test(event.key)) return;
    event.preventDefault();
    pick(Number(event.key) - 1);
  });

  // Reading a CV or switching tabs must not silently consume playing time.
  document.addEventListener('visibilitychange', () => {
    if (!running) return;
    if (document.hidden && pausedAt === null) {
      pausedAt = performance.now();
      status.textContent = 'Paused';
    } else if (!document.hidden && pausedAt !== null) {
      const pauseLength = performance.now() - pausedAt;
      deadline += pauseLength;
      nextRound += pauseLength;
      pausedAt = null;
      status.textContent = 'Playing';
      tick();
    }
  });

  start.disabled = false;
  reset.disabled = false;
}
