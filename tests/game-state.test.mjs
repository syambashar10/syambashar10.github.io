import test from 'node:test';
import assert from 'node:assert/strict';
import { GAME_SECONDS, WORDS, scorePick, secondsRemaining, shuffledWords } from '../src/scripts/game-state.js';

test('three useful words and three distractors', () => {
  assert.equal(GAME_SECONDS, 30);
  assert.equal(WORDS.length, 6);
  assert.deepEqual(WORDS.filter(item => item.useful).map(item => item.word), ['Data', 'Insight', 'Signal']);
});
test('useful picks score, mistakes subtract, and the floor is zero', () => {
  assert.equal(scorePick(2, true), 3);
  assert.equal(scorePick(2, false), 1);
  assert.equal(scorePick(0, false), 0);
});
test('remaining seconds round up and cannot become negative', () => {
  assert.equal(secondsRemaining(30000, 0), 30);
  assert.equal(secondsRemaining(30000, 29999), 1);
  assert.equal(secondsRemaining(30000, 30000), 0);
  assert.equal(secondsRemaining(30000, 31000), 0);
});
test('shuffle preserves each word and does not mutate the source', () => {
  const original = JSON.stringify(WORDS);
  for (const random of [() => 0, () => 0.5, () => 0.999]) {
    const round = shuffledWords(random);
    assert.equal(new Set(round.map(item => item.word)).size, 6);
    assert.deepEqual(round.map(item => item.word).sort(), WORDS.map(item => item.word).sort());
    round[0].word = 'changed';
  }
  assert.equal(JSON.stringify(WORDS), original);
});
