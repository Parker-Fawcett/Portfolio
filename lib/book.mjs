import { book } from '../content/book.mjs'
import { site } from '../content/data.mjs'
import { page, personLd, websiteLd } from './layout.mjs'
import { esc, html } from './util.mjs'

const path = '/book/'
const url = site.url + path
const title = esc(book.title)

export const announcement = html`
<a class="book-banner" href="/book/" data-book-action="announcement">
  <span>Forthcoming book</span> <em>${title}</em>
  <strong>Explore the book <span aria-hidden="true">→</span></strong>
</a>`

export function signup(formUrl, placement) {
  if (typeof formUrl !== 'string' || !/^https:\/\/(?:docs\.google\.com\/forms\/d\/(?:e\/)?[\w-]+\/viewform(?:\?usp=[\w-]+)?|forms\.gle\/[\w-]+)$/.test(formUrl)) {
    throw new Error('Use a Google Forms public responder link for the book waitlist.')
  }
  return html`<div class="book-signup">
    <a class="btn" data-book-action="waitlist_${placement}" href="${esc(formUrl)}" rel="noreferrer">Join the waitlist <span aria-hidden="true">↗</span></a>
    <p>Get publication news and occasional book updates by email. Sign up in Google Forms.</p>
  </div>`
}

export function bookPage() {
  const id = url + '#book'
  return {
    path, lastmod: site.built, priority: '0.8', images: [site.url + book.cover],
    html: page({
      path, title: book.title, description: book.description, image: book.social,
      imageAlt: book.title + ' by ' + site.name + ': ' + book.subtitle,
      crumbs: [{ name: book.title, path }],
      jsonld: [
        { '@type': 'Book', '@id': id, url, name: book.title, alternativeHeadline: book.subtitle,
          description: book.description, image: site.url + book.cover, inLanguage: 'en',
          author: { '@type': 'Person', '@id': personLd['@id'], name: site.name, url: personLd.url } },
        { '@type': 'WebPage', '@id': url + '#page', url, name: book.title,
          isPartOf: { '@id': websiteLd['@id'] }, mainEntity: { '@id': id } },
      ],
      body: html`
<article class="wrap book-page">
  <header class="book-hero">
    <div class="book-copy">
      <p class="kicker">Forthcoming book by <a href="/about/">${esc(site.name)}</a></p>
      <h1>Experience<br><em>Without</em> Permission</h1>
      <p class="book-subtitle">${esc(book.subtitle)}</p>
    </div>
    <div class="book-stage">
      <div class="book-volume">
        <img src="${book.cover}" width="1200" height="1800" fetchpriority="high" alt="Cover of ${title}. Two figures made of tiny icons sit across a table.">
      </div>
    </div>
    <div class="book-invite">
      <p>What happens to your first job when AI can already do the work that was supposed to teach you?</p>
      ${signup(book.formUrl, 'top')}
    </div>
  </header>
  <div class="book-story">
    <aside>
      <blockquote>“Permission is getting cheaper. Experience still has to be earned.”</blockquote>
      <p class="meta">Conclusion · The New Bargain</p>
    </aside>
    <section>
      <h2>Inside the book</h2>
      <p>A good first job pays you to be a beginner. You do work that matters to someone. An experienced colleague catches a mistake you couldn’t see. A few weeks later, you catch it yourself.</p>
      <p>AI changes that arrangement in two ways at once. It lets you take on serious work before anyone hires you. It can also do many of the tasks that once gave beginners their first chance to learn on the job.</p>
      <p><em>${title}</em> explores how beginners develop judgment and prove what they’ve learned. It also asks what schools and employers can do to give more people a way in.</p>
      <p>If you’re expected to bring experience to your first job, who can afford to get it?</p>
      <details class="book-contents">
        <summary>Table of contents</summary>
        <p>Prologue · The Job Before the Job</p>
        <ol>${book.chapters.map(chapter => `<li>${esc(chapter)}</li>`)}</ol>
        <p>Conclusion · The New Bargain</p>
        <p>Field guide · Building Experience You Can Defend</p>
        <p>Notes</p>
      </details>
    </section>
  </div>
  <section class="book-close">
    <h2>Hear when the book comes out</h2>
    ${signup(book.formUrl, 'bottom')}
  </section>
</article>`,
    }),
  }
}
