import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { projects } from '../src/data/projects.js';
import { projectCard } from '../src/templates/cards.js';

test('background drawings stay local, static, and under an 8 KB total budget', async () => {
  const directory = new URL('../assets/backgrounds/', import.meta.url);
  const files = await readdir(directory);
  assert.equal(files.length, 3);
  let bytes = 0;
  for (const file of files) {
    assert.ok(file.endsWith('.svg'));
    const source = await readFile(new URL(file, directory), 'utf8');
    bytes += Buffer.byteLength(source);
    assert.match(source, /<svg[^>]+viewBox=/);
    assert.doesNotMatch(source, /<(script|image|animate|animateTransform|foreignObject)\b/i);
    assert.doesNotMatch(source, /(?:href|src)=['"]https?:/i);
  }
  assert.ok(bytes < 8192, `${bytes} bytes exceeds the background budget`);
});

test('the original team poster is a lazy-loaded, proportionate archive, not a new result', () => {
  const project = projects.find(item => item.id === 'icu');
  const html = projectCard(project, 0);
  assert.match(html, /class="project-artifact"/);
  assert.ok(html.includes(`src="${project.image}"`));
  assert.match(html, /width="1973" height="2500" loading="lazy"/);
  assert.match(html, /Original poster; figures reflect that version of the work\./);
  assert.match(html, /0\.7944/);
  assert.ok(!projectCard(projects.find(item => item.id === 'waiting-time'), 1).includes('class="project-artifact"'));
});
