import { renderFullContent } from './full-content.mjs'

const escape = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]))
const asset = (source) => `/assets/${String(source).replace(/^\/+/, '')}`
const chevron = '<svg class="dp-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'
const bulletList = (items, className = 'dp-bullets') => `<ul class="${className}">${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>`
const localPath = (href) => /^\/(?:experience|projects)\/[^/#?]+\/?$/.test(href) ? `${href.replace(/\/$/, '')}/` : href
const withoutArrows = (html) => html.replace(/<span[^>]*>\s*[↗→←↓↑]\s*<\/span>/g, '')

function entryLinks(items) {
  if (!items?.length) return ''
  return `<div class="dp-entry-links">${items.map((item) => {
    const href = item.to ?? item.href
    const external = /^https:\/\//.test(href)
    return `<a href="${escape(localPath(href))}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${escape(item.label)}</a>`
  }).join('')}</div>`
}

function leadership(data) {
  return `<section class="dp-section" id="leadership" aria-labelledby="leadership-heading">
    <h2 id="leadership-heading">Leadership</h2>
    <div class="dp-leadership-list">${data.leadership.map((item) => `<details class="dp-leadership-entry" id="leadership-${escape(item.slug)}">
      <summary><span class="dp-entry-heading"><span class="dp-entry-title">${escape(item.organization)}</span><span class="dp-entry-role">${escape(item.role)}</span><span class="dp-entry-meta">${escape(item.dates)} · ${escape(item.location)}</span></span>${chevron}</summary>
      <div class="dp-entry-content">
        <p>${escape(item.summary)}</p>
        ${item.progression?.length ? `<ol class="dp-progression" aria-label="Role progression">${item.progression.map((step) => `<li><strong>${escape(step.role)}</strong><span>${escape(step.dates)}</span></li>`).join('')}</ol>` : ''}
        ${bulletList(item.body)}
        ${item.related?.length ? `<div class="dp-related"><h3>Engagements</h3>${entryLinks(item.related)}</div>` : ''}
        ${entryLinks(item.links)}
        ${item.tags?.length ? bulletList(item.tags, 'dp-tags') : ''}
      </div>
    </details>`).join('')}</div>
  </section>`
}

function workPage(data) {
  return {
    path: 'work/index.html',
    title: 'Work · Bhanu Sadhu',
    description: 'Bhanu Sadhu’s experience in product development, consulting, and campus leadership.',
    content: `<div class="directory-page directory-work">
      <header class="dp-header"><h1>Work</h1><a class="dp-resume-link" href="${asset(data.site.resume)}" target="_blank" rel="noopener noreferrer">View Resume</a></header>
      <section class="dp-section dp-first-section" id="experience" aria-labelledby="experience-heading"><h2 id="experience-heading">Experience</h2>
        <div class="dp-work-list">${data.experience.map((item) => `<article class="dp-work-entry"><a href="/experience/${escape(item.slug)}/" class="dp-work-link">
          <div class="dp-work-top"><h3>${escape(item.company)}</h3><span class="dp-work-dates">${escape(item.dates)}</span></div>
          <p class="dp-work-role">${escape(item.role)}</p>
          <p class="dp-work-summary">${escape(item.summary)}</p>
          <span class="dp-work-detail">View experience</span>
        </a></article>`).join('')}</div>
      </section>
      ${leadership(data)}
    </div>`,
  }
}

function projectsPage(data) {
  const projects = data.projects.filter((item) => item.status !== 'idea')
  return {
    path: 'projects/index.html',
    title: 'Projects · Bhanu Sadhu',
    description: 'Cambio, Accord, ScentLens, Dishwise, and Replay: products built by Bhanu Sadhu.',
    content: `<div class="directory-page directory-projects">
      <header class="dp-header"><h1>Projects</h1></header>
      <div class="dp-project-list">${projects.map((item) => {
        const shot = item.shots?.[0]
        return `<article class="dp-project-entry"><a class="dp-project-link${shot ? '' : ' dp-project-without-image'}" href="/projects/${escape(item.slug)}/">
          ${shot ? `<div class="dp-project-image"><img src="${escape(asset(shot.src))}" alt="${escape(shot.alt)}" width="1408" height="827" loading="lazy" decoding="async"></div>` : ''}
          <div class="dp-project-copy"><h2>${escape(item.title)}</h2><p>${escape(item.summary)}</p><span class="dp-project-detail">Explore the project</span></div>
        </a></article>`
      }).join('')}</div>
    </div>`,
  }
}

function education(data) {
  const item = data.education
  return `<section class="dp-section dp-education" id="education" aria-labelledby="education-heading">
    <h2 id="education-heading">Education</h2>
    <h3>${escape(item.school)}</h3>
    <p class="dp-degree">${escape(item.degree)}</p>
    <p class="dp-entry-meta">${escape(item.dates)} · ${escape(item.location)}</p>
    <p class="dp-minors">Minors in ${escape(item.minors.join(' and '))}.</p>
    <details class="dp-coursework"><summary><span>Coursework</span>${chevron}</summary>
      <ul>${item.coursework.map((course) => `<li><span class="dp-course-code">${escape(course.code)}</span><span>${escape(course.name)}</span><span class="dp-course-status">${escape(course.status)}</span></li>`).join('')}</ul>
    </details>
  </section>`
}

function aboutPage(data, sections) {
  const biography = sections.about.replace('<h2 id="about-heading">About</h2>', '<h1 id="about-heading">About</h1>')
  return {
    path: 'about/index.html',
    title: 'About · Bhanu Sadhu',
    description: data.site.description,
    content: withoutArrows(`<div class="directory-page directory-about">
      ${biography}
      ${education(data)}
      ${sections.skills}
      ${sections.personal}
      ${sections.contact}
    </div>`),
  }
}

/** Dedicated browsing pages share the existing content and interaction hooks. */
export function renderDirectoryPages(data) {
  const sections = renderFullContent(data)
  return [workPage(data), projectsPage(data), aboutPage(data, sections)]
}
