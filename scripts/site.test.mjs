import assert from 'node:assert/strict'
import { test } from 'node:test'
import { publishedDecks, readHeadmatter, renderIndex, toDeck } from './site.mjs'

test('reads the headmatter of the first slide', () => {
  const markdown = '---\ntitle: My talk\ndate: 2026-12-11\ndraft: true\n---\n\n# Hello\n\n---\ntitle: Second\n---\n'
  assert.deepEqual(readHeadmatter(markdown), { title: 'My talk', date: '2026-12-11', draft: true })
})

test('reads no headmatter when the deck has none', () => {
  assert.deepEqual(readHeadmatter('# Hello'), {})
  assert.deepEqual(readHeadmatter('---\n---\n# Hello'), {})
})

test('falls back to the folder name as title', () => {
  assert.deepEqual(toDeck('my-deck', {}), { name: 'my-deck', title: 'my-deck', info: '', date: '', draft: false })
})

test('leaves drafts out and lists the newest first, undated last', () => {
  const decks = [
    toDeck('old', { date: '2025-01-01' }),
    toDeck('undated', {}),
    toDeck('wip', { date: '2027-01-01', draft: true }),
    toDeck('new', { date: '2026-06-01' }),
  ]
  assert.deepEqual(publishedDecks(decks).map((deck) => deck.name), ['new', 'old', 'undated'])
})

test('links each deck with its thumbnail and escapes its text', () => {
  const html = renderIndex([toDeck('talk', { title: 'Tips & <tricks>', info: 'About "AI"', date: '2026-12-11' })])
  assert.match(html, /href="\/talk\/"/)
  assert.match(html, /src="\/talk\/thumbnail.png"/)
  assert.match(html, /Tips &amp; &lt;tricks&gt;/)
  assert.match(html, /About &quot;AI&quot;/)
  assert.match(html, /11 December 2026/)
})

test('says so when there are no decks', () => {
  assert.match(renderIndex([]), /No decks yet/)
})
