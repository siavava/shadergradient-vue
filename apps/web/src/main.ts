import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/lora/400.css'
import '@fontsource/lora/500.css'
import App from './App.vue'
import { router } from './router'
import { vReveal } from './directives/reveal'
import './styles/main.scss'

createApp(App)
  .use(createPinia())
  .use(router)
  .directive('reveal', vReveal)
  .mount('#app')
