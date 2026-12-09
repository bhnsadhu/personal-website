const escape = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]))

const arrow = '<span aria-hidden="true">↗</span>'
const internalPath = (kind, slug) => `/${kind}/${encodeURIComponent(slug)}/`
const assetPath = (source) => `/assets/${source.replace(/^\/+/, '')}`
const paragraph = (text) => `<p>${escape(text)}</p>`
const list = (items) => `<ul class="detail-list">${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>`

function link(href, label, className = 'text-link') {
  return `<a class="${className}" href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(label)} ${arrow}</a>`
}

function links(items) {
  if (!items.length) return ''
  return `<div class="detail-actions">${items.map((item, index) => link(item.href, item.label, index === 0 ? 'button' : 'text-link')).join('')}</div>`
}

function section(id, title, content) {
  return { id, title, content }
}

function sectionLayout(sections) {
  return `<div class="detail-layout">
    <nav class="detail-contents" aria-label="On this page">
      <p>On this page</p>
      <ol>${sections.map(({ id, title }) => `<li><a href="#${id}">${escape(title)}</a></li>`).join('')}</ol>
    </nav>
    <div class="detail-sections">${sections.map(({ id, title, content }) => `<section class="detail-section" id="${id}" aria-labelledby="${id}-heading"><h2 id="${id}-heading">${escape(title)}</h2>${content}</section>`).join('')}</div>
  </div>`
}

function gallery(shots, slug) {
  if (!shots?.length) return ''
  return `<section class="detail-media" aria-labelledby="screenshots-heading">
    <div class="detail-media-heading"><h2 id="screenshots-heading">What it looks like</h2><p>Open a screenshot for a closer look.</p></div>
    <div class="detail-gallery">${shots.map((shot, index) => `<figure>
      <a href="${escape(assetPath(shot.src))}" target="_blank" rel="noopener noreferrer" data-shot="${index}" data-shot-group="${escape(slug)}" data-shot-caption="${escape(shot.caption)}" data-shot-alt="${escape(shot.alt)}" aria-label="Enlarge screenshot: ${escape(shot.caption)}">
        <img src="${escape(assetPath(shot.src))}" alt="${escape(shot.alt)}" width="1408" height="827" loading="lazy" decoding="async">
        <span class="detail-enlarge" aria-hidden="true">↗</span>
      </a>
      <figcaption>${escape(shot.caption)}</figcaption>
    </figure>`).join('')}</div>
  </section>`
}

function flow(pairing, item, projects) {
  const partner = projects.find((project) => project.slug === pairing.slug)
  return `${paragraph(pairing.line)}
    ${partner ? `<a class="detail-related text-link" href="${internalPath('projects', partner.slug)}">${escape(pairing.label)}: ${escape(partner.title)} <span aria-hidden="true">→</span></a>` : ''}
    <ol class="detail-flow">${pairing.flow.map((step, index) => {
      const project = projects.find((candidate) => candidate.slug === step.by)
      const title = project?.title ?? step.by
      return `<li><span class="detail-flow-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><div>
        ${step.by === item.slug ? `<p class="detail-flow-owner">${escape(title)}</p>` : `<a class="detail-flow-owner" href="${internalPath('projects', step.by)}">${escape(title)} <span aria-hidden="true">↗</span></a>`}
        <p>${escape(step.text)}</p>
      </div></li>`
    }).join('')}</ol>`
}

function tagList(items, label) {
  if (!items?.length) return ''
  return `<ul class="detail-tags" aria-label="${escape(label)}">${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>`
}

function nextNavigation(kind, next, backHash) {
  const label = kind === 'projects' ? next.title : `${next.role} · ${next.company}`
  return `<nav class="detail-pagination" aria-label="${kind === 'projects' ? 'Project' : 'Experience'} navigation">
    <a href="/#${backHash}" class="detail-return"><span aria-hidden="true">←</span> ${kind === 'projects' ? 'All projects' : 'All experience'}</a>
    <a class="detail-next" href="${internalPath(kind, next.slug)}"><span>Next ${kind === 'projects' ? 'project' : 'experience'}</span><strong>${escape(label)}</strong><span class="detail-next-arrow" aria-hidden="true">→</span></a>
  </nav>`
}

function projectPage(item, next, data) {
  const sections = []
  if (item.origin) sections.push(section('why-it-exists', 'Why it exists', paragraph(item.origin)))
  if (item.ownership) sections.push(section('who-built-it', 'Who built it', paragraph(item.ownership)))
  if (item.body?.length) sections.push(section('the-build', 'The build', list(item.body)))
  if (item.pairing) sections.push(section('how-it-connects', 'How it connects', flow(item.pairing, item, data.projects)))
  if (item.usage) {
    // A static preview must not present the production API's fallback as a live count.
    const usage = item.usage.replace('{cambioPlayers} players and ', '')
    sections.push(section('who-uses-it', 'Who uses it', paragraph(usage)))
  }
  if (item.features?.length) sections.push(section('what-it-does', 'What it does', list(item.features)))
  if (item.decisions?.length) sections.push(section('product-decisions', 'Product decisions', list(item.decisions)))
  if (item.technical?.length) sections.push(section('under-the-hood', 'Under the hood', list(item.technical)))
  if (item.stack?.length) sections.push(section('built-with', 'Built with', tagList(item.stack, 'Technology stack')))
  if (item.tags?.length) sections.push(section('focus', 'Focus', tagList(item.tags, 'Project focus')))
  const projectLinks = [
    ...(item.siteUrl ? [{ label: 'Live Demo', href: item.siteUrl }] : []),
    ...(item.codeUrl ? [{ label: 'Repository', href: item.codeUrl }] : []),
    ...(item.links ?? []),
  ]
  return {
    path: `projects/${item.slug}/index.html`,
    title: `${item.title} · Bhanu Sadhu`,
    description: item.summary,
    content: `<article class="detail-page wrap" data-detail-kind="project">
      <header class="detail-header">
        <a class="detail-back" href="/#work"><span aria-hidden="true">←</span> All projects</a>
        <h1>${escape(item.title)}</h1>
        <p class="detail-overline">${escape(item.meta)}<span aria-hidden="true"> · </span>${escape(item.status === 'live' ? 'Live' : 'Shipped')}</p>
        <p class="detail-subtitle">${escape(item.subtitle)}</p>
        <p class="detail-summary">${escape(item.summary)}</p>
        ${links(projectLinks)}
      </header>
      ${gallery(item.shots, item.slug)}
      ${sectionLayout(sections)}
      ${nextNavigation('projects', next, 'work')}
    </article>`,
  }
}

function experiencePage(item, next) {
  const sections = []
  if (item.context) sections.push(section('the-engagement', 'The engagement', paragraph(item.context)))
  if (item.body?.length) sections.push(section('the-work', item.dates.endsWith('Present') ? 'What I do' : 'What I did', list(item.body)))
  if (item.tags?.length) sections.push(section('focus', 'Focus', tagList(item.tags, 'Experience focus')))
  return {
    path: `experience/${item.slug}/index.html`,
    title: `${item.role} · ${item.company} · Bhanu Sadhu`,
    description: item.summary,
    content: `<article class="detail-page wrap" data-detail-kind="experience">
      <header class="detail-header">
        <a class="detail-back" href="/#experience"><span aria-hidden="true">←</span> All experience</a>
        <h1>${escape(item.role)}</h1>
        <p class="detail-company">${escape(item.company)}</p>
        <p class="detail-overline">${escape(item.dates)}</p>
        <p class="detail-location">${escape(item.location)}</p>
        <p class="detail-summary">${escape(item.summary)}</p>
        ${links(item.links ?? [])}
      </header>
      ${gallery(item.shots, item.slug)}
      ${sectionLayout(sections)}
      ${nextNavigation('experience', next, 'experience')}
    </article>`,
  }
}

/** Static detail pages consume the same source data as the existing website. */
export function renderDetailPages(data) {
  const projects = data.projects.filter((item) => item.status !== 'idea')
  return [
    ...projects.map((item, index) => projectPage(item, projects[(index + 1) % projects.length], data)),
    ...data.experience.map((item, index) => experiencePage(item, data.experience[(index + 1) % data.experience.length])),
  ]
}
