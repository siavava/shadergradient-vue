import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'ShaderGradientVueUi',
      fileName: 'shadergradient-vue-ui',
      formats: ['es'],
    },
    rollupOptions: {
      external: [
        'vue',
        'pinia',
        'query-string',
        '@vueuse/core',
        '@siavava/shadergradient-vue',
      ],
    },
  },
})
