<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/vue'
import { useGradientStore } from '../../stores/gradient'
import PresetCycler from '../../components/PresetCycler.vue'

const g = useGradientStore()

onMounted(() => {
  if (g.activePreset.value === 0) g.applyPreset(0)
})
</script>

<template>
  <section class="hero">
    <div class="bg">
      <ShaderGradientCanvas
        env-base-path="/hdr/"
        :key="`${g.state.pixelDensity}-${g.state.fov}`"
        :pixel-density="g.state.pixelDensity"
        :fov="g.state.fov"
        :lazy-load="false"
      >
        <ShaderGradient v-bind="g.state" />
      </ShaderGradientCanvas>
    </div>

    <div class="content">
      <div class="cycler">
        <PresetCycler />
      </div>

      <div class="tagline">
        <p class="big">Make your designs alive.</p>
        <p>
          Shadergradient is a new tool to create beautiful, moving gradients.
        </p>
        <p>Available on Figma, Framer, and as React component.</p>
      </div>

      <div class="cta">
        <span class="prompt">Start creating from your favorite tool</span>
        <div class="tools">
          <a
            class="tool"
            href="https://www.framer.com/marketplace/plugins/shadergradient/"
            target="_blank"
            rel="noopener"
            aria-label="Framer"
          >
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                d="M6 4h12v6h-6l6 6v4l-6-6v6L6 16v-6l6 6V10L6 4Z"
                fill="currentColor"
              />
            </svg>
          </a>
          <a
            class="tool"
            href="https://www.figma.com/community/plugin/1203016883447870818"
            target="_blank"
            rel="noopener"
            aria-label="Figma"
          >
            <svg viewBox="0 0 24 24" width="16" height="16">
              <circle cx="12" cy="12" r="3" fill="currentColor" />
              <path
                d="M9 6h3v6H9a3 3 0 1 1 0-6ZM9 12a3 3 0 1 0 3 3v-3H9ZM9 18a3 3 0 1 1 0-6"
                fill="none"
                stroke="currentColor"
                stroke-width="1.4"
              />
            </svg>
          </a>
          <a
            class="tool"
            href="https://github.com/siavava/shadergradient-vue"
            target="_blank"
            rel="noopener"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
                fill="currentColor"
              />
            </svg>
          </a>
          <RouterLink to="/customize" class="try">Try on web →</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.bg {
  position: absolute;
  inset: 0;
}

.content {
  position: relative;
  z-index: 2;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;

  a,
  button {
    pointer-events: auto;
  }
}

.cycler {
  margin-top: 16vh;

  :deep(.arrows button) {
    pointer-events: auto;
  }
}

.tagline {
  margin-top: 26px;
  text-align: center;
  line-height: 1.55;

  p {
    font-size: 0.92rem;
    opacity: 0.95;
  }

  .big {
    margin-bottom: 2px;
  }
}

.cta {
  margin-top: auto;
  margin-bottom: 26px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.prompt {
  font-size: 0.86rem;
  opacity: 0.92;
}

.tools {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(10px);
}

.tool {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  color: #fff;
  background: rgba(255, 255, 255, 0.14);
  transition: background 0.14s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.28);
  }
}

.try {
  height: 40px;
  display: flex;
  align-items: center;
  padding: 0 18px;
  border-radius: 999px;
  font-size: 0.86rem;
  font-weight: 500;
  color: #fff;
  background: rgba(255, 255, 255, 0.2);
  transition: background 0.14s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.32);
  }
}
</style>
