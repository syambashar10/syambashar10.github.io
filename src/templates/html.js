export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

export const externalAttributes = (href) => /^https?:/.test(href)
  ? ' target="_blank" rel="noopener noreferrer"'
  : '';

export function assetLink({ label, href }, className = '') {
  return `<a class="${className}" href="${escapeHtml(href)}"${externalAttributes(href)}>${escapeHtml(label)}<span aria-hidden="true"> ↗</span></a>`;
}

export function sectionHeading(label, title, intro = '') {
  return `<div class="section-heading"><p class="eyebrow">${escapeHtml(label)}</p><h2>${escapeHtml(title)}</h2>${intro ? `<p class="section-intro">${escapeHtml(intro)}</p>` : ''}</div>`;
}
