import { defineConfig } from 'vite'

// Relative asset URLs: the same dist/ works at the domain root (Freebuff Sites)
// and under a subpath such as https://user.github.io/repository/ (GitHub Pages).
export default defineConfig({
  base: './',
})
