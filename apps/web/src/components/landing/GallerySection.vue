<script setup lang="ts">
import { useRouter } from 'vue-router'
import qs from 'query-string'
import {
  ShaderGradientCanvas,
  ShaderGradient,
  presets,
} from '@shadergradient/vue'

const router = useRouter()
const entries = Object.values(presets)

function open(index: number): void {
  const preset = entries[index]
  if (!preset) return
  const query = qs.stringify(preset.props as Record<string, unknown>, {
    arrayFormat: 'index',
  })
  router.push(`/customize?${query}`)
}
</script>

<template>
  <section class="gallery">
    <div class="grid">
      <button
        v-for="(preset, i) in entries"
        :key="preset.title"
        v-reveal="(i % 3) * 0.08"
        type="button"
        class="tile"
        @click="open(i)"
      >
        <ShaderGradientCanvas
          env-base-path="/hdr/"
          :pixel-density="1"
          :fov="45"
          :lazy-load="true"
        >
          <ShaderGradient v-bind="preset.props" />
        </ShaderGradientCanvas>
        <span class="caption">
          <span class="n">{{ String(i).padStart(2, '0') }}</span>
          {{ preset.title }}
        </span>
      </button>
    </div>
  </section>
</template>

<style scoped lang="scss">
.gallery {
  padding: 90px 24px;
  background: var(--sg-black);
}

.grid {
  max-width: 1180px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.tile {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 6px;
  overflow: hidden;
  background: #1a1a1a;
  display: block;

  :deep(canvas) {
    transition: transform 0.4s ease;
  }

  &:hover :deep(canvas) {
    transform: scale(1.04);
  }
}

.caption {
  position: absolute;
  left: 14px;
  bottom: 12px;
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 0.82rem;
  font-weight: 500;
  color: #fff;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.4);
  opacity: 0;
  transition: opacity 0.2s ease;

  .n {
    opacity: 0.7;
    font-variant-numeric: tabular-nums;
  }
}

.tile:hover .caption {
  opacity: 1;
}

@media (max-width: 820px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
