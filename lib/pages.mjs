import { readFileSync, readdirSync } from 'node:fs'
import {
  site, papers, findings, engineering, engineeringNote, projects, agentCase, contributions, repos,
  talks, service, recognition, media, mediaNote, timeline, now, bios, pressFacts, socials, researchProfiles, credentials, contactOptions,
} from '../content/data.mjs'
import { esc, md, plain, longDate, shortDate, html } from './util.mjs'
import { page, personLd, websiteLd } from './layout.mjs'

// ---------- writing content ----------
export function loadPosts() {
  const dir = new URL('../content/writing/', import.meta.url)
  return readdirSync(dir)
    .filter((f) => f.endsWith('.html'))
    .map((f) => {
      const raw = readFileSync(new URL(f, dir), 'utf8')
      const [, fm, rest] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
      const meta = Object.fromEntries(fm.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]))
      const [body, sources = ''] = rest.split('<!--sources-->')
      return { slug: f.replace(/\.html$/, ''), ...meta, body, sources }
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}

const links = (arr) =>
  arr.map((l) => `<a href="${l.href}"${/^https?:/.test(l.href) ? ' rel="noopener"' : ''}>${esc(l.label)}${/^https?:/.test(l.href) ? ' ↗' : ' →'}</a>`).join('')

const head = (kicker, h1, lede) => html`
<div class="wrap page-head">
  <p class="kicker">${esc(kicker)}</p>
  <h1>${esc(h1)}</h1>
  ${lede ? `<p class="lede">${md(lede)}</p>` : ''}
</div>`

const mailto = (subject) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`

const contactOptionCards = () => html`
<div class="contact-options">
  ${contactOptions.map((o) => `<article class="contact-option"><h3><a href="${mailto(o.subject)}">${esc(o.title)} ↗</a></h3><p>${esc(o.text)}</p></article>`).join('')}
</div>`

const pageInvite = ({ label, subject = 'General inquiry', href }) => {
  const dest = href || mailto(subject)
  const mark = href ? '→' : '↗'
  return html`
<section class="block invite">
  <div class="wrap"><p class="invite-line"><span class="invite-label">Contact</span><a href="${dest}">${esc(label)} ${mark}</a></p></div>
</section>`
}

const block = (title, more, inner, id = '') => html`
<section class="block"${id ? ` id="${id}"` : ''}>
  <div class="wrap">
    <div class="block-head"><h2>${esc(title)}</h2>${more ? `<a class="more" href="${more.href}">${esc(more.label)} →</a>` : ''}</div>
    ${inner}
  </div>
</section>`

const rowActions = (arr) => (arr && arr.length ? `<p class="actions">${links(arr)}</p>` : '')

const paperRow = (p, full = false) => html`
<article class="row paper">
  <p class="meta"><span class="chip">${esc(p.status)}</span> ${esc(p.field)}, ${p.year}</p>
  <h3>${esc(full ? p.title : p.short)}</h3>
  <p>${md(full ? p.summary : p.blurb)}</p>
  <p class="actions">${links(p.links)}</p>
</article>`

const postRow = (p) => html`
<article class="row post">
  <time datetime="${p.date}">${shortDate(p.date)}</time>
  <div>
    <h3><a href="/writing/${p.slug}/">${esc(p.title)}</a></h3>
    <p>${esc(p.deck)}</p>
  </div>
</article>`

const projectCard = (p) => html`
<article class="card" id="${p.slug}">
  ${p.image ? `<img src="${p.image}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" loading="lazy">` : ''}
  <div class="card-body">
    <p class="meta"><span class="chip">${esc(p.status)}</span> ${esc(p.kind)}, ${esc(p.year)}</p>
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.summary)}</p>
    ${rowActions(p.links)}
  </div>
</article>`

const talkRow = (t) => html`
<article class="row talk">
  <time datetime="${t.date}">${esc(t.when)}</time>
  <div>
    <p class="meta">${t.status ? `<span class="chip">${esc(t.status)}</span> ` : ''}${esc(t.event)}</p>
    <h3>${esc(t.title)}</h3>
    <p class="meta">${esc(t.place)}</p>
    <p>${esc(t.note)}</p>
    ${t.photos?.length ? `<figure class="talk-photos">
      <div>${t.photos.map(photo => `<a href="${esc(photo.src)}"><img src="${esc(photo.src)}" alt="${esc(photo.alt)}" width="${photo.width}" height="${photo.height}" loading="lazy"></a>`).join('')}</div>
      <figcaption class="meta">Parker Fawcett at the ${esc(t.event)}, ${esc(t.when)}</figcaption>
    </figure>` : ''}
    ${rowActions(t.links)}
  </div>
</article>`

const mediaRow = (m) => html`
<article class="row media-row">
  <time datetime="${m.date}">${longDate(m.date)}</time>
  <div>
    <p class="meta">${esc(m.outlet)}</p>
    <h3><a href="${m.href}" rel="noopener">${esc(m.title)} ↗</a></h3>
    <p>${esc(m.note)}</p>
  </div>
</article>`

const caseStudy = (c) => html`
<article class="case" id="${c.id}">
  <p class="meta"><span class="chip">${esc(c.context)}</span> ${esc(c.when)}</p>
  <h2>${esc(c.title)}</h2>
  <dl>
    <dt>Problem</dt><dd>${esc(c.problem)}</dd>
    <dt>Approach</dt><dd>${esc(c.approach)}</dd>
    <dt>Outcome</dt><dd>${esc(c.outcome)}</dd>
  </dl>
  <ul class="tags">${c.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
</article>`

const serviceRow = (s) => html`
<article class="row">
  <p class="meta"><span class="chip">${esc(s.status)}</span> ${esc(s.when)}</p>
  <h3>${esc(s.role)}, ${esc(s.org)}</h3>
  <p>${esc(s.text)}</p>
  ${rowActions(s.links)}
</article>`

const recognitionTable = html`
<div class="table-wrap">
  <table class="recog">
    <thead><tr><th scope="col">Recognition</th><th scope="col">Year</th><th scope="col">Status</th></tr></thead>
    <tbody>
      ${recognition.map((r) => `<tr><td><span class="recog-area">${esc(r.area)}</span>${esc(r.item)}</td><td>${esc(r.year)}</td><td>${esc(r.status)}</td></tr>`).join('')}
    </tbody>
  </table>
</div>`

const credentialStrip = html`
<section class="creds" aria-label="Credentials">
  <div class="wrap creds-grid">
    ${credentials.map((c) => `<div><p class="cred-label">${esc(c.label)}</p><p class="cred-title">${esc(c.title)}</p><p class="cred-text">${esc(c.text)}</p></div>`).join('')}
  </div>
</section>`

const featuredPaper = (p) => html`
<article class="featured">
  <div class="wrap">
    <p class="meta"><span class="chip">${esc(p.status)}</span> ${esc(p.field)}, ${esc(p.year)}</p>
    <h2 class="featured-title">${esc(p.title)}</h2>
    <p class="featured-by">${esc(p.authors)}</p>
    <p class="lede">${md(p.blurb)}</p>
    <div class="stat-grid">
      ${p.stats.map((s) => `<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}
    </div>
    <div class="prose">
      <p>${md(p.summary)}</p>
      <h2>What the study does</h2>
      <ul>${p.method.map((m) => `<li>${md(m)}</li>`).join('')}</ul>
      <h2>Details</h2>
      <dl class="facts">${p.facts.map((f) => `<div><dt>${esc(f.term)}</dt><dd>${esc(f.text)}</dd></div>`).join('')}</dl>
      <p class="actions">${links(p.links)}</p>
      <h2>Citation</h2>
      <pre class="cite"><code>${esc(p.citation)}</code></pre>
      <h2>BibTeX</h2>
      <pre class="cite cite-code"><code>${esc(p.bibtex)}</code></pre>
    </div>
  </div>
</article>`

// ---------- pages ----------
export function buildPages() {
  const posts = loadPosts()
  const out = []
  const add = (p) => out.push(p)
  const coverage = [...media].sort((a, b) => b.date.localeCompare(a.date))
  const accepted = papers.filter((p) => p.featured)
  const others = papers.filter((p) => !p.featured)

  // Home
  add({
    path: '/',
    lastmod: site.built,
    priority: '1.0',
    html: page({
      path: '/',
      fullTitle: `${site.name} | ${site.tagline}`,
      description: site.description,
      jsonld: [personLd, websiteLd, { '@type': 'ProfilePage', mainEntity: { '@id': personLd['@id'] }, primaryImageOfPage: { '@type': 'ImageObject', contentUrl: personLd.image }, url: site.url + '/', name: site.name }],
      body: html`
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <p class="kicker">AI engineer, researcher and founder</p>
      <h1>${site.name}</h1>
      <p class="hero-lead">I build production AI systems, and I study what it takes to <span class="ink-red">trust</span> software an AI wrote.</p>
      <p class="hero-sub">I am 17. I work in Enterprise Data &amp; AI at <a href="https://www.chghealthcare.com/" rel="noopener">CHG Healthcare</a>, where I build agent infrastructure for teams using coding agents. My independent research on verifying agent rebuilds was accepted to ICSE 2027. I also founded <a href="/projects/#skora">Skora</a>, a college admissions platform.</p>
      <p class="cta"><a class="btn" href="/research/">Read the research</a><a class="btn ghost" href="${site.resumePath}">Résumé (PDF)</a><a class="hero-contact" href="/contact/">Get in touch ↗</a></p>
      <ul class="inline-links">${socials.map((s) => `<li><a href="${s.href}" rel="me noopener">${s.label}</a></li>`)}</ul>
    </div>
    <img class="portrait" src="${personLd.image}" alt="Portrait of Parker Fawcett" width="1000" height="1000" fetchpriority="high">
  </div>
</section>

${credentialStrip}

<section class="tracks">
  <div class="wrap tracks-grid">
    <div><h2>Research</h2><p class="lead-in">Verifying what AI builds.</p><p>One paper accepted at ICSE 2027 and two preprints, on coding-agent verification and on how accuracy metrics hide unstable decisions.</p><p class="actions"><a href="/research/">Read the research →</a></p></div>
    <div><h2>Engineering</h2><p class="lead-in">Agent infrastructure in production.</p><p>A skills platform, a recruiting research pipeline and the validation that keeps both honest, written up as sanitized case studies.</p><p class="actions"><a href="/engineering/">See the engineering →</a></p></div>
    <div><h2>Products</h2><p class="lead-in">Built and run.</p><p>Skora, CatchAndTrade, MyNexusAI, Alvien and a published Roblox game, alongside a self-hosted portfolio of autonomous agent workspaces.</p><p class="actions"><a href="/projects/">See the projects →</a></p></div>
  </div>
</section>

<section class="idea">
  <div class="wrap idea-grid">
    <div>
      <p class="kicker">Selected result</p>
      <h2>A passing test suite is not a correct rebuild.</h2>
      <p>A coding agent can rebuild an app until every test goes green. When one pipeline writes both the spec and the tests, they can share the same blind spot, so green says less than it appears to. My work measures that gap and proposes ways to audit it.</p>
      <p class="actions"><a href="/research/">See the papers →</a></p>
    </div>
    <div class="scorecards">
      <figure class="scorecard">
        <figcaption>A constant-response control on one application</figcaption>
        <ul>
          <li class="pass"><span class="lbl">Visible test files<span class="vh"> passed</span></span><b>20/20</b></li>
          <li class="pass"><span class="lbl">Held-out test files<span class="vh"> passed</span></span><b>12/12</b></li>
          <li class="fail"><span class="lbl">Behavioral checks matched</span><b>0/77</b></li>
        </ul>
        <p class="src"><a href="https://github.com/Parker-Fawcett/rebuild-dossier/tree/main/evidence/baselines/constant-200" rel="noopener">Reproduce the baseline ↗</a></p>
      </figure>
      <figure class="scorecard">
        <figcaption>A stock-picking model, corrected for leakage</figcaption>
        <ul>
          <li class="pass"><span class="lbl">Test AUC<span class="vh"> held steady</span></span><b>0.553 → 0.551</b></li>
          <li class="fail"><span class="lbl">Mean Jaccard overlap</span><b>0.389</b></li>
        </ul>
        <p class="src"><a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7468682" rel="noopener">Earlier version on SSRN ↗</a></p>
      </figure>
    </div>
  </div>
</section>

${block('Research', { href: '/research/', label: 'All research' }, `<div class="rows">${papers.map((p) => paperRow(p)).join('')}</div>`)}
${block('In the press', { href: '/media/', label: 'All coverage' }, `<div class="rows">${coverage.slice(0, 3).map(mediaRow).join('')}</div>`)}
${block('Projects', { href: '/projects/', label: 'All projects' }, `<div class="cards">${projects.slice(0, 4).map(projectCard).join('')}</div>`)}
${block('Speaking', { href: '/speaking/', label: 'All talks' }, `<div class="rows">${[...talks.upcoming, ...talks.past].slice(0, 2).map(talkRow).join('')}</div>`)}
${block('Latest writing', { href: '/writing/', label: 'All writing' }, `<div class="rows">${posts.slice(0, 3).map(postRow).join('')}</div><p class="book">Also in progress: <em>Experience Without Permission</em>, a book on how AI changes the way beginners become experts.</p>`)}

<section class="block contact">
  <div class="wrap contact-grid">
    <h2>Get in touch</h2>
    <p>I'm interested in difficult engineering problems, research collaborations and opportunities to put my work into practice.</p>
    ${contactOptionCards()}
    <p class="cta"><a class="btn" href="${mailto('General inquiry')}">Email me directly</a><a class="btn ghost" href="/press/">Press kit</a></p>
  </div>
</section>`,
    }),
  })

  // About
  add({
    path: '/about/',
    lastmod: site.built,
    priority: '0.8',
    html: page({
      path: '/about/',
      title: 'About',
      description: 'Parker Fawcett is a 17-year-old AI engineer, researcher and founder in Utah. Bio, current work, recognition, experience and how to reach him.',
      jsonld: [personLd, {
        '@type': 'AboutPage', url: site.url + '/about/', name: 'About ' + site.name,
        mainEntity: { '@id': personLd['@id'] },
        primaryImageOfPage: { '@type': 'ImageObject', contentUrl: personLd.image },
      }],
      crumbs: [{ name: 'About', path: '/about/' }],
      body: html`
${head('About', 'About Parker Fawcett')}
<div class="wrap prose-wrap">
  <div class="prose">
    <figure class="press-photo"><img src="${personLd.image}" alt="Portrait of Parker Fawcett" width="160" height="160"></figure>
    ${bios.long.map((p) => `<p>${md(p)}</p>`)}
    <h2>Right now</h2>
    <ul>${now.map((n) => `<li>${md(n)}</li>`)}</ul>
    <h2>Recognition</h2>
    ${recognitionTable}
    <p>Conference acceptance is a research result, not a competition award. Invitations are labeled as invitations until an assignment is completed.</p>
    <h2>Experience</h2>
    <ol class="timeline">${timeline.map((t) => `<li><p class="meta">${esc(t.when)}</p><h3>${esc(t.role)}, ${esc(t.org)}</h3><p>${md(t.text)}</p></li>`)}</ol>
    <h2>Education</h2>
    <p>High school in Utah, class of 2028, with concurrent enrollment at the Jordan Applied Technology Center and Salt Lake Community College.</p>
    <h2>Speaking, service and media</h2>
    <ul class="plain">
      <li><a href="/speaking/">Speaking and academic presentations →</a></li>
      <li><a href="${site.speakerProfile}" rel="me noopener">Sessionize speaker profile ↗</a></li>
      <li><a href="/service/">Professional service →</a></li>
      <li><a href="/media/">Media coverage →</a></li>
      <li><a href="/press/">Press kit →</a></li>
    </ul>
    <h2>Elsewhere</h2>
    <ul class="plain">${socials.map((s) => `<li><a href="${s.href}" rel="me noopener">${s.label} ↗</a></li>`)}<li><a href="${site.resumePath}">Résumé (PDF) →</a></li><li><a href="mailto:${site.email}">${site.email}</a></li></ul>
  </div>
</div>
${pageInvite({ label: 'Get in touch', href: '/contact/' })}`,
    }),
  })

  // Research
  add({
    path: '/research/',
    lastmod: site.built,
    priority: '0.9',
    html: page({
      path: '/research/',
      title: 'Research',
      description: 'Research by Parker Fawcett: a paper accepted to ICSE 2027, an arXiv preprint on agent rebuilds, and a finance preprint under review.',
      image: '/images/og-research.jpg?v=2',
      jsonld: papers
        .filter((p) => p.ld)
        .map((p) => ({
          '@type': 'ScholarlyArticle',
          headline: p.title,
          url: p.ld.url,
          datePublished: p.ld.datePublished,
          creativeWorkStatus: p.status,
          author: { '@type': 'Person', '@id': personLd['@id'], name: personLd.name, url: personLd.url },
          abstract: plain(p.summary),
        })),
      crumbs: [{ name: 'Research', path: '/research/' }],
      body: html`
${head('Research', 'Research', 'One accepted peer-reviewed conference paper and two publicly available preprints. Find my work on ' +
  new Intl.ListFormat('en').format(researchProfiles.map((s) => `[${s.label}](${s.href})`)) + '.')}
${featuredPaper(accepted[0])}
${block('Other publications', null, `<div class="rows">${others.map((p) => paperRow(p, true)).join('')}</div>`)}
${block('What the evaluation found', null, `<div class="prose narrow"><p class="statement">A passing suite can leave the wrong behavior intact.</p>${findings.map((f) => `<p>${md(f)}</p>`).join('')}</div>`)}
${block('Research projects and talks', null, `<div class="prose narrow"><p>Code and tools from the papers, including Rebuild Dossier and Skill-Drift, are on the <a href="/projects/">projects page</a>. Academic presentations, including the ICSE 2027 talk, are on the <a href="/speaking/">speaking page</a>.</p></div>`)}
${block('From the workbench', { href: '/writing/', label: 'All writing' }, `<div class="rows">${posts.map(postRow).join('')}</div>`)}
${pageInvite({ label: 'Collaborate on this research', subject: 'Research collaboration' })}`,
    }),
  })

  // Engineering
  add({
    path: '/engineering/',
    lastmod: site.built,
    priority: '0.8',
    html: page({
      path: '/engineering/',
      title: 'Engineering',
      description: 'Sanitized engineering case studies from Parker Fawcett’s work on agent infrastructure at CHG Healthcare.',
      crumbs: [{ name: 'Engineering', path: '/engineering/' }],
      body: html`
${head('Engineering', 'Engineering', 'Enterprise agent infrastructure, written up as decisions and outcomes. These case studies are sanitized. No internal code, customer data, financial information or confidential architecture appears here.')}
<div class="wrap">
  <p class="notice">${esc(engineeringNote)}</p>
  ${engineering.map(caseStudy).join('')}
</div>
${block('How I work', null, `<div class="prose narrow"><p>The pattern across these projects is the same. Automate the part that is repetitive, then build a check that does not share the automation’s assumptions. When a check and a pipeline disagree, a person decides which one is wrong.</p><p>Metrics come from my working notes and the December 2026 résumé. They are reported here with the scope they were measured in.</p><p class="actions"><a href="${site.resumePath}">Résumé (PDF) →</a></p></div>`)}
${block('Independent projects and products', null, `<div class="prose narrow"><p>Outside CHG, I build independent products and open-source research tools. Skora, CatchAndTrade, Rebuild Dossier, Skill-Drift, Custody and the OpenClaw contributions are on the <a href="/projects/">projects page</a>.</p></div>`)}
${pageInvite({ label: 'Discuss an engineering engagement', subject: 'Engineering or advisory inquiry' })}`,
    }),
  })

  // Projects
  add({
    path: '/projects/',
    lastmod: site.built,
    priority: '0.8',
    html: page({
      path: '/projects/',
      title: 'Projects',
      description: 'Projects by Parker Fawcett: Rebuild Dossier, Skora, Skill-Drift, Custody, an autonomous agent portfolio, CatchAndTrade and the Roblox game Nightmart.',
      crumbs: [{ name: 'Projects', path: '/projects/' }],
      body: html`
${head('Projects', 'Projects', 'Things I built or run, ordered by what matters most and labeled with the current stage. Failed runs and limits are published alongside the results.')}
<div class="wrap"><div class="cards">${projects.filter((p) => !p.standalone).map(projectCard).join('')}</div></div>
${block('Holding company', null, `<div class="rows">${projects.filter((p) => p.standalone).map((p) => `<article class="row"><p class="meta"><span class="chip">${esc(p.status)}</span> ${esc(p.kind)}, ${esc(p.year)}</p><h3>${esc(p.name)}</h3><p>${esc(p.summary)}</p></article>`).join('')}</div>`)}
${block(agentCase.title, null, `<div class="prose narrow"><p>${esc(agentCase.intro)}</p><dl class="facts">${agentCase.parts.map((p) => `<div><dt>${esc(p.term)}</dt><dd>${esc(p.text)}</dd></div>`).join('')}</dl></div>`, 'autonomous-agents-case')}
${block('Open-source contributions', null, `<div class="prose narrow"><p>Three merged fixes to <a href="https://github.com/openclaw/openclaw" rel="noopener">OpenClaw</a>, an open-source agent framework.</p><ul>${contributions.map((c) => `<li><a href="${c.href}" rel="noopener">${esc(c.title)} ↗</a></li>`).join('')}</ul></div>`, 'open-source')}
${block('More on GitHub', { href: 'https://github.com/Parker-Fawcett', label: 'All repositories' }, `<div class="rows">${repos.map((r) => `<article class="row"><h3><a href="${r.href}" rel="noopener">${esc(r.name)} ↗</a></h3><p>${esc(r.text)}</p></article>`).join('')}</div>`)}
${block('Roblox development', null, `<div class="prose narrow"><p>I write Luau for Roblox: server-owned game rules, camera and UI systems, progression and save-data integration. Nightmart is the working example, and I take well-scoped contracts.</p><p class="actions"><a href="/roblox/">Roblox work →</a><a href="/roblox/nightmart/">Nightmart case study →</a></p></div>`)}
${pageInvite({ label: 'Discuss a collaboration', subject: 'Collaboration inquiry' })}`,
    }),
  })

  // Speaking
  add({
    path: '/speaking/',
    images: talks.past.flatMap(t => (t.photos || []).map(photo => site.url + photo.src)),
    lastmod: site.built,
    priority: '0.7',
    html: page({
      path: '/speaking/',
      title: 'Speaking',
      image: talks.past.find(t => t.photos?.length)?.photos[0].src,
      description: 'Talks by Parker Fawcett on verifying AI-generated software and how beginners become experts. Upcoming ICSE 2027, University of Utah and past talks.',
      crumbs: [{ name: 'Speaking', path: '/speaking/' }],
      jsonld: talks.upcoming.map((t) => ({
        '@type': 'Event',
        name: t.event,
        startDate: t.date,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: { '@type': 'Place', name: t.place.split(',').slice(0, 2).join(',') },
        performer: { '@id': `${site.url}/#parker` },
        description: t.note,
      })),
      body: html`
${head('Speaking', 'Speaking', 'Short talks on testing AI-built software and on how AI changes learning. I am happy to talk to meetups, clubs, classes and podcasts.')}
${talks.upcoming.length ? block('Upcoming', null, `<div class="rows">${talks.upcoming.map(talkRow).join('')}</div>`) : ''}
${block('Past', null, `<div class="rows">${talks.past.map(talkRow).join('')}</div>`)}
${block('Topics I can cover', null, `<ul class="topics">${talks.topics.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><p class="actions"><a href="${mailto('Speaking or workshop invitation')}">Invite me to speak or lead a workshop ↗</a><a href="/press/">Bio and photo →</a></p>`)}`,
    }),
  })

  // Professional service
  add({
    path: '/service/',
    lastmod: site.built,
    priority: '0.7',
    html: page({
      path: '/service/',
      title: 'Professional service',
      description: 'Professional service and recognition: MIT Solve solution reviewer, Tsai CITY Mentor Network at Yale, MIT $100K judging invitation and Code Elevation.',
      crumbs: [{ name: 'Service', path: '/service/' }],
      body: html`
${head('Service', 'Professional service', 'Reviewing, mentoring and community work outside my own projects. Each entry states what is confirmed and what is still an invitation.')}
<div class="wrap">
  <div class="rows">${service.map(serviceRow).join('')}</div>
</div>
${block('Recognition', null, `<div class="prose narrow">${recognitionTable}<p>Conference acceptance is listed as a research result. Invitations are not counted as completed service.</p></div>`)}`,
    }),
  })

  // Media
  add({
    path: '/media/',
    lastmod: site.built,
    priority: '0.7',
    html: page({
      path: '/media/',
      title: 'Media',
      description: 'Press coverage of Parker Fawcett’s AI engineering, research and products: University of Utah, Salt Lake Business Journal, TechBuzz News and Silicon Slopes.',
      crumbs: [{ name: 'Media', path: '/media/' }],
      body: html`
${head('Media', 'Media', 'Coverage of the engineering work, the research and the products, newest first.')}
<div class="wrap">
  <p class="notice">${esc(mediaNote)}</p>
  <div class="rows">${coverage.map(mediaRow).join('')}</div>
</div>
${block('For editors', null, `<div class="prose narrow"><p>Bios, a headshot, publication links and interview topics are in the press kit. For interviews, quotes or background comment, email me directly.</p><p class="actions"><a href="${mailto('Media inquiry')}">Media inquiries ↗</a><a href="/press/">Press kit →</a><a href="/research/">Research and citations →</a></p></div>`)}`,
    }),
  })

  // Writing index
  add({
    path: '/writing/',
    lastmod: posts[0].date,
    priority: '0.9',
    html: page({
      path: '/writing/',
      title: 'Writing',
      description: 'Field notes by Parker Fawcett on building software with coding agents and checking whether it works.',
      crumbs: [{ name: 'Writing', path: '/writing/' }],
      jsonld: [{ '@type': 'Blog', name: `${site.name}, Writing`, url: `${site.url}/writing/`, author: { '@type': 'Person', '@id': personLd['@id'], name: personLd.name, url: personLd.url }, blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${site.url}/writing/${p.slug}/`, datePublished: p.date })) }],
      body: html`
${head('Writing', 'Writing', 'Field notes on building software and checking whether it works. Subscribe with the [RSS feed](/feed.xml).')}
<div class="wrap"><div class="rows">${posts.map(postRow).join('')}</div>
<p class="book">In progress: <em>Experience Without Permission</em>, a book on how AI is changing the way beginners become experts.</p>
<p class="book">For papers and preprints, see <a href="/research/">Research</a>. For production case studies, see <a href="/engineering/">Engineering</a>.</p></div>`,
    }),
  })

  // Articles
  posts.forEach((p, i) => {
    const prev = posts[i + 1]
    const next = posts[i - 1]
    const path = `/writing/${p.slug}/`
    add({
      path,
      lastmod: p.date,
      priority: '0.8',
      post: p,
      html: page({
        path,
        title: p.title,
        description: p.description,
        type: 'article',
        published: p.date,
        modified: p.date,
        crumbs: [{ name: 'Writing', path: '/writing/' }, { name: p.title, path }],
        jsonld: [{ '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, mainEntityOfPage: `${site.url}${path}`, image: site.url + site.ogImage, author: { '@type': 'Person', '@id': personLd['@id'], name: personLd.name, url: personLd.url }, publisher: { '@id': `${site.url}/#parker` }, articleSection: p.category }],
        body: html`
<article class="wrap article">
  <header class="article-head">
    <p class="kicker"><a href="/writing/">Writing</a> / ${esc(p.category)}</p>
    <h1>${esc(p.title)}</h1>
    <p class="deck">${esc(p.deck)}</p>
    <p class="byline"><a href="/about/">${site.name}</a> <span>${longDate(p.date)}</span> <span>${p.read} min read</span></p>
  </header>
  <div class="prose article-body">${p.body}</div>
  ${p.sources ? `<aside class="sources prose"><h2>Source material</h2>${p.sources}</aside>` : ''}
  <aside class="author-box">
    <img src="${personLd.image}" alt="" width="64" height="64" loading="lazy">
    <div>
      <p class="author-name">${site.name}</p>
      <p>AI engineer and independent researcher. I study how AI systems fail, publish the results, and build agent infrastructure and products.</p>
      <p class="actions"><a href="/research/">Research →</a><a href="/about/">About →</a><a href="mailto:${site.email}">Reply by email ↗</a></p>
    </div>
  </aside>
  <nav class="pager" aria-label="More writing">
    ${prev ? `<a href="/writing/${prev.slug}/"><span>Previous</span>${esc(prev.title)}</a>` : '<span></span>'}
    ${next ? `<a class="r" href="/writing/${next.slug}/"><span>Next</span>${esc(next.title)}</a>` : '<a class="r" href="/writing/"><span>All posts</span>Back to writing</a>'}
  </nav>
</article>`,
      }),
    })
  })

  // Press
  add({
    path: '/press/',
    lastmod: site.built,
    priority: '0.7',
    html: page({
      path: '/press/',
      title: 'Press kit',
      description: 'Bios, headshot, facts, research abstract and interview topics for Parker Fawcett, a 17-year-old AI engineer, researcher and founder.',
      image: '/images/og-press.jpg?v=2',
      jsonld: [personLd, {
        '@type': 'WebPage', url: site.url + '/press/', about: { '@id': personLd['@id'] },
        primaryImageOfPage: { '@type': 'ImageObject', contentUrl: personLd.image },
      }],
      crumbs: [{ name: 'Press kit', path: '/press/' }],
      body: html`
${head('Press kit', 'Press kit', 'Everything a host, editor or event organizer needs. Copy any bio as written.')}
<div class="wrap prose-wrap">
  <div class="prose">
    <figure class="press-photo"><img src="${personLd.image}" alt="Parker Fawcett" width="240" height="240"><figcaption><a href="${personLd.image}" download="Parker-Fawcett-photo.webp">Download photo ↗</a></figcaption></figure>
    <h2>Short bio</h2>
    <p>${md(bios.short)}</p>
    <h2>Long bio</h2>
    ${bios.long.map((p) => `<p>${md(p)}</p>`)}
    <h2>Facts</h2>
    <dl class="facts">${pressFacts.map((f) => `<div><dt>${esc(f.term)}</dt><dd>${esc(f.text)}</dd></div>`).join('')}</dl>
    <h2>Research abstract</h2>
    <p><strong>${esc(accepted[0].title)}</strong></p>
    <p>${esc(accepted[0].summary)}</p>
    <p class="actions">${links([
      { label: 'Research page with citation and BibTeX', href: '/research/' },
      { label: 'ICSE 2027 SEIP track', href: 'https://conf.researchr.org/track/icse-2027/icse-2027-seip' },
    ])}</p>
    <h2>Speaking topics</h2>
    <ul>${talks.topics.map((t) => `<li>${esc(t)}</li>`)}</ul>
    <h2>Coverage</h2>
    <ul class="plain">${coverage.slice(0, 4).map((m) => `<li><a href="${m.href}" rel="noopener">${esc(m.title)}</a>, ${esc(m.outlet)} ↗</li>`)}</ul>
    <p><a href="/media/">All coverage →</a></p>
    <h2>Verify and contact</h2>
    <ul class="plain">
      <li><a href="/research/">Research and papers →</a></li>
      ${socials.map((s) => `<li><a href="${s.href}" rel="me noopener">${s.label} ↗</a></li>`)}
      <li><a href="${site.resumePath}" download="Parker-Fawcett-resume.pdf">Résumé (PDF) ↗</a></li>
      <li><a href="mailto:${site.email}?subject=Interview%20request">Request an interview ↗</a></li>
    </ul>
  </div>
</div>`,
    }),
  })

  // Contact
  add({
    path: '/contact/',
    lastmod: site.built,
    priority: '0.6',
    html: page({
      path: '/contact/',
      title: 'Contact',
      description: 'Contact Parker Fawcett about engineering roles, paid advisory, research collaborations, speaking, workshops and media inquiries.',
      jsonld: [{ '@type': 'ContactPage', url: `${site.url}/contact/`, name: `Contact ${site.name}`, about: { '@id': `${site.url}/#parker` } }],
      crumbs: [{ name: 'Contact', path: '/contact/' }],
      body: html`
${head('Contact', 'Get in touch', `I'm interested in difficult engineering problems, research collaborations and opportunities to put my work into practice. Email is the fastest way to reach me: [${site.email}](mailto:${site.email}).`)}
<div class="wrap contact-page">
  <p class="contact-note">Each category below opens an email draft with the subject filled in.</p>
  ${contactOptionCards()}
  <p class="contact-more">Background: <a href="/engineering/">Engineering</a>, <a href="/research/">Research</a>, <a href="/speaking/">Speaking</a>, <a href="/media/">Media coverage</a>.</p>
  <p class="cta"><a class="btn" href="${mailto('General inquiry')}">Email me directly</a><a class="btn ghost" href="/press/">Press kit</a></p>
</div>`,
    }),
  })

  // 404
  add({
    path: '/404.html',
    file: '404.html',
    skipSitemap: true,
    html: page({
      path: '/404.html',
      title: 'Page not found',
      description: 'This page does not exist.',
      noindex: true,
      body: html`${head('404', 'Page not found', 'That address does not exist. Try [writing](/writing/), [research](/research/) or the [home page](/).')}`,
    }),
  })

  return { pages: out, posts }
}
