<script setup lang="ts">
import {
  ShaderGradientCanvas,
  ShaderGradient,
  presets,
} from '@shadergradient/vue'

const props = presets.mandarin!.props
</script>

<template>
  <div class="window">
    <div class="bar">
      <span class="dot" />
      <span class="dot" />
      <span class="dot" />
    </div>
    <div class="screen">
      <ShaderGradientCanvas
        env-base-path="/hdr/"
        :pixel-density="1"
        :fov="45"
        :lazy-load="true"
      >
        <ShaderGradient v-bind="props" />
      </ShaderGradientCanvas>
      <nav class="nav">
        <span>Home</span>
        <span>About</span>
        <span>Work</span>
        <span>Blog</span>
      </nav>
      <div class="headline">Make<br />your website<br />stand out</div>
      <span class="pill">See more →</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.window {
  width: 100%;
  max-width: 420px;
  border-radius: 12px;
  overflow: hidden;
  background: #2a2a2a;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.55);
}

.bar {
  display: flex;
  gap: 7px;
  padding: 10px 12px;
  background: #d9c7bd;

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.25);
  }
}

.screen {
  position: relative;
  aspect-ratio: 16 / 10;

  :deep(canvas) {
    display: block;
  }
}

.nav {
  position: absolute;
  top: 14px;
  right: 16px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 0.5rem;
  color: rgba(255, 255, 255, 0.85);
}

.headline {
  position: absolute;
  left: 18px;
  bottom: 30px;
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1.12;
  color: #fff;
}

.pill {
  position: absolute;
  right: 16px;
  bottom: 16px;
  font-size: 0.45rem;
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  color: #222;
}
</style>
