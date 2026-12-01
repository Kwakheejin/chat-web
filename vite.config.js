import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the site at https://kwakheejin.github.io/chat-web/,
// so production builds use that sub-path. `npm run dev` stays at "/".
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/chat-web/' : '/',
  plugins: [react()],
  server: { port: 5173 },
}));
