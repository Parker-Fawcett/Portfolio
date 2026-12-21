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
      imageAlt: book.title + ' by ' + site.name + ' — ' + book.subtitle,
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
      <blockquote>“AI can make your output more experienced without making <em>you</em> more experienced.”</blockquote>
      <p class="meta">Chapter 4 · Output Is Not Experience</p>
    </aside>
    <section>
      <h2>Inside the book</h2>
      <p>In her first week, an analyst charts a jump in customer cancellations. Her math is right. Then a reviewer asks whether the company changed what counts as a cancellation. It did. Part of the jump was bookkeeping.</p>
      <p>I ran into my own version of that problem when <a href="/writing/the-do-nothing-app-that-passed-every-test/">a program that did nothing passed all 32 of my test files</a>. I had to go back and ask what I’d actually measured.</p>
      <p>AI lets beginners take on serious work before anyone hires them. But where do you find that reviewer? And who gets left out if the price of a first job is months of unpaid practice?</p>
      <p>I wrote this for beginners and the people who teach and hire them. The field guide includes a one-page proof sheet to show what you decided, where AI helped, what a reviewer changed and whether you could do it again.</p>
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
