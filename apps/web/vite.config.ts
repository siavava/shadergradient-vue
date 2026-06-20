import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import glsl from 'vite-plugin-glsl'

export default defineConfig({
  resolve: {
    alias: {
      '@siavava/shadergradient-vue': resolve(
        __dirname,
        '../../packages/shadergradient/src/index.ts'
      ),
      '@siavava/shadergradient-vue-ui': resolve(
        __dirname,
        '../../packages/ui/src/index.ts'
      ),
    },
    dedupe: ['three', 'vue', '@tresjs/core', 'pinia'],
  },
  plugins: [vue(), glsl()],
})
