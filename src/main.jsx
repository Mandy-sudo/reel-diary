// main.jsx: the starting point of the app.
// It loads global styles and fonts, then tells React to draw <App />
// inside the <div id="root"> in index.html.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'

// Fonts are installed as npm packages ("Fontsource"), so they're served
// from our own site instead of Google's servers. Faster and more private.
import '@fontsource/bebas-neue'           // tall, condensed, all-caps headings
import '@fontsource-variable/inter'       // clean body text

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  // StrictMode: a development helper that warns about common mistakes.
  // It does nothing in the finished website.
  <StrictMode>
    {/* BrowserRouter lets React Router read and change the URL,
        so /browse and /shows/miracle show different pages.
        basename: the sub-folder the site lives in when hosted
        (e.g. "/reel-diary/" on GitHub Pages; "/" locally). Vite provides
        it as import.meta.env.BASE_URL, from `base` in vite.config.js. */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
