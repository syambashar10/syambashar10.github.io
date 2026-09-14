import { profile } from '../data/profile.js';
import { experience } from '../data/experience.js';
import { projects } from '../data/projects.js';
import { escapeHtml as e, assetLink, sectionHeading } from './html.js';
import { experienceCard, projectCard } from './cards.js';
import { renderWorkbench } from './workbench.js';

const sections = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Achievements', 'Contact'];

function renderHero() {
  return `<section class="hero section" id="home" aria-labelledby="hero-title">
    <div class="hero-grid">
      <figure class="portrait-block">
        <img class="portrait" src="${profile.photo}" alt="${e(profile.name)} at his UDST graduation" width="200" height="200" fetchpriority="high" />
        <figcaption>UDST · Class of 2026</figcaption>
      </figure>
      <div class="hero-copy">
        <p class="eyebrow">${e(profile.location)} · Data Science & Applied AI</p>
        <h1 id="hero-title">Mohd Soad<br /><span>Bin Bashar</span></h1>
        <p class="hero-headline">${e(profile.headline)}</p>
        <p class="hero-text">${e(profile.introduction)}</p>
        <div class="hero-actions">
          <a class="button primary" href="#projects">View projects <span aria-hidden="true">↓</span></a>
          <a class="button secondary" href="${profile.resumes[0].path}" target="_blank" rel="noopener noreferrer">Download CV <span aria-hidden="true">↗</span></a>
          <a class="text-link" href="#contact">Contact me</a>
        </div>
        <div class="social-links" aria-label="Social and contact links">
          ${assetLink({label:'GitHub',href:profile.github})}
          ${assetLink({label:'LinkedIn',href:profile.linkedin})}
          <a href="mailto:${profile.email}">Email</a>
          <span>Open to work & research</span>
        </div>
      </div>
    </div>
    <aside class="focus-strip" aria-label="Areas of work"><span>My focus</span><ul>${profile.focusAreas.map(area=>`<li>${e(area)}</li>`).join('')}</ul></aside>
    <section class="signal-game" aria-labelledby="signal-title">
      <div class="game-copy">
        <p class="eyebrow">A little detour</p><h2 id="signal-title">Signal Sorter</h2>
        <p>Pick <strong>Data, Insight, Signal.</strong><br />Skip Noise, Bias, and Error.</p>
        <p class="game-hint" id="game-instructions">30 seconds. Click a word, or focus the board and use keys 1–6. A useful pick is +1; a wrong pick is −1.</p>
      </div>
      <div class="game-card">
        <dl class="game-topline"><div><dt>Score</dt><dd id="signal-score">0</dd></div><div><dt>Time</dt><dd><span id="signal-time">30</span><small>s</small></dd></div><div><dt>Status</dt><dd id="signal-status">Ready</dd></div></dl>
        <div class="game-board" id="signal-board" role="group" aria-label="Signal Sorter board" aria-describedby="game-instructions" tabindex="0"><p class="game-placeholder">Ready when you are.</p></div>
        <div class="game-actions"><button class="button primary small" type="button" id="game-start" disabled>Start</button><button class="button secondary small" type="button" id="game-reset" disabled>Reset</button></div>
        <p class="sr-only" id="game-announcement" role="status"></p>
        <noscript><p class="game-hint">Enable JavaScript to play. The rest of the portfolio works without it.</p></noscript>
      </div>
    </section>
  </section>`;
}

function renderAbout() {
  return `
    <section class="section" id="about">
      ${sectionHeading('About', 'A bit about me.')}
      <div class="about-layout">
        <div class="about-copy">
          ${profile.about.map(paragraph => `<p>${e(paragraph)}</p>`).join('')}
        </div>
        <article class="education-panel">
          <div class="education-heading">
            <p class="eyebrow">Education</p>
            <img class="education-logo" src="${profile.education.logo}" alt=""
              width="160" height="94" loading="lazy" />
          </div>
          <h3>${e(profile.education.school)}</h3>
          <p class="education-degree">${e(profile.education.degree)}</p>
          <dl class="education-facts">
            <div><dt>Graduated</dt><dd>${e(profile.education.graduation)}</dd></div>
            ${profile.education.gpa ? `<div><dt>GPA</dt><dd>${e(profile.education.gpa)} <span>/ 4.0</span></dd></div>` : ''}
            <div><dt>Based in</dt><dd>${e(profile.location)}</dd></div>
          </dl>
        </article>
      </div>
    </section>`;
}

function renderExperience() {
  return `<section class="section" id="experience">${sectionHeading('Experience','The work so far.','Research, engineering, and the people-facing work alongside it.')}
    ${[...new Set(experience.map(item=>item.category))].map(category=>`<h3 class="experience-group-title">${e(category)}</h3><div class="timeline">${experience.filter(item=>item.category===category).map(experienceCard).join('')}</div>`).join('')}
  </section>`;
}

function renderProjects() {
  return `<section class="section" id="projects"><div class="project-section-heading"><div><p class="eyebrow">Selected work / ${String(projects.length).padStart(2,'0')} projects</p><h2>Behind the <em>build.</em></h2></div><p>What the problem was.<br />What I made. What I learned to check.<br /><span>Open a project to take a closer look.</span></p></div>
    <div class="project-index">${projects.map(projectCard).join('')}</div>
  </section>`;
}

function renderContact() {
  return `<section class="section contact-section" id="contact"><div class="contact-card">
    <div><p class="eyebrow">Contact</p><h2>Let’s connect.</h2><p>I’m interested in AI, data science, analytics, and research opportunities. You can also find my customer service and operations experience in the second résumé below.</p>
    <div class="resume-links">${profile.resumes.map(resume=>assetLink({label:resume.label,href:resume.path},'resume-link')).join('')}</div></div>
    <address class="contact-details"><a href="mailto:${profile.email}">${profile.email}</a><a href="${profile.phoneHref}">${profile.phone}</a><span>${profile.location}</span><div class="contact-socials">${assetLink({label:'LinkedIn',href:profile.linkedin})}${assetLink({label:'GitHub',href:profile.github})}</div></address>
  </div></section>`;
}

export function renderPage() {
  return `<!doctype html>
<!-- Generated from src/data and src/templates by npm run build. Edit those source files. -->
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="description" content="Mohd Soad Bin Bashar — Data Science and AI graduate in Doha, Qatar. Healthcare AI, NLP research, remote sensing, analytics, and selected projects." />
  <meta name="theme-color" content="#f6f8fb" />
  <title>${e(profile.name)} | Data Science & Applied AI</title>
  <link rel="canonical" href="${profile.website}" />
  <link rel="icon" type="image/jpeg" href="${profile.photo}" />
  <link rel="apple-touch-icon" href="${profile.photo}" />
  <meta property="og:title" content="${e(profile.name)} | Data Science & Applied AI" />
  <meta property="og:description" content="Healthcare AI, clinical NLP, remote sensing, and analytics. Explore my work and research in Doha, Qatar." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${profile.website}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="src/styles/main.css" />
  <script type="module" src="src/scripts/main.js"></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header" id="top">
    <a class="brand" href="#home" aria-label="${e(profile.name)}, home">
      <span class="brand-photo"><img src="${profile.photo}" alt="" width="44" height="44" /></span>
      <span class="brand-type">
        <strong><span>Mohd Soad</span> <span>Bin Bashar</span></strong>
        <small>Data Science & Applied AI</small>
      </span>
    </a>
    <button class="nav-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="site-nav" hidden>Index <span aria-hidden="true">+</span></button>
    <nav class="site-nav" id="site-nav" aria-label="Primary navigation">${sections.map(label=>`<a href="#${label.toLowerCase()}">${label==='Home'?'Intro':label}</a>`).join('')}</nav>
  </header>
  <main id="main">
    ${renderHero()}
    ${renderAbout()}
    ${renderExperience()}
    ${renderProjects()}
    ${renderWorkbench()}
    <section class="section" id="achievements">${sectionHeading('Beyond projects','A few other parts of the story.')}<div class="achievement-grid">${profile.achievements.map(item=>`<article class="content-card"><h3>${e(item.title)}</h3><p>${e(item.text)}</p></article>`).join('')}</div></section>
    ${renderContact()}
  </main>
  <footer class="site-footer"><p>© <span id="year">2026</span> ${e(profile.name)}</p><div>${assetLink({label:'Site source',href:profile.github+'/syambashar10.github.io'})}<a href="#home">Back to top ↑</a></div></footer>
</body>
</html>
`.replace(/[ \t]+$/gm, '');
}
