import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// jsdom par défaut : les tests de logique métier (Node pur) tournent sans souci sous
// jsdom, et les tests de composants React (.test.tsx) y trouvent `document` / `window`.
// (Vitest 4 a retiré `environmentMatchGlobs` ; un environnement global est le plus robuste.)
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['tests/setup.ts'],
  },
});
