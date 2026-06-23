import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import viteTsConfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'
import netlify from '@netlify/vite-plugin-tanstack-start'

const isNetlify = Boolean(process.env.NETLIFY) || Boolean(process.env.NETLIFY_BUILD_BASE)

const plugins = [
  viteTsConfigPaths({
    projects: ['./tsconfig.json'],
  }),
  tailwindcss(),
  isNetlify ? netlify() : undefined,
  tanstackStart(),
  viteReact(),
].filter(Boolean)

export default defineConfig({
  plugins,
})
