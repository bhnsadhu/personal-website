import { renderPlacesMap } from './world-map.mjs'

const escape = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]))
const asset = (value) => `/assets/${String(value).replace(/^\/+/, '')}`
const external = ' target="_blank" rel="noopener noreferrer"'

const projectPreviews = [
  { slug: 'cambio', image: '/cambio/home.jpg', caption: 'Multiplayer card game' },
  { slug: 'accord', image: '/accord/home.jpg', caption: 'Fragrance discovery' },
  { slug: 'scentlens', image: '/scentlens/result.jpg', caption: 'Fragrance recognition model' },
]

export function renderProjectPreview(project, preview = projectPreviews.find((item) => item.slug === project.slug)) {
  const image = project.shots?.find((shot) => shot.src === preview?.image) ?? project.shots?.[0]
  const caption = preview?.caption ?? project.summary
  return `<article class="overview-project"><a class="overview-project-link" href="/projects/${escape(project.slug)}/"><div class="overview-project-image">${image ? `<img src="${escape(asset(image.src))}" alt="${escape(image.alt)}" width="1408" height="827" loading="lazy">` : ''}</div><div class="overview-project-copy"><h3>${escape(project.title)}</h3><p>${escape(caption)}</p></div></a></article>`
}

function skillsPanel(data) {
  const choices = [
    ['product', 'Product strategy', 'product'],
    ['product', 'User interviews', 'product'],
    ['product', 'Usability testing', 'product'],
    ['product', 'Feature prioritization', 'product'],
    ['product', 'Product analytics', 'product'],
    ['product', 'Experiment design', 'product'],
    ['languages', 'TypeScript', 'software'],
    ['frameworks', 'React', 'software'],
    ['languages', 'Python', 'software'],
    ['languages', 'SQL', 'software'],
    ['frameworks', 'Next.js', 'software'],
    ['frameworks', 'PyTorch', 'software'],
  ]
  const groups = ['product', 'software'].map((track) => {
    const selected = choices.filter(([group, label, kind]) => kind === track && data.skills.some((item) => item.id === group && item.skills.includes(label)))
    return `<div class="overview-skill-group"><h4>${track === 'product' ? 'Product' : 'Software'}</h4><ul class="overview-skill-list">${selected.map(([group, label], index) => `<li><a class="overview-skill overview-skill--${index % 6}" href="/about/#skill-${escape(group)}">${escape(label)}</a></li>`).join('')}</ul></div>`
  }).join('')
  return `<section class="overview-panel overview-skills-panel" aria-labelledby="overview-skills-heading"><h3 class="overview-panel-label" id="overview-skills-heading">Skills</h3>${groups}<a class="overview-panel-link" href="/about/#skills">All skills</a></section>`
}

function resumePanel(data) {
  const current = data.experience.filter((role) => role.dates.includes('Present')).slice(0, 4)
  const experience = `<ul class="overview-resume-list">${current.map((role) => `<li><a class="overview-resume-row" href="/experience/${escape(role.slug)}/"><span class="overview-resume-role">${escape(role.role)}</span><span class="overview-resume-organization">${escape(role.company)}</span><span class="overview-resume-date">${escape(role.dates)}</span></a></li>`).join('')}</ul><a class="overview-panel-link" href="/work/">All experience</a>`
  const education = `<div class="overview-education"><p class="overview-degree">${escape(data.education.degree)}</p><p class="overview-school">${escape(data.education.school)}</p><p class="overview-resume-date">${escape(data.education.dates)}</p><p class="overview-minors">Minors in ${escape(data.education.minors.join(' and '))}.</p></div><a class="overview-panel-link" href="/about/#education">Education and coursework</a>`
  const leadership = `<ul class="overview-resume-list">${data.leadership.slice(0, 4).map((role) => `<li><a class="overview-resume-row" href="/work/#leadership-${escape(role.slug)}"><span class="overview-resume-role">${escape(role.role)}</span><span class="overview-resume-organization">${escape(role.organization)}</span></a></li>`).join('')}</ul><a class="overview-panel-link" href="/work/#leadership">All leadership</a>`
  const sections = [['experience', 'Experience', experience], ['education', 'Education', education], ['leadership', 'Leadership', leadership]]
  return `<section class="overview-panel overview-resume-panel" aria-labelledby="overview-resume-heading"><h3 class="overview-panel-label" id="overview-resume-heading">Resume</h3><div class="resume-controls overview-resume-controls" role="tablist" aria-label="Resume sections">${sections.map(([id, label], index) => `<button type="button" class="resume-tab" id="tab-${id}" role="tab" aria-selected="${index === 0}" aria-controls="resume-${id}" tabindex="${index === 0 ? 0 : -1}">${label}</button>`).join('')}</div>${sections.map(([id, label, contents], index) => `<div class="resume-panel overview-resume-content" id="resume-${id}" role="tabpanel" aria-labelledby="tab-${id}" tabindex="0"${index ? ' hidden' : ''}><h4 class="fc-panel-heading">${label}</h4>${contents}</div>`).join('')}</section>`
}

function personalPanel(data) {
  const places = data.personal.find((category) => category.slug === 'places')
  const map = places ? renderPlacesMap(places, data).replaceAll('href="#favorite-places-', 'href="/about/#favorite-places-') : ''
  return `<section class="overview-panel overview-personal-panel" aria-labelledby="overview-personal-heading"><h3 class="overview-panel-label" id="overview-personal-heading">Where</h3><p class="overview-location">${escape(data.site.location)}</p>${map}<p class="overview-personal-note">Cards, fragrances, food, and Indian cinema.</p><a class="overview-panel-link" href="/about/#personal">Explore personal</a></section>`
}

export function renderOverview(data) {
  const hero = `<section class="overview-hero" aria-labelledby="overview-heading"><div class="overview-hero-copy"><h1 id="overview-heading">Hi, I'm Bhanu!</h1><p class="overview-role">${escape(data.site.title)}</p><p class="overview-study">${escape(data.education.degree)}<br>${escape(data.education.school)}</p><p class="overview-seeking">${escape(data.site.availability)}</p><div class="overview-actions"><a class="overview-button overview-button--primary" href="${escape(asset(data.site.resume))}"${external}>View Resume</a><a class="overview-button" href="mailto:${escape(data.site.email)}">Contact me</a><a class="overview-button" href="${escape(data.site.linkedin)}"${external}>LinkedIn</a></div></div><div class="overview-portrait"><img src="${escape(asset(data.site.photo.src))}" alt="${escape(data.site.photo.alt)}" width="${escape(data.site.photo.width)}" height="${escape(data.site.photo.height)}" fetchpriority="high"></div></section>`
  const projects = `<section class="overview-projects" id="work" aria-labelledby="overview-projects-heading"><div class="overview-section-heading"><h2 id="overview-projects-heading">Projects</h2><a href="/projects/">All projects</a></div><div class="overview-project-grid">${projectPreviews.map((preview) => {
    const project = data.projects.find((item) => item.slug === preview.slug)
    return project ? renderProjectPreview(project, preview) : ''
  }).join('')}</div></section>`
  const about = `<section class="overview-about" id="about" aria-labelledby="overview-about-heading"><h2 id="overview-about-heading">About me</h2><div class="overview-about-grid">${skillsPanel(data)}${resumePanel(data)}${personalPanel(data)}</div><div class="overview-more"><a class="overview-button overview-button--primary" href="/about/">More about me</a></div></section>`
  return `<div class="overview wrap">${hero}${projects}${about}</div>`
}
