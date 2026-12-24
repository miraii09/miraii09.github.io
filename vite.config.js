import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the built site work on GitHub Pages, Netlify or any folder.
export default defineConfig({ base: './', plugins: [react()] })
