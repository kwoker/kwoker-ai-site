import { execSync } from 'node:child_process';
import { cloudflare } from '@cloudflare/vite-plugin';
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import viteTsConfigPaths from 'vite-tsconfig-paths';

const siteBirth = '2026-12-07';

/** 真实构建信息：来自 git 与当下时间，注入前端供「此刻」数据展示。 */
function buildInfo() {
  try {
    return {
      committedAt: execSync('git log -1 --format=%cI').toString().trim(),
      commitCount: Number(
        execSync('git rev-list --count HEAD').toString().trim()
      ),
      builtAt: new Date().toISOString(),
      siteBirth,
    };
  } catch {
    return {
      committedAt: '',
      commitCount: 0,
      builtAt: new Date().toISOString(),
      siteBirth,
    };
  }
}

export default defineConfig({
  define: {
    __BUILD_INFO__: JSON.stringify(buildInfo()),
  },
  plugins: [
    tailwindcss(),
    paraglideVitePlugin({
      project: './project.inlang',
      outdir: './src/locale/paraglide',
      emitTsDeclarations: true,
    }),
    viteTsConfigPaths({ projects: ['./tsconfig.json'] }),
    tanstackStart(),
    viteReact(),
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
  ],
});
