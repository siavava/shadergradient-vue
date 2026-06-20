<script setup lang="ts">
import { computed } from 'vue'
import { presets } from '@siavava/shadergradient-vue'
import { useGradientStore } from '../stores/gradient'

const g = useGradientStore()
const list = Object.values(presets)

const index = computed(() => g.activePreset.value)
const padded = computed(() => String(index.value).padStart(2, '0'))
const title = computed(() => list[index.value]?.title ?? '')

function step(direction: 1 | -1): void {
  const next = (index.value + direction + list.length) % list.length
  g.applyPreset(next)
}
</script>

<template>
  <div class="cycler">
    <h1 class="name">
      <span class="idx">{{ padded }}</span>
      <span class="title">{{ title }}</span>
    </h1>
    <div class="arrows">
      <button type="button" aria-label="Next preset" @click="step(1)">↓</button>
      <button type="button" aria-label="Previous preset" @click="step(-1)">
        ↑
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.cycler {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  user-select: none;
}

.name {
  display: flex;
  align-items: baseline;
  gap: 22px;
  font-weight: 400;
  font-size: 2.6rem;
  font-family: var(--font-serif);
  color: var(--sg-white);

  .idx {
    font-variant-numeric: tabular-nums;
  }
}

.arrows {
  display: flex;
  gap: 22px;

  button {
    font-size: 1.1rem;
    color: var(--sg-white);
    opacity: 0.85;
    transition: opacity 0.12s ease;

    &:hover {
      opacity: 1;
    }
  }
}
</style>
