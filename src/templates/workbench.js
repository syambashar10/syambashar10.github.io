import { workbench } from '../data/workbench.js';
import { profile } from '../data/profile.js';
import { escapeHtml as e } from './html.js';

function renderTab(route, index) {
  return `
    <button type="button" role="tab" id="tab-${route.id}"
      aria-controls="route-${route.id}" aria-selected="${index === 0}"
      tabindex="${index === 0 ? '0' : '-1'}">
      <span>${route.number}</span>
      ${e(route.label)}
      <span class="route-arrow" aria-hidden="true">↗</span>
    </button>`;
}

function renderStep(step, index) {
  return `
    <li>
      <span class="step-number">0${index + 1}</span>
      <div>
        <h4>${e(step.verb)}</h4>
        <p>${e(step.text)}</p>
        <small>${e(step.tools)}</small>
      </div>
    </li>`;
}

function renderRoute(route) {
  const links = route.evidence.map(item => `
    <a href="#project-${e(item.id)}">
      ${e(item.label)} <span aria-hidden="true">↗</span>
    </a>`).join('');

  return `
    <article class="workbench-panel" id="route-${route.id}" data-route="${route.id}">
      <div class="route-introduction">
        <p class="route-label">${route.number} / ${e(route.label)}</p>
        <h3>${e(route.heading)}</h3>
        <p>${e(route.introduction)}</p>
      </div>
      <ol class="route-steps">${route.steps.map(renderStep).join('')}</ol>
      <div class="route-evidence">
        <span>See it in my work</span>
        ${links}
      </div>
    </article>`;
}

function renderToolIndex() {
  return `
    <details class="tool-index">
      <summary>
        Looking for a specific tool?
        <span>Browse the full toolkit <span aria-hidden="true">+</span></span>
      </summary>
      <div class="tool-index-grid">
        ${profile.skills.map(skill => `
          <div>
            <h3>${e(skill.title)}</h3>
            <p>${e(skill.items.replaceAll(' · ', ', '))}</p>
          </div>`).join('')}
      </div>
    </details>`;
}

export function renderWorkbench() {
  return `
    <section class="section" id="skills">
      <div class="section-heading">
        <p class="eyebrow">Skills, in context</p>
        <h2>What are you trying<br />to <em>build?</em></h2>
        <p class="section-intro">Choose a starting point. See the approach, the tools, and where I’ve used them.</p>
      </div>
      <div class="workbench" data-workbench>
        <div class="workbench-tabs" role="tablist" aria-label="Choose a project starting point" hidden>
          ${workbench.map(renderTab).join('')}
        </div>
        <div class="workbench-panels">${workbench.map(renderRoute).join('')}</div>
      </div>
      ${renderToolIndex()}
    </section>`;
}
