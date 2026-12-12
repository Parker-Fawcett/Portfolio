import { readFileSync, readdirSync } from 'node:fs'
import { site, icse, papers, findings, projects, contributions, repos, talks, timeline, now, bios, socials, credentials, service, recognition, media, engMetrics, caseStudies, agentPortfolio } from '../content/data.mjs'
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

const block = (title, more, inner, id = '') => html`
<section class="block"${id ? ` id="${id}"` : ''}>
  <div class="wrap">
    <div class="block-head"><h2>${esc(title)}</h2>${more ? `<a class="more" href="${more.href}">${esc(more.label)} →</a>` : ''}</div>
    ${inner}
  </div>
</section>`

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
    ${p.links.length ? `<p class="actions">${links(p.links)}</p>` : ''}
  </div>
</article>`

const talkRow = (t) => html`
<article class="row talk">
  <time datetime="${t.date}">${esc(t.when)}</time>
  <div>
    <h3>${esc(t.title)}</h3>
    <p class="meta">${t.status ? `<span class="chip">${esc(t.status)}</span> ` : ''}${esc(t.event)}. ${esc(t.place)}.</p>
    <p>${esc(t.note)}</p>
    ${t.details ? `<ul class="facts-list">${t.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
    ${t.links ? `<p class="actions">${links(t.links)}</p>` : ''}
  </div>
</article>`

const stats = (arr) => `<ul class="stats">${arr.map((s) => `<li><b>${esc(s.n)}</b><span>${esc(s.l)}</span></li>`).join('')}</ul>`

const mediaRow = (m) => html`
<article class="row media-row">
  <p class="meta"><span class="chip">${esc(m.outlet)}</span> ${esc(m.when)}</p>
  <h3><a href="${m.href}" rel="noopener">${esc(m.title)} ↗</a></h3>
  <p>${esc(m.note)}</p>
</article>`

const recognitionTable = () => html`
<div class="evidence-table"><table>
  <caption>Recognition and service, by type</caption>
  <thead><tr><th scope="col">Item</th><th scope="col">Type</th><th scope="col">Year</th><th scope="col">Status</th></tr></thead>
  <tbody>${recognition.map((r) => `<tr><th scope="row">${esc(r.item)}</th><td>${esc(r.type)}</td><td>${esc(r.year)}</td><td>${esc(r.status)}</td></tr>`).join('')}</tbody>
</table></div>`

const serviceRow = (v) => html`
<article class="row" id="${v.slug}">
  <p class="meta"><span class="chip">${esc(v.org)}</span> ${esc(v.when)}</p>
  <h3>${esc(v.role)}</h3>
  <p class="meta">${esc(v.program)}</p>
  <p>${esc(v.text)}</p>
</article>`

const caseStudy = (c) => html`
<article class="row case" id="${c.slug}">
  <p class="meta"><span class="chip">${esc(c.kind)}</span></p>
  <h3>${esc(c.title)}</h3>
  <p>${esc(c.summary)}</p>
  <dl class="facts">${c.parts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
</article>`

// ---------- pages ----------
export function buildPages() {
  const posts = loadPosts()
  const out = []
  const add = (p) => out.push(p)

  // Home
  add({
    path: '/',
    lastmod: site.built,
    priority: '1.0',
    html: page({
      path: '/',
      fullTitle: `${site.name} | ${site.tagline}`,
      description: site.description,
      jsonld: [personLd, websiteLd, { '@type': 'ProfilePage', mainEntity: { '@id': `${site.url}/#parker` }, url: site.url + '/', name: site.name }],
      body: html`
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <p class="kicker">AI Engineer · Software Engineering Researcher · Founder</p>
      <h1>${site.name}</h1>
      <p class="hero-lead">I build production AI systems and research how to make them reliable.</p>
      <p class="hero-sub">I’m a ${site.age}-year-old AI engineer, independent researcher, and founder building production AI systems and investigating how we can make autonomous software engineering more reliable.</p>
      <p class="hero-sub">I work in Enterprise Data &amp; AI at CHG Healthcare, conduct independent research on AI-generated software verification, and build products at the intersection of artificial intelligence, infrastructure, and entrepreneurship.</p>
      <p class="cta"><a class="btn" href="/research/">Read the research</a><a class="btn ghost" href="${site.resumePath}">Résumé (PDF)</a></p>
      <ul class="inline-links">${socials.map((s) => `<li><a href="${s.href}" rel="me noopener">${s.label}</a></li>`)}</ul>
    </div>
    <img class="portrait" src="/images/parker.webp?v=2" alt="Portrait of Parker Fawcett" width="1000" height="1000" fetchpriority="high">
  </div>
</section>

<section class="creds" aria-label="Selected credentials">
  <div class="wrap">
    <ul class="creds-grid">${credentials.map((c) => `<li><a href="${c.href}"><span class="creds-label">${esc(c.label)}</span><b>${esc(c.big)}</b><span class="creds-sub">${esc(c.sub)}</span></a></li>`).join('')}</ul>
  </div>
</section>

<section class="tracks">
  <div class="wrap tracks-grid">
    <div><h2>Research</h2><p class="lead-in">How AI gets checked.</p><p>One accepted peer-reviewed conference paper and two public preprints, on coding-agent verification and on machine-learning evaluation in finance. Each one reports what failed.</p><p class="actions"><a href="/research/">Read the research →</a></p></div>
    <div><h2>Engineering</h2><p class="lead-in">Agent infrastructure at work.</p><p>A shared skills platform and a recruiting data pipeline at CHG Healthcare, written up as sanitized case studies with the decisions and trade-offs.</p><p class="actions"><a href="/engineering/">See the case studies →</a></p></div>
    <div><h2>Build</h2><p class="lead-in">Products and open source.</p><p>A college admissions platform, a marketplace, agent safety tools, merged fixes to OpenClaw, and a youth coding competition I ran.</p><p class="actions"><a href="/projects/">See the projects →</a></p></div>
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
          <li class="fail"><span class="lbl">Behavioral checks<span class="vh"> failed</span></span><b>0/77</b></li>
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
${block('In the media', { href: '/media/', label: 'All coverage' }, `<div class="rows">${media.slice(0, 3).map(mediaRow).join('')}</div>`)}
${block('Speaking', { href: '/speaking/', label: 'All talks' }, `<div class="rows">${[...talks.upcoming, ...talks.past].map(talkRow).join('')}</div>`)}
${block('Professional service', { href: '/service/', label: 'Service and recognition' }, `<div class="rows">${service.slice(0, 3).map(serviceRow).join('')}</div>`)}
${block('Projects', { href: '/projects/', label: 'All projects' }, `<div class="cards">${projects.filter((p) => p.featured).map(projectCard).join('')}</div>`)}
${block('Latest writing', { href: '/writing/', label: 'All writing' }, `<div class="rows">${posts.map(postRow).join('')}</div><p class="book">Also in progress: <em>Experience Without Permission</em>, a book on how AI changes the way beginners become experts.</p>`)}


<section class="block contact">
  <div class="wrap contact-grid">
    <h2>Get in touch</h2>
    <p>Email is the fastest way to reach me. I welcome replication attempts, technical feedback and invitations to speak or write.</p>
    <p class="cta"><a class="btn" href="mailto:${site.email}">${site.email}</a><a class="btn ghost" href="/press/">Press kit</a></p>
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
      description: 'Parker Fawcett is an AI engineer, software engineering researcher and founder in Utah. Professional biography, timeline, current work and how to reach him.',
      jsonld: [{ ...personLd, '@type': 'Person' }],
      crumbs: [{ name: 'About', path: '/about/' }],
      body: html`
${head('About', 'About Parker Fawcett', bios.short)}
<div class="wrap prose-wrap">
  <div class="prose">
    ${bios.long.map((p) => `<p>${md(p)}</p>`)}
    <h2>Right now</h2>
    <ul>${now.map((n) => `<li>${md(n)}</li>`)}</ul>
    <h2>Experience</h2>
    <ol class="timeline">${timeline.map((t) => `<li><p class="meta">${esc(t.when)}</p><h3>${esc(t.role)}, ${esc(t.org)}</h3><p>${md(t.text)}</p></li>`)}</ol>
    <h2>Education</h2>
    <p>High school in Utah, class of 2028, with concurrent enrollment at the Jordan Applied Technology Center and Salt Lake Community College.</p>
    <h2>Also on this site</h2>
    <ul class="plain"><li><a href="/engineering/">Engineering case studies →</a></li><li><a href="/service/">Professional service and recognition →</a></li><li><a href="/media/">Media coverage →</a></li><li><a href="/press/">Press kit →</a></li></ul>
    <h2>Elsewhere</h2>
    <ul class="plain">${socials.map((s) => `<li><a href="${s.href}" rel="me noopener">${s.label} ↗</a></li>`)}<li><a href="${site.resumePath}">Résumé (PDF) →</a></li><li><a href="mailto:${site.email}">${site.email}</a></li></ul>
  </div>
</div>`,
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
      description: 'Research by Parker Fawcett: a sole-author paper accepted to ICSE 2027 (SEIP) on shared blind spots in agent rebuilds, the earlier Rebuild Dossier arXiv preprint, and a finance paper under review at the Journal of Financial Data Science.',
      image: '/images/og-research.jpg',
      jsonld: papers
        .filter((p) => p.ld)
        .map((p) => ({
          '@type': 'ScholarlyArticle',
          headline: p.title,
          url: p.ld.url,
          ...(p.ld.datePublished ? { datePublished: p.ld.datePublished } : {}),
          author: { '@id': `${site.url}/#parker` },
          abstract: plain(p.summary),
          ...(p.id === 'R.001' ? { isPartOf: { '@type': 'Event', name: 'ICSE 2027, Software Engineering in Practice track', startDate: '2027-04-25', endDate: '2027-05-01', location: { '@type': 'Place', name: icse.place } }, publication: 'Accepted December 11, 2026; to appear' } : {}),
        })),
      crumbs: [{ name: 'Research', path: '/research/' }],
      body: html`
${head('Research', 'Research', 'One accepted peer-reviewed conference paper and two publicly available preprints. The work asks whether a coding agent built the software it was asked to build, and where a standard machine-learning accuracy score hides unstable decisions. Profiles: [ORCID](https://orcid.org/0009-0003-9699-7422) and [Google Scholar](https://scholar.google.com/citations?hl=en&user=y4WhQAIAAAAJ).')}
<section class="wrap accepted" aria-labelledby="icse-h">
  <p class="kicker">Accepted · IEEE/ACM ICSE 2027 · Software Engineering in Practice</p>
  <h2 id="icse-h">${esc(icse.title)}</h2>
  <p class="byline-line">Sole author: Parker Fawcett. Accepted ${icse.accepted}. ${icse.place}, ${icse.dates}.</p>
  ${stats(icse.stats)}
  <p class="src-note">Figures from the track’s acceptance notification, ${icse.accepted}. The paper evaluates 30 frozen rebuilds with independent behavioral verification and a three-step audit. The proceedings link and DOI will be added when they exist.</p>
  <p class="actions"><a href="${icse.site}" rel="noopener">Official conference track ↗</a><a href="https://github.com/Parker-Fawcett/rebuild-dossier" rel="noopener">Code and evidence ↗</a><a href="https://github.com/Parker-Fawcett/rebuild-dossier/tree/main/evidence/baselines/constant-200" rel="noopener">Control results ↗</a><a href="#cite">Cite →</a></p>
</section>
<div class="wrap"><div class="rows">${papers.filter((p) => p.id !== 'R.001').map((p) => paperRow(p, true)).join('')}</div></div>
${block('What the evaluation found', null, `<div class="prose narrow"><p class="statement">A passing suite can leave the wrong behavior intact.</p>${findings.map((f) => `<p>${md(f)}</p>`).join('')}</div>`)}
${block('Cite the accepted paper', null, `<div class="prose narrow"><p class="meta">Accepted December 11, 2026. Pages and DOI are pending.</p><p>${esc(icse.citation)}</p><h3 class="cite-h">BibTeX</h3><pre class="cite"><code>${esc(icse.bibtex)}</code></pre><h3 class="cite-h">How the three papers relate</h3><p>The arXiv preprint is the earlier, not peer-reviewed report on Rebuild Dossier. The ICSE paper is the accepted follow-up, a separate study of 30 frozen rebuilds. The finance paper is unrelated work and remains under review, with an earlier version on SSRN.</p></div>`, 'cite')}
${block('From the workbench', { href: '/writing/', label: 'All writing' }, `<div class="rows">${posts.map(postRow).join('')}</div>`)}`,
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
      description: 'Projects by Parker Fawcett: Rebuild Dossier, Skora Admit, Skill-Drift, Custody, OpenClaw contributions, an autonomous agent portfolio, CatchAndTrade, Code Elevation, Nightmart, MyNexusAI and Alvien.',
      crumbs: [{ name: 'Projects', path: '/projects/' }],
      body: html`
${head('Projects', 'Projects', 'Things I built or run, ordered by importance and labeled with their current stage. Failed runs and limits are published alongside the results.')}
<div class="wrap"><div class="cards">${projects.map(projectCard).join('')}</div></div>
${block('Open-source contributions', null, `<div class="prose narrow"><p>Three merged fixes to <a href="https://github.com/openclaw/openclaw" rel="noopener">OpenClaw</a>, an open-source agent framework.</p><ul>${contributions.map((c) => `<li><a href="${c.href}" rel="noopener">${esc(c.title)} ↗</a></li>`).join('')}</ul></div>`, 'open-source')}
${block('More on GitHub', { href: 'https://github.com/Parker-Fawcett', label: 'All repositories' }, `<div class="rows">${repos.map((r) => `<article class="row"><h3><a href="${r.href}" rel="noopener">${esc(r.name)} ↗</a></h3><p>${esc(r.text)}</p></article>`).join('')}</div>`)}
${block('Roblox development', null, `<div class="prose narrow"><p>I write Luau for Roblox: server-owned game rules, camera and UI systems, progression and save-data integration. Nightmart is the working example, and I take well-scoped contracts.</p><p class="actions"><a href="/roblox/">Roblox work →</a><a href="/roblox/nightmart/">Nightmart case study →</a></p></div>`)}`,
    }),
  })

  // Speaking
  add({
    path: '/speaking/',
    lastmod: site.built,
    priority: '0.7',
    html: page({
      path: '/speaking/',
      title: 'Speaking',
      description: 'Talks by Parker Fawcett on verifying AI-generated software, AI evaluation and how beginners become experts. Upcoming ICSE 2027 presentation in Dublin, past talks and topics for hosts.',
      crumbs: [{ name: 'Speaking', path: '/speaking/' }],
      jsonld: talks.upcoming.map((t) => ({
        '@type': 'Event',
        name: t.event,
        startDate: t.date,
        ...(t.endDate ? { endDate: t.endDate } : {}),
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: { '@type': 'Place', name: t.place },
        performer: { '@id': `${site.url}/#parker` },
        description: t.note,
      })),
      body: html`
${head('Speaking', 'Speaking', 'Conference, university and community talks on testing AI-built software and on how AI changes learning. I am happy to talk to meetups, clubs, classes and podcasts.')}
${talks.upcoming.length ? block('Upcoming', null, `<div class="rows">${talks.upcoming.map(talkRow).join('')}</div>`) : ''}
${block('Past', null, `<div class="rows">${talks.past.map(talkRow).join('')}</div>`)}
${block('Topics I can cover', null, `<ul class="topics">${talks.topics.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><p class="actions"><a href="mailto:${site.email}?subject=Speaking%20request">Invite me to speak ↗</a><a href="/press/">Bio and photo →</a></p>`)}`,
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
      jsonld: [{ '@type': 'Blog', name: `${site.name}, Writing`, url: `${site.url}/writing/`, author: { '@id': `${site.url}/#parker` }, blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${site.url}/writing/${p.slug}/`, datePublished: p.date })) }],
      body: html`
${head('Writing', 'Writing', 'Field notes and essays on building software with agents and checking whether it works. Subscribe with the [RSS feed](/feed.xml).')}
<div class="wrap"><div class="rows">${posts.map(postRow).join('')}</div>
<p class="book">In progress: <em>Experience Without Permission</em>, a book on how AI is changing the way beginners become experts. A sample chapter will be posted when it is ready.</p></div>`,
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
        jsonld: [{ '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, mainEntityOfPage: `${site.url}${path}`, image: site.url + site.ogImage, author: { '@id': `${site.url}/#parker` }, publisher: { '@id': `${site.url}/#parker` }, articleSection: p.category }],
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
    <img src="/images/parker.webp?v=2" alt="" width="64" height="64" loading="lazy">
    <div>
      <p class="author-name">${site.name}</p>
      <p>AI engineer, software engineering researcher and founder. I study how AI systems fail, publish the results, and build products and agent tools.</p>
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
    priority: '0.6',
    html: page({
      path: '/press/',
      title: 'Press kit',
      description: 'Press kit for Parker Fawcett: short and long biographies, research abstract, photo, facts, speaking topics, publication links and contact.',
      image: '/images/og-press.jpg',
      crumbs: [{ name: 'Press kit', path: '/press/' }],
      body: html`
${head('Press kit', 'Press kit', 'Everything a host, editor or event organizer needs. Copy any bio as written.')}
<div class="wrap prose-wrap">
  <div class="prose">
    <figure class="press-photo"><img src="/images/parker.webp?v=2" alt="Parker Fawcett" width="240" height="240"><figcaption><a href="/images/parker.webp?v=2" download="Parker-Fawcett-photo.webp">Download photo ↗</a></figcaption></figure>
    <h2>Short bio</h2>
    <p>${md(bios.short)} ${md(bios.medium)}</p>
    <h2>Long bio</h2>
    ${bios.long.map((p) => `<p>${md(p)}</p>`)}
    <h2>Facts</h2>
    <dl class="facts">
      <div><dt>Current role</dt><dd>AI Engineer, CHG Healthcare, Enterprise Data &amp; AI</dd></div>
      <div><dt>Company</dt><dd>Founder and CEO of Skora Admit, a college admissions platform</dd></div>
      <div><dt>Research</dt><dd>Sole-author paper accepted to ICSE 2027 (Software Engineering in Practice, Dublin, April 25 to May 1, 2027). Earlier Rebuild Dossier preprint on arXiv. Finance paper under review at the Journal of Financial Data Science, earlier version on SSRN.</dd></div>
      <div><dt>Service</dt><dd>Solution reviewer, MIT Solve 2027 Global Challenges. Member, Yale Tsai CITY Mentor Network.</dd></div>
      <div><dt>Coverage</dt><dd>TechBuzz News, Silicon Slopes, Salt Lake Business Journal, Herriman Journal, South Valley Ledger and the University of Utah. See <a href="/media/">Media</a>.</dd></div>
      <div><dt>Book</dt><dd><em>Experience Without Permission</em>, in progress</dd></div>
      <div><dt>Location</dt><dd>Utah</dd></div>
    </dl>
    <h2>Research abstract</h2>
    <p class="meta">${esc(icse.title)}. Accepted to ICSE 2027 SEIP.</p>
    <p>${esc(bios.abstract)}</p>
    <h2>Publication links</h2>
    <ul class="plain">
      <li><a href="${icse.site}" rel="noopener">ICSE 2027 SEIP track (conference) ↗</a></li>
      ${papers.filter((p) => p.id !== 'R.001').map((p) => `<li><a href="${p.links[0].href}" rel="noopener">${esc(p.short)} ↗</a> <span class="meta">${esc(p.status)}</span></li>`)}
      <li><a href="/research/#cite">Citation and BibTeX →</a></li>
    </ul>
    <h2>Interview topics</h2>
    <ul>${talks.topics.map((t) => `<li>${esc(t)}</li>`)}</ul>
    <h2>Verify and contact</h2>
    <ul class="plain">
      <li><a href="/research/">Research and papers →</a></li>
      ${socials.map((s) => `<li><a href="${s.href}" rel="me noopener">${s.label} ↗</a></li>`)}
      <li><a href="${site.resumePath}" download="Parker-Fawcett-resume.pdf">Résumé (PDF) ↗</a></li>
      <li><a href="/media/">Media coverage →</a></li>
      <li><a href="mailto:${site.email}?subject=Interview%20request">Business and interview contact: ${site.email} ↗</a></li>
    </ul>
  </div>
</div>`,
    }),
  })

  // Engineering
  add({
    path: '/engineering/',
    lastmod: site.built,
    priority: '0.9',
    html: page({
      path: '/engineering/',
      title: 'Engineering',
      description: 'Sanitized engineering case studies by Parker Fawcett from CHG Healthcare Enterprise Data & AI and an independent autonomous agent portfolio: architecture decisions, testing, trade-offs and outcomes.',
      crumbs: [{ name: 'Engineering', path: '/engineering/' }],
      body: html`
${head('Engineering', 'Engineering', 'Case studies from my work as an AI engineer in CHG Healthcare’s Enterprise Data & AI team, and from independent agent infrastructure. Each one covers the decision, the trade-off and the result. They are sanitized: no internal code, customer data, financial information or confidential architecture.')}
<section class="wrap" aria-label="Engineering metrics">
  ${stats(engMetrics)}
  <p class="src-note">Internal counts from my December 2026 résumé, rounded where marked with a tilde.</p>
</section>
${block('CHG Healthcare case studies', null, `<div class="rows">${caseStudies.map(caseStudy).join('')}</div>`)}
${block('Autonomous agent portfolio', null, `<article class="row case" id="agent-portfolio"><p class="meta"><span class="chip">Independent experiment</span> Multi-agent orchestration</p><h3>Running 21 agent workspaces on a Raspberry Pi</h3><p>${esc(agentPortfolio.summary)}</p><dl class="facts">${agentPortfolio.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></article>`)}
${block('Related', null, `<div class="prose narrow"><p>The research behind this work is on the <a href="/research/">Research</a> page. Open-source tools and merged upstream contributions are on <a href="/projects/">Projects</a>.</p></div>`)}`,
    }),
  })

  // Professional service
  add({
    path: '/service/',
    lastmod: site.built,
    priority: '0.8',
    html: page({
      path: '/service/',
      title: 'Professional Service & Community',
      description: 'Professional service and community involvement by Parker Fawcett: MIT Solve solution reviewer, Yale Tsai CITY mentor network member, MIT $100K judging invitation and founder of Code Elevation.',
      crumbs: [{ name: 'Professional Service', path: '/service/' }],
      body: html`
${head('Professional service', 'Professional Service & Community', 'Review, mentoring and community roles. These are volunteer and advisory roles, not employment. I am not an MIT or Yale employee, faculty member or researcher.')}
<div class="wrap"><div class="rows">${service.map(serviceRow).join('')}</div></div>
${block('Recognition', null, `${recognitionTable()}<p class="src-note">A conference acceptance is research, not a competition award, and is labeled that way. The MIT $100K entry records an invitation to judge, not completed judging assignments.</p>`, 'recognition')}`,
    }),
  })

  // Media
  add({
    path: '/media/',
    lastmod: site.built,
    priority: '0.8',
    html: page({
      path: '/media/',
      title: 'Media',
      description: 'Independent coverage of Parker Fawcett and his work: University of Utah, Salt Lake Business Journal, Herriman Journal, TechBuzz News, Silicon Slopes and South Valley Ledger.',
      crumbs: [{ name: 'Media', path: '/media/' }],
      jsonld: [{ '@type': 'CollectionPage', name: `${site.name}, Media`, url: `${site.url}/media/`, about: { '@id': `${site.url}/#parker` }, hasPart: media.map((m) => ({ '@type': 'Article', headline: m.title, url: m.href, publisher: { '@type': 'Organization', name: m.outlet } })) }],
      body: html`
${head('Media', 'Media', 'External articles about my work, newest first. Several draw on the same interviews or on each other, so this is coverage, not a count of independent interviews.')}
<div class="wrap"><div class="rows">${media.map(mediaRow).join('')}</div></div>
${block('Press requests', null, `<div class="prose narrow"><p>Photos, biographies and facts are in the <a href="/press/">press kit</a>. Email <a href="mailto:${site.email}?subject=Interview%20request">${site.email}</a> for interviews.</p></div>`)}`,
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
