import test from 'node:test';
import assert from 'node:assert/strict';
import { profile } from '../src/data/profile.js';
import { projects } from '../src/data/projects.js';
import { projectStories } from '../src/data/project-stories.js';
import { experience } from '../src/data/experience.js';
import { workbench } from '../src/data/workbench.js';
import { renderPage } from '../src/templates/page.js';
import { escapeHtml, assetLink } from '../src/templates/html.js';

test('unique content identifiers and logo or text fallback for every role', () => {
  for (const items of [experience, projects, workbench]) assert.equal(new Set(items.map(item => item.id)).size, items.length);
  for (const item of experience) assert.ok(item.logo || item.initials);
  assert.equal(experience.length, 9);
  assert.equal(projects.length, 10);
});
test('every project has a story; every skills route points to actual work', () => {
  const projectIds = new Set(projects.map(project => project.id));
  for (const project of projects) assert.ok(projectStories[project.id]?.story);
  for (const route of workbench) {
    assert.equal(route.steps.length, 3);
    for (const item of route.evidence) assert.ok(projectIds.has(item.id), item.id);
  }
});
test('static HTML preserves all original sections, the game, and both resumes', () => {
  const page = renderPage();
  for (const id of ['home', 'about', 'experience', 'projects', 'skills', 'achievements', 'contact']) assert.ok(page.includes(`id="${id}"`));
  assert.ok(page.includes('Signal Sorter'));
  for (const item of projects) assert.ok(page.includes(escapeHtml(item.title)));
  for (const resume of profile.resumes) assert.ok(page.includes(resume.path));
  assert.ok(page.includes(`rel="icon" type="image/jpeg" href="${profile.photo}"`));
  assert.ok(page.includes('<noscript>'));
  for (const route of workbench) assert.ok(page.includes(escapeHtml(route.heading)));
});
test('text is HTML-escaped and external tabs are isolated', () => {
  assert.equal(escapeHtml('<script>"A&B\'</script>'), '&lt;script&gt;&quot;A&amp;B&#39;&lt;/script&gt;');
  const link = assetLink({ label: 'A & B', href: 'https://example.com/?a=1&b=2' });
  assert.ok(link.includes('rel="noopener noreferrer"'));
  assert.ok(link.includes('A &amp; B'));
  assert.ok(link.includes('?a=1&amp;b=2'));
});

test('education displays the GPA confirmed directly by the owner', () => {
  assert.equal(profile.education.gpa, '3.52');
  assert.match(renderPage(), /<dt>GPA<\/dt><dd>3\.52 <span>\/ 4\.0<\/span><\/dd>/);
});
