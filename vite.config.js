// Vite para un sitio de varias páginas (perfil PR.DEV Vite + Supabase + GitHub Pages).
import { readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { defineConfig, loadEnv } from 'vite';

// Carpetas donde nunca hay páginas publicables.
const SKIP_DIRS = new Set([
  'node_modules',
  'dist',
  'src',
  'public',
  'supabase',
  'docs',
  'deploy',
  'scripts',
]);

// Busca todos los .html del proyecto: una página nueva se publica sin tocar este archivo.
function findPages(dir, root = dir) {
  const pages = {};
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || SKIP_DIRS.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      Object.assign(pages, findPages(path, root));
    } else if (entry.name.endsWith('.html')) {
      const name = relative(root, path)
        .replace(/\.html$/, '')
        .replaceAll('\\', '/');
      pages[name] = path;
    }
  }
  return pages;
}

export default defineConfig(({ mode }) => {
  // BASE_PATH sale del .env local o del workflow de despliegue. Debe empezar y terminar en "/".
  const env = loadEnv(mode, process.cwd(), '');
  const base = process.env.BASE_PATH || env.BASE_PATH || '/';

  return {
    base,
    // mpa: una página que no existe da 404, no una recarga sin fin del index.
    appType: 'mpa',
    build: {
      rollupOptions: { input: findPages(process.cwd()) },
    },
  };
});
