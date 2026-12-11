import assert from 'node:assert/strict'
import { test } from 'node:test'
import worker from './index.js'

const env = {
  ASSETS: {
    fetch: async (url) => new Response(`asset ${new URL(url).pathname}`),
  },
}

const get = (path, accept) => worker.fetch(new Request(`https://slides.example${path}`, { headers: { accept } }), env)

test('serves the deck index for a slide page', async () => {
  const response = await get('/my-talk/5', 'text/html,application/xhtml+xml')
  assert.equal(await response.text(), 'asset /my-talk/')
})

test('does not answer a missing file with the deck index', async () => {
  const response = await get('/my-talk/assets/missing.js', '*/*')
  assert.equal(response.status, 404)
})
