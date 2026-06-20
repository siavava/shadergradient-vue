import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import glsl from 'vite-plugin-glsl'

export default defineConfig({
  resolve: {
    alias: {
      '@shadergradient/vue': resolve(
        __dirname,
        '../../packages/shadergradient/src/index.ts'
      ),
    },
    dedupe: ['three', 'vue', '@tresjs/core'],
  },
  plugins: [vue(), glsl()],
})
