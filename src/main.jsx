import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// The live page arrives with its HTML in place (scripts/prerender.js). The dev server's does not.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
