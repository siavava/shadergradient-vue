<script setup lang="ts">
import { ref, computed } from 'vue'
import { useGradientStore } from '../../stores/gradient'

defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

const g = useGradientStore()
const tab = ref<'vue' | 'react' | 'url'>('vue')

const url = computed(
  () => `https://shadergradient.co/customize${g.queryString}`
)

const snippet = computed(() => {
  if (tab.value === 'url') return url.value
  if (tab.value === 'react') {
    return `import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react'

<ShaderGradientCanvas>
  <ShaderGradient control='query' urlString='${url.value}' />
</ShaderGradientCanvas>`
  }
  return `<script setup>
import { ShaderGradientCanvas, ShaderGradient } from '@siavava/shadergradient-vue'
<\/script>

<template>
  <ShaderGradientCanvas>
    <ShaderGradient control="query" url-string="${url.value}" />
  </ShaderGradientCanvas>
</template>`
})

const copied = ref(false)
async function copy(): Promise<void> {
  await navigator.clipboard.writeText(snippet.value)
  copied.value = true
  setTimeout(() => (copied.value = false), 1400)
}
</script>

<template>
  <Transition name="fade">
    <div v-if="open" class="overlay" @click.self="emit('close')">
      <div class="modal">
        <header>
          <span>Export gradient</span>
          <button type="button" class="x" @click="emit('close')">✕</button>
        </header>
        <nav class="tabs">
          <button :class="{ on: tab === 'vue' }" @click="tab = 'vue'">
            Vue
          </button>
          <button :class="{ on: tab === 'react' }" @click="tab = 'react'">
            React
          </button>
          <button :class="{ on: tab === 'url' }" @click="tab = 'url'">
            URL
          </button>
        </nav>
        <pre class="code">{{ snippet }}</pre>
        <button type="button" class="copy" @click="copy">
          {{ copied ? 'Copied!' : 'Copy' }}
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
}

.modal {
  width: 560px;
  max-width: calc(100vw - 32px);
  background: #fff;
  color: #1a1a1a;
  border-radius: 14px;
  padding: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
}

header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 600;
  font-size: 0.96rem;

  .x {
    color: #888;
    font-size: 0.86rem;
  }
}

.tabs {
  display: flex;
  gap: 6px;
  margin: 14px 0 10px;

  button {
    font-size: 0.8rem;
    font-weight: 500;
    padding: 5px 12px;
    border-radius: 6px;
    color: #666;
    background: #f1f1f1;

    &.on {
      color: #fff;
      background: var(--sg-orange);
    }
  }
}

.code {
  font-family: 'SFMono-Regular', Menlo, monospace;
  font-size: 0.74rem;
  line-height: 1.5;
  background: #f6f6f6;
  border-radius: 8px;
  padding: 14px;
  overflow-x: auto;
  white-space: pre;
  color: #1a1a1a;
}

.copy {
  margin-top: 12px;
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  background: var(--sg-orange);
  color: #fff;
  font-weight: 600;
  font-size: 0.84rem;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
