import { site, nav, footerNav, socials, researchProfiles, media } from '../content/data.mjs'
import { esc, html } from './util.mjs'

const FONTS =
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&display=swap'

export const usesPortrait = (path) => ['/', '/about/', '/press/'].includes(path)

export function page({ path, title, fullTitle, description, type = 'website', image, imageAlt, jsonld = [], crumbs = [], body, noindex = false, published, modified }) {
  const url = site.url + path
  const t = fullTitle || `${title} | ${site.name}`
  const portrait = usesPortrait(path)
  const img = portrait ? personLd.image : site.url + (image || site.ogImage)
  const alt = portrait ? 'Portrait of ' + site.name : imageAlt
  const graph = [...jsonld]
  const author = { '@id': personLd['@id'], '@type': 'Person', name: site.name, url: personLd.url }
  if (!noindex && !graph.some(item => ['ProfilePage', 'AboutPage', 'WebPage', 'ContactPage'].includes(item['@type']))) {
    graph.push({
      '@type': ['/media/', '/research/', '/projects/', '/writing/', '/speaking/'].includes(path) ? 'CollectionPage' : 'WebPage',
      '@id': url + '#page', url, name: t, description, author,
      isPartOf: { '@id': site.url + '/#website', '@type': 'WebSite', name: site.name, url: site.url + '/' },
      ...(path === '/speaking/' && image ? { primaryImageOfPage: { '@type': 'ImageObject', contentUrl: img, about: author } } : {}),
    })
  }
  if (crumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: site.url + c.path,
      })),
    })
  }
  const navLink = n => `<a href="${n.href}"${path.startsWith(n.href) ? ' aria-current="page"' : ''}>${n.label}</a>`
  const ld = graph.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>` : ''
  return html`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#faf9f5" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#121316" media="(prefers-color-scheme: dark)">
<meta property="og:site_name" content="${site.name}">
<meta property="og:type" content="${type}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${esc(img)}">${alt ? `
<meta name="twitter:image:alt" content="${esc(alt)}">
<meta property="og:image:alt" content="${esc(alt)}">` : ''}
${published ? `<meta property="article:published_time" content="${published}">` : ''}
${modified ? `<meta property="article:modified_time" content="${modified}">` : ''}
<meta name="twitter:image" content="${esc(img)}">
<meta name="twitter:card" content="${portrait ? 'summary' : 'summary_large_image'}">
<meta name="msvalidate.01" content="D5E67D9D7148D57948F56FBA31570DD3">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="48x48" href="/icon-48.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="application/rss+xml" title="${site.name}" href="/feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="/site.css?v=folio13">
<link rel="stylesheet" href="${FONTS}" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="${FONTS}"></noscript>
${ld}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="wordmark" href="/" aria-label="${esc(site.name)}, home"><img src="/icon-48.png" srcset="/icon-192.png 2x" width="38" height="38" alt=""><span>${esc(site.name)}</span></a>
    <nav class="desktop-links" aria-label="Main">${footerNav.filter(n => nav.some(item => item.href === n.href) || ['Projects', 'Speaking'].includes(n.label)).map(navLink)}</nav>
    <div class="mobile-links">
      <a href="/research/">Research</a><a href="/contact/">Contact</a>
      <details>
        <summary>Menu</summary>
        <nav aria-label="All sections">${footerNav.map(navLink)}<a href="${site.resumePath}">Résumé (PDF)</a></nav>
      </details>
    </div>
  </div>
</header>
<script>
  const menu = document.querySelector('.mobile-links details')
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-book-action]')
    if (link && Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: 'book_click', action: link.dataset.bookAction })
    }
    if (menu.open && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false
      menu.querySelector('summary').focus()
    }
  })
  document.addEventListener('focusin', event => {
    if (!menu.contains(event.target)) menu.open = false
  })
</script>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap compact-foot">
    <a href="/">© 2026 ${esc(site.name)}</a>
    ${socials.filter(s => ['GitHub', 'LinkedIn', 'Google Scholar', 'ORCID'].includes(s.label)).map(s => `<a href="${s.href}" rel="me noopener">${s.label}</a>`).join('')}
    <a href="/service/">Service</a><a href="/media/">Media</a>
    <a href="/book/">Book</a>
    <a href="/feed.xml">RSS</a>
    <a href="/press/">Press kit</a>
  </div>
</footer>
</body>
</html>
`
}

export const personLd = {
  '@type': 'Person',
  '@id': `${site.url}/#parker`,
  name: site.name,
  url: site.url + '/',
  image: `${site.url}/images/parker.webp?v=2`,
  jobTitle: 'AI Engineer',
  description: site.description,
  identifier: { '@type': 'PropertyValue', propertyID: 'ORCID', value: '0009-0003-9699-7422', url: 'https://orcid.org/0009-0003-9699-7422' },
  worksFor: { '@type': 'Organization', name: 'CHG Healthcare', url: 'https://www.chghealthcare.com/' },
  sameAs: [
    ...socials.filter((s) => ['GitHub', 'LinkedIn', 'YouTube', 'Substack', 'X'].includes(s.label)),
    ...researchProfiles,
    { href: site.speakerProfile },
  ].map((s) => s.href),
  mainEntityOfPage: { '@id': site.url + '/#profile' },
  subjectOf: media.filter((m) => m.profile || ['Herriman Journal', 'Salt Lake Business Journal'].includes(m.outlet)).map((m) => ({
    '@type': 'Article', headline: m.title, url: m.href, datePublished: m.date,
    about: { '@id': `${site.url}/#parker` },
    publisher: { '@type': 'Organization', name: m.outlet },
  })),
  knowsAbout: [
    'Coding agents',
    'AI-generated software verification',
    'Software testing',
    'Enterprise agent infrastructure',
    'Model Context Protocol',
    'Machine-learning evaluation',
    'Quantitative finance',
  ],
}

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: site.url + '/',
  name: site.name,
  publisher: { '@id': `${site.url}/#parker` },
}
