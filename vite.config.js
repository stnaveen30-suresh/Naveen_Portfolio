import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Set `base` to your repo name when deploying to GitHub Pages, e.g.:
// base: '/naveen-portfolio/',
// Leave as '/' for Vercel / Netlify.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
