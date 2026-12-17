import { defineConfig } from 'vite';
import { cpSync } from 'node:fs';

// Game scripts are classic (non-module) scripts, so Vite does not bundle them.
// This plugin copies css/, js/, data/ into dist/ so the build is self-contained.
export default defineConfig({
  base: './', // works under any GitHub repo name
  plugins: [{
    name: 'copy-game-assets',
    closeBundle() {
      for (const d of ['css', 'js', 'data']) cpSync(d, `dist/${d}`, { recursive: true });
    }
  }]
});
