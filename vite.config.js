// Vite's settings file. Vite is the tool that runs the dev server
// (`npm run dev`) and builds the final website (`npm run build`).
import { copyFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// HOSTING ON GITHUB PAGES
// GitHub Pages serves the site from a sub-folder named after the repository:
//   https://your-username.github.io/reel-diary/
// `base` tells Vite that folder, so every file link includes it. The deploy
// workflow (.github/workflows/deploy.yml) sets BASE_PATH automatically.
// Locally it's just "/".
const base = process.env.BASE_PATH || '/'

// GitHub Pages only knows about real files. Visiting /shows/miracle directly
// (or refreshing that page) would give GitHub's "404 not found" page, because
// there's no file called shows/miracle. The fix: a copy of index.html named
// 404.html. GitHub serves it for unknown addresses, our app starts, and
// React Router shows the right page.
function spaFallback() {
  return {
    name: 'spa-fallback-404',
    closeBundle() {
      copyFileSync('dist/index.html', 'dist/404.html')
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [
    react(),        // lets Vite understand React's JSX syntax
    tailwindcss(),  // turns Tailwind class names into real CSS
    spaFallback(),  // adds dist/404.html after each build (see above)
  ],
})
