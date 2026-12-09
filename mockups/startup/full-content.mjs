import { renderPlacesMap } from './world-map.mjs'

const escape = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]))
const arrow = '<span aria-hidden="true">↗</span>'
const chevron = '<svg class="fc-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'
const asset = (value) => `/assets/${String(value).replace(/^\/+/, '')}`
const paragraphs = (values, className = '') => values.map((value) => `<p${className ? ` class="${className}"` : ''}>${escape(value)}</p>`).join('')
const bullets = (values) => values?.length ? `<ul class="fc-bullets">${values.map((value) => `<li>${escape(value)}</li>`).join('')}</ul>` : ''
const tags = (values) => values?.length ? `<ul class="fc-tags" aria-label="Skills and topics">${values.map((value) => `<li>${escape(value)}</li>`).join('')}</ul>` : ''

function localPath(value) {
  const clean = String(value)
  return /^\/(?:experience|projects)\/[^/#?]+\/?$/.test(clean) ? `${clean.replace(/\/$/, '')}/` : clean
}

function link(href, label, className = 'text-link') {
  const isExternal = /^https:\/\//.test(href)
  const safe = /^(https:\/\/|mailto:|tel:|\/|#)/.test(href) && !href.startsWith('//') ? href : '#'
  return `<a class="${escape(className)}" href="${escape(localPath(safe))}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ''}>${escape(label)} ${arrow}</a>`
}

function experienceList(experience) {
  return experience.map((role, index) => `<details class="fc-resume-entry"${index === 0 ? ' open' : ''}>
    <summary><span class="fc-entry-heading"><span class="fc-entry-title">${escape(role.company)}</span><span class="fc-entry-role">${escape(role.role)}</span><span class="fc-entry-meta">${escape(role.dates)}<span aria-hidden="true"> · </span>${escape(role.location)}</span></span>${chevron}</summary>
    <div class="fc-entry-content"><p>${escape(role.summary)}</p>${tags(role.tags)}<div class="fc-links">${link(`/experience/${role.slug}/`, 'View experience')}</div></div>
  </details>`).join('')
}

function leadershipList(leadership) {
  return leadership.map((role, index) => `<details class="fc-resume-entry" id="leadership-${escape(role.slug)}"${index === 0 ? ' open' : ''}>
    <summary><span class="fc-entry-heading"><span class="fc-entry-title">${escape(role.organization)}</span><span class="fc-entry-role">${escape(role.role)}</span><span class="fc-entry-meta">${escape(role.dates)}<span aria-hidden="true"> · </span>${escape(role.location)}</span></span>${chevron}</summary>
    <div class="fc-entry-content"><p>${escape(role.summary)}</p>
      ${role.progression?.length ? `<ol class="fc-progression" aria-label="Role progression">${role.progression.map((step) => `<li><strong>${escape(step.role)}</strong><span>${escape(step.dates)}</span></li>`).join('')}</ol>` : ''}
      ${bullets(role.body)}${tags(role.tags)}
      ${role.related?.length ? `<div class="fc-related"><h4>Engagements</h4><div class="fc-links">${role.related.map((item) => link(item.to, item.label)).join('')}</div></div>` : ''}
    </div>
  </details>`).join('')
}

function educationBody(education) {
  const school = education.school === 'University of Illinois Urbana-Champaign' ? 'University of Illinois<br>Urbana-Champaign' : escape(education.school)
  return `<div class="fc-education"><h3 class="fc-school-name">${school}</h3><p class="fc-degree">${escape(education.degree)}</p><p class="fc-education-meta">${escape(education.dates)}<span aria-hidden="true"> · </span>${escape(education.location)}</p><p class="fc-minors">Minors in ${escape(education.minors.join(' and '))}.</p>
    <details class="fc-coursework" open><summary><span>${escape(education.courseworkNote)}</span>${chevron}</summary><ul class="fc-course-list">${education.coursework.map((course) => `<li><span class="fc-course-code">${escape(course.code)}</span><span class="fc-course-name">${escape(course.name)}</span><span class="fc-course-status">${escape(course.status)}</span></li>`).join('')}</ul></details>
    ${link('#certifications', 'View certifications')}
  </div>`
}

function resumeSection(data) {
  const sections = [
    ['experience', 'Experience', experienceList(data.experience)],
    ['education', 'Education', educationBody(data.education)],
    ['leadership', 'Leadership', leadershipList(data.leadership)],
  ]
  return `<section class="experience-section full-resume" id="experience" aria-labelledby="experience-heading"><div class="wrap experience-inner">
    <div class="experience-intro"><h2 id="experience-heading">From the first why.<br>To the next release.</h2><p>${escape(data.sectionNotes?.spread ?? data.site.workingStyle)}</p>${link(asset(data.site.resume), 'View Resume', 'button button-light')}</div>
    <div class="resume-browser"><div class="resume-controls" role="tablist" aria-label="Resume sections">${sections.map(([id, label], index) => `<button type="button" class="resume-tab" id="tab-${id}" role="tab" aria-selected="${index === 0}" aria-controls="resume-${id}" tabindex="${index === 0 ? 0 : -1}">${label}</button>`).join('')}</div>
      ${sections.map(([id, label, content], index) => `<div class="resume-panel fc-resume-panel" id="resume-${id}" role="tabpanel" aria-labelledby="tab-${id}" tabindex="0"${index > 0 ? ' hidden' : ''}><h3 class="fc-panel-heading">${label}</h3>${content}</div>`).join('')}
      <noscript><style>.full-resume .resume-controls{display:none}.full-resume .resume-panel[hidden]{display:block!important}.full-resume .fc-panel-heading{display:block;margin:32px 0 20px}</style></noscript>
    </div>
  </div></section>`
}

function skillsSection(data) {
  return `<section class="full-skills wrap" id="skills" aria-labelledby="skills-heading"><div class="fc-section-intro"><h2 id="skills-heading">The thinking.<br>The toolkit.</h2><p>${escape(data.sectionNotes?.chips ?? '')}</p></div><div class="fc-skill-groups">${data.skills.map((group, index) => `<details class="fc-skill-group" id="skill-${escape(group.id)}"${index < 2 ? ' open' : ''}><summary><h3>${escape(group.label)}</h3>${chevron}</summary><ul class="fc-skill-list">${group.skills.map((skill) => `<li>${escape(skill)}</li>`).join('')}</ul></details>`).join('')}</div>
    <div class="fc-certifications" id="certifications"><h3>Certifications</h3><ul>${data.certifications.map((credential) => `<li><div><h4>${escape(credential.name)}</h4><p>${escape(credential.issuer)}<span aria-hidden="true"> · </span>Issued ${escape(credential.issued)}</p></div>${link(credential.url, 'View Credential')}</li>`).join('')}</ul></div>
  </section>`
}

function favoriteImage(entry, category, index) {
  if (entry.poster) return `<img src="${escape(asset(entry.poster))}" alt="${escape(`${entry.name} (${entry.detail}) film poster`)}" width="342" height="513" loading="lazy">`
  if (!entry.photo) return ''
  const alt = `${entry.name} by ${entry.detail}, a bottle on my fragrance shelf.`
  if (entry.photoFrame) return `<svg class="fc-bottle" viewBox="${escape(entry.photoFrame.viewBox)}" role="img" aria-labelledby="bottle-${escape(category)}-${index}"><title id="bottle-${escape(category)}-${index}">${escape(alt)}</title><image href="${escape(asset(entry.photo))}" width="${escape(entry.photoFrame.width)}" height="${escape(entry.photoFrame.height)}"/></svg>`
  return `<img class="fc-bottle" src="${escape(asset(entry.photo))}" alt="${escape(alt)}" loading="lazy">`
}

function favoriteGallery(category) {
  if (!category.entries.some((entry) => entry.poster || entry.photo)) return ''
  const maxHeight = Math.max(...category.entries.map((entry) => entry.cm ?? 1))
  return `<div class="fc-favorite-gallery${category.view === 'shelf' ? ' fc-bottle-gallery' : ' fc-poster-gallery'}" aria-label="${escape(category.title)}">${category.entries.map((entry, index) => `<figure${entry.photo ? ` style="--bottle-size:${Math.round(((entry.cm ?? maxHeight) / maxHeight) * 180)}px"` : ''}>${favoriteImage(entry, category.slug, index)}<figcaption>${escape(entry.name)}</figcaption></figure>`).join('')}</div>`
}

function favoriteEntry(entry, category, index) {
  const ranked = category.view === 'ranked'
  const map = entry.at ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(entry.at.join(','))}` : ''
  const addressLink = entry.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(entry.address)}` : ''
  return `<li><details class="fc-favorite-entry" id="favorite-${escape(category.slug)}-${index}"${index === 0 ? ' open' : ''}><summary>${ranked ? `<span class="fc-rank" aria-label="Rank ${index + 1}">${index + 1}</span>` : ''}${entry.flag ? `<span class="fc-place-flag" aria-hidden="true">${escape(entry.flag)}</span>` : ''}<span class="fc-favorite-heading"><span class="fc-favorite-name">${escape(entry.name)}</span>${entry.detail ? `<span class="fc-favorite-detail">${escape(entry.detail)}</span>` : ''}</span>${typeof entry.score === 'number' ? `<span class="fc-score" aria-label="My Beli score: ${entry.score} out of 10">${entry.score.toFixed(1)}</span>` : ''}${chevron}</summary><div class="fc-favorite-note"><p>${escape(entry.note)}</p>${entry.pick ? `<p class="fc-order"><strong>My order</strong> ${escape(entry.pick)}</p>` : ''}${entry.address ? link(addressLink, entry.address) : ''}${map ? link(map, `Find ${entry.name} on the map`) : ''}</div></details></li>`
}

function personalSection(data) {
  return `<section class="full-personal wrap" id="personal" aria-labelledby="personal-heading"><div class="fc-section-intro"><h2 id="personal-heading">A little more<br>off the clock.</h2><p>${escape(data.personalIntro)}</p></div><div class="fc-personal-categories">${data.personal.map((category) => `<section class="fc-personal-category" id="${escape(category.slug)}" aria-labelledby="heading-${escape(category.slug)}"><div class="fc-personal-intro"><h3 id="heading-${escape(category.slug)}">${escape(category.title)}</h3><p class="fc-personal-subtitle">${escape(category.subtitle)}</p>${category.intro ? `<p>${escape(category.intro)}</p>` : ''}${bullets(category.body)}${tags(category.tags)}${category.inspiredBy ? `<p class="fc-inspired">${escape(category.inspiredBy)}</p>` : ''}</div><div class="fc-personal-favorites">${category.view === 'map' ? renderPlacesMap(category, data) : ''}${favoriteGallery(category)}${category.view === 'ranked' ? '<p class="fc-rank-label">Ranked on Beli · My personal scores</p>' : ''}<${category.view === 'ranked' ? 'ol' : 'ul'} class="fc-favorite-list">${category.entries.map((entry, index) => favoriteEntry(entry, category, index)).join('')}</${category.view === 'ranked' ? 'ol' : 'ul'}></div></section>`).join('')}</div><p class="fc-personal-extras"><strong>Also in rotation</strong> ${data.personalExtras.map(escape).join('<span aria-hidden="true"> · </span>')}</p></section>`
}

function aboutSection(data) {
  return `<section class="about-section wrap full-about" id="about" aria-labelledby="about-heading"><div class="about-copy"><h2 id="about-heading">The person<br>behind the products.</h2><p class="fc-full-name">${escape(data.site.name)}</p>${paragraphs(data.site.about)}<p class="fc-working-style">${escape(data.site.workingStyle)}</p><div class="fc-links">${link(data.site.linkedin, 'More about me on LinkedIn')}${link('#skills', 'Product & Software skills')}</div></div><div class="about-visual"><div class="interest-image"><img src="/assets/accord/fragrance.jpg" alt="A fragrance profile in Accord, connecting a personal interest to a product." width="1408" height="827" loading="lazy"></div><p>My fragrance shelf.<br>Built into software.</p><span>Fragrance collecting → Accord + ScentLens</span><a class="text-link" href="#fragrance-shelf">See the fragrances ${arrow}</a></div></section>`
}

function contactSection(data) {
  const site = data.site
  return `<section class="contact-section wrap full-contact" id="contact" aria-labelledby="contact-heading"><div class="fc-contact-intro"><h2 id="contact-heading">Let's build<br>what's next.</h2><p>${escape(site.availability)}</p><p>${escape(site.contactLede)}</p>${link(`mailto:${site.email}`, 'Contact Me', 'button')}</div><dl class="fc-contact-links"><div><dt>Location</dt><dd>${escape(site.location)}</dd></div><div><dt>Email</dt><dd>${link(`mailto:${site.email}`, site.email)}</dd></div><div><dt>Phone</dt><dd>${link(site.phoneHref, site.phone)}</dd></div><div><dt>LinkedIn</dt><dd>${link(site.linkedin, `in/${site.linkedinHandle}`)}</dd></div><div><dt>GitHub</dt><dd>${link(site.github, `@${site.githubHandle}`)}</dd></div><div><dt>Resume</dt><dd>${link(asset(site.resume), 'View Resume')}</dd></div></dl></section>`
}

export function renderFullContent(data) {
  return {
    resume: resumeSection(data),
    skills: skillsSection(data),
    personal: personalSection(data),
    contact: contactSection(data),
    about: aboutSection(data),
  }
}
