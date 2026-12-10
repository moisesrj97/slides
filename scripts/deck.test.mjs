import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { listDecks, resolveDeck } from './deck.mjs'

test('lists only folders that contain slides.md', () => {
  const dir = mkdtempSync(join(tmpdir(), 'decks-'))
  for (const name of ['b-deck', 'a-deck', 'scripts']) {
    mkdirSync(join(dir, name))
  }
  writeFileSync(join(dir, 'a-deck', 'slides.md'), '')
  writeFileSync(join(dir, 'b-deck', 'slides.md'), '')

  assert.deepEqual(listDecks(dir), ['a-deck', 'b-deck'])
})

test('uses the named deck', () => {
  assert.deepEqual(resolveDeck(['a', 'b'], 'b'), { deck: 'b' })
})

test('rejects an unknown deck', () => {
  assert.match(resolveDeck(['a'], 'x').error, /No deck named "x"/)
})

test('defaults to the only deck', () => {
  assert.deepEqual(resolveDeck(['a'], undefined), { deck: 'a' })
})

test('asks for a name when there are several decks', () => {
  assert.match(resolveDeck(['a', 'b'], undefined).error, /Several decks/)
})
