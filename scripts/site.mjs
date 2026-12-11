import { spawnSync } from 'node:child_process'
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'
import { listDecks } from './deck.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

export function readHeadmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  return (match && parse(match[1])) || {}
}

export function toDeck(name, headmatter) {
  return {
    name,
    title: headmatter.title ?? name,
    info: headmatter.info ?? '',
    date: headmatter.date ? String(headmatter.date) : '',
    draft: headmatter.draft === true,
  }
}

export function publishedDecks(decks) {
  return decks
    .filter((deck) => !deck.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name))
}

const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])

function formatDate(date) {
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) {
    return date
  }
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(parsed)
}

function renderCard(deck) {
  const date = deck.date ? `<time datetime="${escapeHtml(deck.date)}">${escapeHtml(formatDate(deck.date))}</time>` : ''
  const info = deck.info ? `<p>${escapeHtml(deck.info.trim())}</p>` : ''
  return `<li>
  <a href="/${encodeURIComponent(deck.name)}/">
    <img src="/${encodeURIComponent(deck.name)}/thumbnail.png" alt="" loading="lazy" width="1920" height="1080">
    <div class="meta">${date}<h2>${escapeHtml(deck.title)}</h2>${info}</div>
  </a>
</li>`
}

export function renderIndex(decks) {
  const cards = decks.length ? `<ul>${decks.map(renderCard).join('\n')}</ul>` : '<p class="empty">No decks yet.</p>'
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Slides</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shantell+Sans:wght@400;600&display=swap">
<style>
  :root { --ink: #1c1917; --muted: #57534e; --line: #e7e5e4; --accent: #c2410c; --paper: #fafaf9; }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--paper); color: var(--ink); font: 16px/1.5 'Shantell Sans', system-ui, sans-serif; }
  main { max-width: 72rem; margin: 0 auto; padding: 4rem 1.25rem; }
  header h1 { margin: 0; font-size: clamp(2.25rem, 6vw, 3.5rem); }
  header p { margin: 0.25rem 0 0; color: var(--muted); }
  ul { list-style: none; margin: 3rem 0 0; padding: 0; display: grid; gap: 2rem; grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr)); }
  a { display: block; height: 100%; color: inherit; text-decoration: none; background: #fff; border: 1px solid var(--line); border-radius: 0.75rem; overflow: hidden; transition: transform 0.15s, box-shadow 0.15s; }
  a:hover, a:focus-visible { transform: translateY(-3px) rotate(-0.4deg); box-shadow: 0 10px 24px -12px rgb(28 25 23 / 0.35); }
  a:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
  img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-bottom: 1px solid var(--line); background: var(--line); }
  .meta { padding: 1rem 1.25rem 1.25rem; }
  time { font-size: 0.85rem; color: var(--accent); }
  h2 { margin: 0.15rem 0 0; font-size: 1.3rem; line-height: 1.25; }
  .meta p { margin: 0.5rem 0 0; color: var(--muted); }
  .empty { margin-top: 3rem; color: var(--muted); }
</style>
</head>
<body>
<main>
  <header>
    <h1>Slides</h1>
    <p>Talks and presentations by Moisés.</p>
  </header>
  ${cards}
</main>
</body>
</html>
`
}

function slidev(deck, args) {
  const { status } = spawnSync('pnpm', ['--filter', deck, 'exec', 'slidev', ...args], { cwd: root, stdio: 'inherit' })
  if (status !== 0) {
    console.error(`slidev ${args[0]} failed for ${deck}`)
    process.exit(status ?? 1)
  }
}

function buildDeck(name) {
  const out = join(dist, name)
  slidev(name, ['build', '--base', `/${name}/`, '--out', out])
  // On Workers, _redirects rules win even over existing files, so Slidev's SPA rule would shadow its own assets.
  // worker/index.js does the SPA fallback instead.
  rmSync(join(out, '_redirects'), { force: true })

  const thumbnailDir = mkdtempSync(join(tmpdir(), `${name}-thumbnail-`))
  slidev(name, ['export', '--format', 'png', '--range', '1', '--output', thumbnailDir])
  copyFileSync(join(thumbnailDir, '1.png'), join(out, 'thumbnail.png'))
  rmSync(thumbnailDir, { recursive: true, force: true })
}

function main() {
  const decks = publishedDecks(
    listDecks(root).map((name) => toDeck(name, readHeadmatter(readFileSync(join(root, name, 'slides.md'), 'utf8')))),
  )
  rmSync(dist, { recursive: true, force: true })
  for (const deck of decks) {
    buildDeck(deck.name)
  }
  writeFileSync(join(dist, 'index.html'), renderIndex(decks))
  console.log(`Built ${decks.length} deck(s) into dist/: ${decks.map((deck) => deck.name).join(', ')}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main()
}
