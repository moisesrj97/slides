// Runs only when no static asset matches. Slidev decks are SPAs with history routing,
// so a page reload on /<deck>/5 has to be answered with that deck's index.html.
export default {
  async fetch(request, env) {
    const deck = new URL(request.url).pathname.split('/')[1]
    const isPageLoad = request.headers.get('accept')?.includes('text/html')
    if (!deck || !isPageLoad) {
      return new Response('Not found', { status: 404 })
    }
    return env.ASSETS.fetch(new URL(`/${deck}/`, request.url))
  },
}
