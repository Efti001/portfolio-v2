import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import process from 'node:process'


// https://vite.dev/config/
// Vercel serves from the domain root; GitHub Pages serves from /portfolio-v2/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.VERCEL ? '/' : '/portfolio-v2/',
})
