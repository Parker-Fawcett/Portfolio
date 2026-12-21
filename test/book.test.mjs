import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { book } from '../content/book.mjs'
import { site } from '../content/data.mjs'
import { bookPage, signup } from '../lib/book.mjs'
import { buildPages } from '../lib/pages.mjs'

test('public book links use one responder URL and never expose the sheet or editor', () => {
  assert.ok(book.formUrl, 'Set the tested public responder URL before launch')
  const { html } = bookPage()
  assert.equal(html.split('href="' + book.formUrl + '"').length - 1, 2)
  assert.doesNotMatch(html, /\/edit\b|\/spreadsheets\/|\/formResponse|\bisbn\b|"datePublished"|"offers"/i)
  for (const link of ['https://docs.google.com/forms/d/test/edit', 'https://docs.google.com/spreadsheets/d/test', 'https://forms.gle.example.com/test', 'https://docs.google.com/forms/d/e/test/viewform?email=someone']) {
    assert.throws(() => signup(link, 'top'))
  }
})

test('the book has its own page, cover and author identity', () => {
  const { html, images } = bookPage()
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph']
  const entity = graph.find(item => item['@type'] === 'Book')
  assert.equal(entity.name, book.title)
  assert.equal(entity.author['@id'], site.url + '/#parker')
  assert.equal(graph.find(item => item['@type'] === 'WebPage').mainEntity['@id'], entity['@id'])
  assert.deepEqual(images, [entity.image])
  for (const path of [book.cover, book.social]) assert.ok(existsSync('public' + path))
})

test('readers can reach the book from the announcement and all navigation menus', () => {
  const { pages } = buildPages()
  assert.equal(pages.filter(p => p.path === '/book/').length, 1)
  for (const { html } of pages) {
    for (const label of ['Main', 'All sections']) {
      const nav = html.split('aria-label="' + label + '">')[1].split('</nav>')[0]
      assert.match(nav, /href="\/book\/"/)
    }
    assert.match(html.split('<footer')[1], /href="\/book\/"/)
  }
  for (const path of ['/', '/about/', '/press/', '/writing/']) {
    const { html } = pages.find(p => p.path === path)
    assert.match(html.split('<main id="main">')[1].split('</main>')[0], /href="\/book\/"/)
  }
})
