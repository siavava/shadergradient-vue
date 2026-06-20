<script setup lang="ts">
import { ref } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { useGradientStore } from '../../stores/gradient'
import ShapePanel from './panels/ShapePanel.vue'
import ColorsPanel from './panels/ColorsPanel.vue'
import MotionPanel from './panels/MotionPanel.vue'
import ViewPanel from './panels/ViewPanel.vue'

const emit = defineEmits<{ easyView: []; exportCode: [] }>()

const g = useGradientStore()

type Tab = 'shape' | 'colors' | 'motion' | 'view'
const tabs: { id: Tab; label: string }[] = [
  { id: 'shape', label: 'Shape' },
  { id: 'colors', label: 'Colors' },
  { id: 'motion', label: 'Motion' },
  { id: 'view', label: 'View' },
]
const active = ref<Tab>('shape')
const expanded = ref(true)

const bar = ref<HTMLDivElement | null>(null)
onClickOutside(bar, () => (expanded.value = false))

function selectTab(id: Tab): void {
  active.value = id
  expanded.value = true
}

const panels = {
  shape: ShapePanel,
  colors: ColorsPanel,
  motion: MotionPanel,
  view: ViewPanel,
}

function randInt(max: number): number {
  return Math.floor(Math.random() * max)
}
function toHex(n: number): string {
  return n.toString(16).padStart(2, '0')
}
function randomize(): void {
  g.setParam(
    'color1',
    `#${toHex(randInt(255))}${toHex(randInt(255))}${toHex(randInt(255))}`
  )
  g.setParam(
    'color2',
    `#${toHex(randInt(255))}${toHex(randInt(255))}${toHex(randInt(255))}`
  )
  g.setParam(
    'color3',
    `#${toHex(randInt(255))}${toHex(randInt(255))}${toHex(randInt(255))}`
  )
}
function reset(): void {
  g.applyPreset(g.activePreset.value)
}
</script>

<template>
  <div ref="bar" class="bar">
    <div v-show="expanded" class="panel">
      <component :is="panels[active]" />
    </div>
    <div class="toolbar">
      <nav class="tabs">
        <button
          v-for="t in tabs"
          :key="t.id"
          type="button"
          :class="{ on: expanded && active === t.id }"
          @click="selectTab(t.id)"
        >
          {{ t.label }}
        </button>
      </nav>
      <div class="actions">
        <button type="button" title="Reset" @click="reset">
          <svg viewBox="0 0 24 24" width="17" height="17">
            <path
              d="M9 14 4 9l5-5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M4 9h11a5 5 0 0 1 5 5v1"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <button type="button" title="Easy view" @click="emit('easyView')">
          <svg viewBox="0 0 24 24" width="17" height="17">
            <path
              d="M4 9V4h5M20 15v5h-5M15 4h5v5M9 20H4v-5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <button type="button" title="Randomize colors" @click="randomize">
          <svg viewBox="0 0 24 24" width="17" height="17">
            <path
              d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
        </button>
        <a
          class="ic"
          href="https://www.figma.com/community/plugin/1203016883447870818"
          target="_blank"
          rel="noopener"
          title="Figma"
        >
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path
              d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
              fill="currentColor"
              opacity="0.7"
            />
            <path
              d="M9 6h3v6H9a3 3 0 1 1 0-6ZM12 6h0a3 3 0 1 1 0 6M9 12a3 3 0 1 0 3 3v-3H9ZM9 18a3 3 0 1 1 0-6"
              fill="none"
              stroke="currentColor"
              stroke-width="1.4"
            />
          </svg>
        </a>
        <a
          class="ic"
          href="https://www.framer.com/marketplace/plugins/shadergradient/"
          target="_blank"
          rel="noopener"
          title="Framer"
        >
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path
              d="M6 4h12v6h-6l6 6v4l-6-6v6L6 16v-6l6 6V10L6 4Z"
              fill="currentColor"
              opacity="0.85"
            />
          </svg>
        </a>
        <button type="button" title="Export code" @click="emit('exportCode')">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path
              d="m9 8-4 4 4 4M15 8l4 4-4 4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.bar {
  width: 510px;
  max-width: calc(100vw - 32px);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.18);
}

.panel {
  padding: 18px 24px 8px;
}

@media (max-width: 560px) {
  .bar {
    width: 100%;
    max-width: none;
    border-radius: 14px 14px 0 0;
  }

  .panel {
    padding: 14px 16px 6px;
  }

  .tabs {
    gap: 9px;

    button {
      font-size: 0.82rem;
    }
  }

  .actions {
    gap: 9px;
  }

  .toolbar {
    padding: 8px 14px 12px !important;
  }
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 20px 14px;
}

.tabs {
  display: flex;
  gap: 14px;

  button {
    font-size: 0.92rem;
    font-weight: 600;
    color: rgba(255, 67, 10, 0.45);
    transition: color 0.12s ease;

    &.on {
      color: var(--sg-orange);
    }

    &:hover {
      color: var(--sg-orange);
    }
  }
}

.actions {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--sg-orange);

  button,
  .ic {
    display: flex;
    align-items: center;
    color: var(--sg-orange);
    opacity: 0.85;

    &:hover {
      opacity: 1;
    }
  }
}
</style>
