import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

export function listDecks(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(dir, entry.name, 'slides.md')))
    .map((entry) => entry.name)
    .sort()
}

export function resolveDeck(decks, requested) {
  if (requested) {
    if (decks.includes(requested)) {
      return { deck: requested }
    }
    return { error: `No deck named "${requested}".` }
  }
  if (decks.length === 1) {
    return { deck: decks[0] }
  }
  return { error: decks.length ? 'Several decks: name one.' : 'No decks yet.' }
}

function main([command, requested, ...rest]) {
  const decks = listDecks(root)
  const flagFirst = requested?.startsWith('-')
  const { deck, error } = resolveDeck(decks, flagFirst ? undefined : requested)
  if (error) {
    console.error(`${error}\nUsage: pnpm ${command} <deck>\nDecks: ${decks.join(', ') || '(none)'}`)
    process.exit(1)
  }
  const args = flagFirst ? [requested, ...rest] : rest
  const { status } = spawnSync('pnpm', ['--filter', deck, command, ...args], { cwd: root, stdio: 'inherit' })
  process.exit(status ?? 1)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2))
}
