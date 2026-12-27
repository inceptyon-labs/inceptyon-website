import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Shows the pages in src/pages at their addresses in the dev server.
// scripts/prerender.js writes the same pages to dist/ for the live site.
const pages = () => ({
  name: 'pages',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      try {
        const path = req.url.split('?')[0]
        if (!/^\/[a-z][a-z/-]*$/.test(path)) return next()
        const { PAGES, renderPage } = await server.ssrLoadModule('/src/entry-server.jsx')
        const page = PAGES.find((candidate) => candidate.path === path)
        if (!page) return next()
        const html = renderPage(page, '<script type="module">import "/src/index.css"</script>')
        res.setHeader('Content-Type', 'text/html')
        res.end(await server.transformIndexHtml(req.url, html))
      } catch (error) {
        next(error)
      }
    })
  },
})

export default defineConfig({
  plugins: [react(), pages()],
  server: {
    port: 3000,
    open: true
  }
})
