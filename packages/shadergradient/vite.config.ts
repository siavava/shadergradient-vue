import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import glsl from 'vite-plugin-glsl'

export default defineConfig({
  resolve: {
    alias: { '@': resolve(__dirname, 'src') },
  },
  plugins: [vue(), glsl()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'ShaderGradientVue',
      fileName: 'shadergradient-vue',
      formats: ['es'],
    },
    rollupOptions: {
      external: [
        'vue',
        'three',
        'three-stdlib',
        'camera-controls',
        'query-string',
        '@tresjs/core',
      ],
    },
  },
})
