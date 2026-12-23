import { announcement, bookPage } from './book.mjs'
import { book } from '../content/book.mjs'
import { experiment, preview } from './experiment.mjs'
import { readFileSync, readdirSync } from 'node:fs'
import {
  site, papers, findings, engineering, projects, agentCase, contributions, repos,
  talks, service, recognition, media, mediaNote, timeline, now, bios, pressFacts, socials, researchProfiles, contactOptions, footerNav,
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

const head = (h1, lede) => html`
<div class="wrap page-head">
  <h1>${esc(h1)}</h1>
  ${lede ? `<p class="lede">${md(lede)}</p>` : ''}
</div>`

const mailto = (subject) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`

// Web display only. Keep the independently downloadable press headshot separate.
const photoCredit = 'Kim Raff for Business Insider'
const portrait = {
  src: '/images/editorial/parker-fawcett-portrait.webp',
  small: '/images/editorial/parker-fawcett-portrait-sm.webp',
  width: 1000, height: 1347, alt: 'Parker Fawcett seated at his desk with a laptop on his knees',
}
const atWork = {
  src: '/images/editorial/parker-fawcett-at-work.webp',
  width: 1363, height: 909, alt: 'Parker Fawcett working at his computer, seen through an open door',
}
const photoLd = photo => ({
  '@type': 'ImageObject', contentUrl: site.url + photo.src, creditText: photoCredit,
  creator: { '@type': 'Person', name: 'Kim Raff' }, width: photo.width, height: photo.height,
  about: { '@id': personLd['@id'] }, caption: photo.alt,
})
const photo = (image, { sizes, lazy = false, priority = false } = {}) => html`
  <img src="${image.src}"${image.small ? ` srcset="${image.small} 580w, ${image.src} 1000w" sizes="${sizes}"` : ''}
    alt="${esc(image.alt)}" width="${image.width}" height="${image.height}"${lazy ? ' loading="lazy"' : ''}${priority ? ' fetchpriority="high"' : ''}>`
const creditedPhoto = (image, options) => html`
  <figure class="editorial-photo">
    ${photo(image, options)}
    <figcaption>${photoCredit}</figcaption>
  </figure>`

const contactHead = (title, subject) => html`
<div class="wrap page-head">
  <h1>${esc(title)}</h1>
  <div class="email-line">
    <a href="${mailto(subject)}">${esc(site.email)}</a>
    <button type="button" hidden aria-live="polite">Copy email</button>
  </div>
</div>
<script>
  const copy = document.querySelector('.email-line button')
  if (navigator.clipboard && navigator.clipboard.writeText) {
    copy.hidden = false
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(copy.previousElementSibling.textContent)
        copy.textContent = 'Copied'
      } catch {
        copy.textContent = 'Select the address to copy'
      }
      setTimeout(() => { copy.textContent = 'Copy email' }, 3000)
    }
  }
</script>`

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

const paperRow = (p) => html`
<article class="row paper">
  <p class="meta"><span class="chip">${esc(p.status)}</span> ${esc(p.field)}, ${p.year}</p>
  <h3>${esc(p.title)}</h3>
  <p>${md(p.blurb)}</p>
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

const projectCard = (p, index) => html`
<article class="card" id="${p.slug}">
  ${p.image ? `<img src="${p.image}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" loading="${index < 2 ? 'eager' : 'lazy'}">` : ''}
  <div class="card-body">
    <p class="meta"><span class="chip">${esc(p.status)}</span> ${esc(p.kind)}, ${esc(p.year)}</p>
    <h2>${esc(p.name)}</h2>
    <p>${esc(p.summary)}</p>
    ${rowActions(p.links)}
  </div>
</article>`

const talkRow = (t) => html`
<article class="row talk" id="talk-${t.date}">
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

const featuredPaper = (p) => html`
<article class="featured" id="icse-2027">
  <div class="wrap">
    <p class="meta"><span class="chip">${esc(p.status)}</span> ${esc(p.field)}, ${esc(p.year)}</p>
    <h2 class="featured-title">${esc(p.title)}</h2>
    <p class="featured-by">${esc(p.authors)} · International Conference on Software Engineering, Software Engineering in Practice track</p>
    <p class="lede">${md(p.blurb)}</p>
    <p class="actions"><a href="/writing/the-do-nothing-app-that-passed-every-test/#experiment">Try the experiment →</a>${links(p.links)}</p>
    <div class="prose">
      <details><summary>Study design and findings</summary>
      <p>${md(p.summary)}</p>
      <ul>${p.method.map((m) => `<li>${md(m)}</li>`).join('')}</ul>
      <h2>Details</h2>
      <dl class="facts">${p.facts.map((f) => `<div><dt>${esc(f.term)}</dt><dd>${esc(f.text)}</dd></div>`).join('')}</dl>
      </details>
      <details><summary>Citation and BibTeX</summary>
      <pre class="cite"><code>${esc(p.citation)}</code></pre>
      <h2>BibTeX</h2>
      <pre class="cite cite-code"><code>${esc(p.bibtex)}</code></pre></details>
    </div>
  </div>
</article>`

// ---------- pages ----------
export function buildPages() {
  const posts = loadPosts()
  const out = []
  const add = (p) => out.push(p)
  const coverage = [...media].sort((a, b) => b.date.localeCompare(a.date))
  const insider = coverage.find(m => m.outlet === 'Business Insider')
  const signatureQuote = "There are two ways to look at it: AI is getting smarter and will take my potential jobs, or it's getting smarter, and I can use it to be more ambitious."
  const quoteEmphasis = "I can use it to be more ambitious."
  const quoteLd = {
    '@type': 'Quotation',
    '@id': site.url + '/#quote',
    url: site.url + '/#quote',
    text: signatureQuote,
    author: { '@id': personLd['@id'] },
    citation: {
      '@type': 'Article', headline: insider.title, url: insider.href,
      datePublished: insider.date, publisher: { '@type': 'Organization', name: insider.outlet },
    },
  }
  const accepted = papers.filter((p) => p.featured)
  const others = papers.filter((p) => !p.featured)

  // Home
  const notes = {
    Engineering: 'CHG Healthcare', Projects: 'Skora & open source',
    Writing: 'Software essays', Service: 'Review & mentoring',
    Media: 'Press coverage', About: 'My background',
    Contact: 'Email me', 'Press kit': 'Bios & headshot',
  }
  const symposium = talks.past.find(t => t.date === '2026-11-19')
  const wide = symposium.photos.find(photo => photo.width > photo.height)
  add({
    path: '/',
    lastmod: site.built,
    priority: '1.0',
    images: [site.url + portrait.src, site.url + atWork.src, site.url + wide.src, site.url + '/images/parker-fawcett-hard-tech-week.webp'],
    html: page({
      path: '/',
      fullTitle: `${site.name} | ${site.tagline}`,
      description: site.description,
      jsonld: [personLd, websiteLd, {
        '@type': 'ProfilePage', '@id': site.url + '/#profile', isPartOf: { '@id': websiteLd['@id'] },
        mainEntity: { '@id': personLd['@id'] }, primaryImageOfPage: photoLd(portrait),
        image: [photoLd(portrait), photoLd(atWork)], url: site.url + '/', name: site.name,
        hasPart: { '@id': quoteLd['@id'] },
      }, quoteLd],
      body: html`
<div class="wrap showcase">
  ${announcement}
  <section class="intro">
    <p class="kicker">AI engineer &amp; researcher <span>Utah</span></p>
    <h1>${esc(site.name.split(' ')[0])} <em>${esc(site.name.split(' ').slice(1).join(' '))}<svg aria-hidden="true" viewBox="0 0 300 21" preserveAspectRatio="none"><path pathLength="1" d="M3 17 Q108 1 205 5 T295 12 Q265 8 224 15"/></svg></em></h1>
    <figure class="editorial-photo intro-photo">
      <a class="portrait-link" href="/about/" aria-label="About Parker Fawcett">${photo(portrait, { sizes: '(max-width: 46rem) 90vw, (max-width: 68rem) 44vw, 480px', priority: true })}</a>
      <figcaption>${photoCredit} <a href="${esc(insider.href)}" rel="noopener">Read the interview ↗</a></figcaption>
    </figure>
    <div class="intro-copy">
      <p>I study how AI tests software. In one experiment, a program that always said “OK” passed all 32 test files. <a href="#replay">See why&nbsp;↓</a></p>
      <p class="intro-credit">I’m 17 and work part-time as an AI engineer at <a href="/engineering/">CHG Healthcare</a>. I founded <a href="/projects/#skora">Skora</a> for college counselors.</p>
      <a class="paper-link" href="/research/#icse-2027">ICSE 2027 <span>Sole-author paper accepted</span></a>

    </div>
  </section>
  <div class="quote-spread" id="quote">
    <figure class="signature-quote">
      <blockquote cite="${esc(insider.href)}">
        <p>“${esc(signatureQuote.slice(0, -quoteEmphasis.length))}<em>${esc(quoteEmphasis)}</em>”</p>
      </blockquote>
      <figcaption>
        <span class="quote-author">— ${esc(site.name)}</span>
        <a class="quote-source" href="${esc(insider.href)}" rel="noopener">Business Insider · <time datetime="${esc(insider.date)}">${longDate(insider.date)}</time> <span aria-hidden="true">↗</span></a>
      </figcaption>
    </figure>
    ${creditedPhoto(atWork, { lazy: true })}
  </div>
  ${preview}
  <nav class="directory" aria-label="Explore the portfolio">
    <div class="photo-links">
      <a href="/research/">
        <div class="photo-frame"><img src="/images/parker-fawcett-hard-tech-week.webp" alt="Parker Fawcett presenting Rebuild Dossier at Utah Hard Tech Week" width="912" height="512"></div>
        <strong>Research</strong><span>Rebuild Dossier at Utah Hard Tech Week</span>
      </a>
      <a href="/speaking/">
        <div class="photo-frame"><img src="${wide.src}" alt="${esc(wide.alt)}" width="${wide.width}" height="${wide.height}"></div>
        <strong>Speaking</strong><span>University of Utah AI Symposium</span>
      </a>
    </div>
    <div class="section-links">
      ${footerNav.filter(n => notes[n.label]).map(n => `<a href="${n.href}">${esc(n.label)}<small>${esc(notes[n.label])}</small></a>`).join('')}
    </div>
  </nav>
  <div class="mentions follow-work">
    <a href="/writing/">More writing</a>
    ${socials.filter(s => ['YouTube'].includes(s.label)).map(s => `<a href="${esc(s.href)}" rel="me noopener">${s.label} ↗</a>`)}
    <a href="${site.resumePath}">Résumé (PDF)</a>
  </div>
  <div class="mentions">
    <a href="/media/">In the press</a>
    ${coverage.filter(m => m.profile).map(m => `<a href="${esc(m.href)}">${esc(m.outlet)} ↗</a>`).join('')}
  </div>
</div>`,
    }),
  })

  add(bookPage())

  // About
  add({
    path: '/about/',
    images: [site.url + portrait.src],
    lastmod: site.built,
    priority: '0.8',
    html: page({
      path: '/about/',
      title: 'About',
      description: 'Parker Fawcett is a 17-year-old AI engineer, researcher and founder in Utah. Bio, current work, recognition, experience and how to reach him.',
      jsonld: [personLd, {
        '@type': 'AboutPage', url: site.url + '/about/', name: 'About ' + site.name,
        mainEntity: { '@id': personLd['@id'] },
        primaryImageOfPage: photoLd(portrait),
      }],
      crumbs: [{ name: 'About', path: '/about/' }],
      body: html`
${head('About Parker Fawcett')}
<div class="wrap prose-wrap">
  <div class="bio-intro">
    ${creditedPhoto(portrait, { sizes: '(max-width: 40rem) 90vw, 380px', priority: true })}
    <div>
      <p>I'm Parker, a high school student in Utah and a part-time AI engineer at <a href="/engineering/">CHG Healthcare</a>.</p>
      <p>I built <a href="/projects/#rebuild-dossier">Rebuild Dossier</a> to help AI agents recreate apps. Then I got curious. How little could a program do and still pass the tests my own tool wrote?</p>
      <p>I made it say “OK” to everything. <a href="/writing/the-do-nothing-app-that-passed-every-test/#experiment">It passed all 32 test files.</a> My <a href="/research/#icse-2027">paper on what those tests missed</a> was accepted to the International Conference on Software Engineering’s practice track.</p>
      <p>I also founded <a href="/projects/#skora">Skora</a>, where I work with college counselors on the tools they use with students.</p>
    </div>
  </div>
  <div class="prose">
    <h2>Right now</h2>
    <ul>${now.map((n) => `<li>${md(n)}</li>`)}</ul>
    <p>I’m writing <a href="/book/"><em>${esc(book.title)}</em></a> about how beginners learn to make good decisions with AI.</p>
    <h2>Experience</h2>
    <p>I told <a href="${esc(insider.href)}" rel="noopener">Business Insider</a> how my summer internship turned into a part-time engineering job while I was still in high school.</p>
    <ol class="timeline">${timeline.map((t) => `<li><p class="meta">${esc(t.when)}</p><h3>${esc(t.role)}, ${esc(t.org)}</h3><p>${md(t.text)}</p></li>`)}</ol>
    <h2>Education</h2>
    <p>High school in Utah, class of 2028, with concurrent enrollment at the Jordan Applied Technology Center and Salt Lake Community College.</p>
    <h2>Outside work</h2>
    <p>I've <a href="/speaking/">spoken at the University of Utah</a>, reviewed applications for MIT Solve and joined the <a href="/service/">Yale Tsai CITY mentor network</a>.</p>
    <p class="actions"><a href="${site.speakerProfile}" rel="me noopener">Sessionize</a><a href="/media/">Coverage</a><a href="/press/">Press kit</a></p>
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
          '@id': p.ld.url,
          headline: p.title,
          url: p.ld.url,
          datePublished: p.ld.datePublished,
          creativeWorkStatus: p.status,
          author: { '@type': 'Person', '@id': personLd['@id'], name: personLd.name, url: personLd.url },
          abstract: plain(p.summary),
        })),
      crumbs: [{ name: 'Research', path: '/research/' }],
      body: html`
${head('Research', 'Find my papers on ' +
  new Intl.ListFormat('en').format(researchProfiles.map((s) => `[${s.label}](${s.href})`)) + '.')}
${featuredPaper(accepted[0])}
${block('Other publications', null, `<div class="rows">${others.map((p) => paperRow(p)).join('')}</div>`)}
${block('What the evaluation found', null, `<div class="prose narrow"><p class="statement">A passing suite can leave the wrong behavior intact.</p>${findings.map((f) => `<p>${md(f)}</p>`).join('')}</div>`)}
${block('Related essays', { href: '/writing/', label: 'All writing' }, `<div class="rows">${posts.map(postRow).join('')}</div>`)}
${pageInvite({ label: 'Collaborate on this research', subject: 'Research collaboration' })}`,
    }),
  })

  // Engineering
  add({
    path: '/engineering/',
    images: [site.url + atWork.src],
    lastmod: site.built,
    priority: '0.8',
    html: page({
      path: '/engineering/',
      title: 'Engineering',
      description: 'Sanitized engineering case studies from Parker Fawcett’s work on agent infrastructure at CHG Healthcare.',
      crumbs: [{ name: 'Engineering', path: '/engineering/' }],
      body: html`
<div class="wrap page-head engineering-lead">
  <div>
    <h1>Engineering</h1>
    <p class="lede">At CHG Healthcare, I build tools for software teams and recruiters. These examples leave out internal code and data.</p>
  </div>
  ${creditedPhoto(atWork)}
</div>
<div class="wrap">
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
    images: projects.filter(p => p.image).map(p => site.url + p.image),
    lastmod: site.built,
    priority: '0.8',
    html: page({
      path: '/projects/',
      title: 'Projects',
      description: 'Projects by Parker Fawcett: Rebuild Dossier, Skora, Skill-Drift, Custody, an autonomous agent portfolio, CatchAndTrade and the Roblox game Nightmart.',
      crumbs: [{ name: 'Projects', path: '/projects/' }],
      body: html`
${head('Projects', 'I build software for college counselors, developer tools and games.')}
<div class="wrap"><div class="cards">${projects.filter((p) => !p.standalone).map(projectCard).join('')}</div></div>
${block('Holding company', null, `<div class="rows">${projects.filter((p) => p.standalone).map((p) => `<article class="row"><p class="meta"><span class="chip">${esc(p.status)}</span> ${esc(p.kind)}, ${esc(p.year)}</p><h3>${esc(p.name)}</h3><p>${esc(p.summary)}</p></article>`).join('')}</div>`)}
${block(agentCase.title, null, `<div class="prose narrow"><p>${esc(agentCase.intro)}</p><dl class="facts">${agentCase.parts.map((p) => `<div><dt>${esc(p.term)}</dt><dd>${esc(p.text)}</dd></div>`).join('')}</dl></div>`, 'autonomous-agents-case')}
${block('Open-source contributions', null, `<div class="prose narrow"><p>Three merged fixes to <a href="https://github.com/openclaw/openclaw" rel="noopener">OpenClaw</a>, an open-source agent framework.</p><ul>${contributions.map((c) => `<li><a href="${c.href}" rel="noopener">${esc(c.title)} ↗</a></li>`).join('')}</ul></div>`, 'open-source')}
${block('More on GitHub', { href: 'https://github.com/Parker-Fawcett', label: 'All repositories' }, `<details class="extra-repos"><summary>Browse ${repos.length} more repositories</summary><div class="rows">${repos.map((r) => `<article class="row"><h3><a href="${r.href}" rel="noopener">${esc(r.name)} ↗</a></h3><p>${esc(r.text)}</p></article>`).join('')}</div></details>`)}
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
      jsonld: [...talks.past.map(t => ({
        '@type': 'CreativeWork',
        '@id': site.url + '/speaking/#talk-' + t.date,
        name: t.title,
        author: { '@type': 'Person', '@id': personLd['@id'], name: site.name, url: personLd.url },
        image: t.photos?.map(photo => site.url + photo.src),
        description: t.note,
      })), ...talks.upcoming.map((t) => ({
        '@type': 'Event',
        name: t.event,
        startDate: t.date,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: { '@type': 'Place', name: t.place.split(',').slice(0, 2).join(',') },
        performer: { '@type': 'Person', '@id': personLd['@id'], name: site.name, url: personLd.url },
        description: t.note,
      }))],
      body: html`
${head('Speaking', 'I speak about testing AI-written software and how beginners learn when AI can write the code.')}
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
${head('Professional service', 'Reviewing applications, mentoring founders and organizing coding competitions.')}
<div class="wrap">
  <div class="rows">${service.map(serviceRow).join('')}</div>
</div>
${block('Recognition', null, `<div class="prose narrow">${recognitionTable}</div>`)}`,
    }),
  })

  // Media
  add({
    path: '/media/',
    images: [site.url + atWork.src, site.url + portrait.src],
    lastmod: site.built,
    priority: '0.7',
    html: page({
      path: '/media/',
      title: 'Media',
      description: 'Coverage of Parker Fawcett’s AI engineering and research from Business Insider, the University of Utah, Salt Lake Business Journal and TechBuzz News.',
      crumbs: [{ name: 'Media', path: '/media/' }],
      body: html`
${head('Media', 'Interviews and reporting on my work. [Press kit](/press/)')}
<div class="wrap">
  <article class="media-feature">
    <figure class="editorial-photo">
      <div class="feature-frames">
        ${photo(atWork)}
        ${photo(portrait, { sizes: '(max-width: 68rem) 30vw, 340px' })}
      </div>
      <figcaption>${photoCredit}</figcaption>
    </figure>
    <p class="kicker">${esc(insider.outlet)} · <time datetime="${insider.date}">${longDate(insider.date)}</time></p>
    <h2><a href="${esc(insider.href)}" rel="noopener">${esc(insider.title)} <span aria-hidden="true">↗</span></a></h2>
    <p>As told to Alice Tecotzky</p>
  </article>
  <p class="notice">${esc(mediaNote)}</p>
  <div class="rows">${coverage.filter(m => m !== insider).map(mediaRow).join('')}</div>
</div>
${block('For editors', null, `<div class="prose narrow"><p>Bios, a headshot, publication links and interview topics are in the press kit. For interviews, quotes or background comment, email me directly.</p><p class="actions"><a href="${mailto('Media inquiry')}">Media inquiries ↗</a><a href="/press/">Press kit →</a><a href="/research/">Research and citations →</a></p></div>`)}`,
    }),
  })

  // Writing index
  add({
    path: '/writing/',
    lastmod: site.built,
    priority: '0.9',
    html: page({
      path: '/writing/',
      title: 'Writing',
      description: 'Field notes by Parker Fawcett on building software with coding agents and checking whether it works.',
      crumbs: [{ name: 'Writing', path: '/writing/' }],
      jsonld: [{ '@type': 'Blog', name: `${site.name}, Writing`, url: `${site.url}/writing/`, author: { '@type': 'Person', '@id': personLd['@id'], name: personLd.name, url: personLd.url }, blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${site.url}/writing/${p.slug}/`, datePublished: p.date })) }],
      body: html`
${head('Writing', 'Essays on software testing and coding agents. [Subscribe via RSS](/feed.xml)')}
<div class="wrap"><div class="rows">${posts.map(postRow).join('')}</div>
<p class="book">My forthcoming book, <a href="/book/"><em>${esc(book.title)}</em></a>, explores how AI is changing the way beginners become experts.</p>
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
  <div class="prose article-body">${p.slug === 'the-do-nothing-app-that-passed-every-test' ? p.body.replace('<h2 id="why">', () => experiment + '<h2 id="why">') : p.body}</div>
  ${p.sources ? `<aside class="sources prose"><h2>Source material</h2>${p.sources}</aside>` : ''}
  <aside class="author-box">
    <img src="${personLd.image}" alt="" width="64" height="64" loading="lazy">
    <div>
      <p class="author-name">${site.name}</p>
      <p>I write about the mistakes I find when I test AI-generated software.</p>
      <p class="actions"><a href="/research/">Research →</a><a href="/feed.xml">Subscribe via RSS →</a><a href="mailto:${site.email}">Reply by email ↗</a></p>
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
    images: [personLd.image],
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
${contactHead('Press kit', 'Interview request')}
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
    <h2 id="book">Forthcoming book</h2>
    <p><a href="/book/"><em>${esc(book.title)}</em></a> by ${esc(site.name)}<br>${esc(book.subtitle)}</p>
    <p>${esc(book.description)}</p>
    <p class="actions"><a href="${book.cover}" download="Experience-Without-Permission.webp">Download cover (WebP) ↓</a><a href="/book/">Book page →</a></p>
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
${contactHead("Get in touch", "General inquiry")}
<div class="wrap contact-page">
  ${contactOptionCards()}
  <p class="cta"><a class="btn ghost" href="/press/">Press kit</a></p>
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
      body: html`${head('Page not found', 'That address does not exist. Try [writing](/writing/), [research](/research/) or the [home page](/).')}`,
    }),
  })

  return { pages: out, posts }
}
