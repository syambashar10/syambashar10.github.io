import { assetLink, escapeHtml as e } from './html.js';
import { projectStories } from '../data/project-stories.js';
import { projectVisual } from './project-visuals.js';

function projectArtifact(project) {
  if (!project.image) return '';
  return `<figure class="project-artifact">
    <a href="${e(project.image)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size team research poster">
      <img src="${e(project.image)}" alt="${e(project.imageAlt)}" width="1973" height="2500" loading="lazy" />
    </a>
    <figcaption>
      <span class="artifact-label">From the project archive</span>
      <strong>Our team’s research poster.</strong>
      <span>UDST symposium · May 2026</span>
      <small>Original poster; figures reflect that version of the work.</small>
      <a class="text-link" href="${e(project.image)}" target="_blank" rel="noopener noreferrer">View full-size <span aria-hidden="true">↗</span></a>
    </figcaption>
  </figure>`;
}

export function experienceCard(item) {
  const logo = item.logo
    ? `<img src="${e(item.logo)}" alt="" width="116" height="78" loading="lazy" />`
    : `<span class="company-monogram" aria-hidden="true">${e(item.initials)}</span>`;
  return `
    <article class="timeline-card" id="experience-${e(item.id)}">
      <div class="timeline-meta"><span>${e(item.dates)}</span><span>${e(item.location)}</span></div>
      <div class="experience-body">
        <div class="company-heading">
          <div class="company-logo ${item.id === 'fifa' ? 'company-logo-tall' : ''}">${logo}</div>
          <div><p class="role-org">${e(item.organization)}</p><h3>${e(item.role)}</h3></div>
        </div>
        <p class="experience-summary">${e(item.summary)}</p>
        ${item.details.length ? `<details class="work-details"><summary>What I worked on</summary><ul>${item.details.map(detail => `<li>${e(detail)}</li>`).join('')}</ul></details>` : ''}
      </div>
    </article>`;
}

export function projectCard(project, index) {
  const story = projectStories[project.id];
  const number = String(index + 1).padStart(2, '0');
  return `
    <article class="project-entry" id="project-${e(project.id)}">
      <details class="project-case" ${index === 0 ? 'open' : ''}>
        <summary class="project-summary">
          <span class="project-number">${number}</span>
          <div>
            <p class="project-category">${e(project.category)}</p>
            <h3>${e(project.title)}</h3>
            <p class="project-deck">${e(story.question)}</p>
          </div>
          <span class="case-toggle" aria-hidden="true">+</span>
        </summary>
        <div class="case-body ${story.visual ? 'has-diagram' : ''}">
          <div class="case-story">
            <p>${e(story.story)}</p>
            <p>${e(story.result)}</p>
            <dl class="case-tools">
              <dt>Built with</dt>
              <dd>${e(project.stack.join(' / '))}</dd>
            </dl>
            ${project.links.length
              ? `<div class="case-links">${project.links.map(link => assetLink(link)).join('')}</div>`
              : `<p class="case-note">${project.id === 'waiting-time' ? 'From my work at Sehtana.' : 'Project work described in my résumé and portfolio.'}</p>`}
            <details class="technical-notes">
              <summary>Technical notes</summary>
              <ul>${project.details.map(detail => `<li>${e(detail)}</li>`).join('')}</ul>
            </details>
            ${projectArtifact(project)}
          </div>
          ${story.visual ? projectVisual(story.visual) : ''}
        </div>
      </details>
    </article>`;
}
