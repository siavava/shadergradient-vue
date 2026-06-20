<script setup lang="ts">
import { reactive } from 'vue'
import {
  ShaderGradientCanvas,
  ShaderGradient,
  presets,
} from '@shadergradient/vue'

const state = reactive({ ...presets.universe!.props })

function randInt(): number {
  return Math.floor(Math.random() * 255)
}
function hex(): string {
  return (
    '#' +
    [randInt(), randInt(), randInt()]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
  )
}
function randomize(): void {
  state.color1 = hex()
  state.color2 = hex()
  state.color3 = hex()
}
</script>

<template>
  <div class="cards">
    <div class="card big">
      <ShaderGradientCanvas
        env-base-path="/hdr/"
        :pixel-density="1"
        :fov="45"
        :lazy-load="true"
      >
        <ShaderGradient v-bind="state" />
      </ShaderGradientCanvas>
      <span class="hex"
        >{{ state.color1 }} · {{ state.color2 }} · {{ state.color3 }}</span
      >
      <button type="button" class="randomize" @click="randomize">
        Randomize
      </button>
    </div>
    <div class="card hover">
      <span class="hint">Hover<br />on me!</span>
      <div class="mini">Hej</div>
    </div>
    <div class="card time">
      <div class="phone">7:00</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  width: 100%;
}

.card {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  background: #161616;
  aspect-ratio: 4 / 3;
}

.big {
  grid-column: span 2;
  aspect-ratio: 16 / 7;

  :deep(canvas) {
    display: block;
  }
}

.hex {
  position: absolute;
  top: 12px;
  left: 14px;
  font-size: 0.62rem;
  color: rgba(255, 255, 255, 0.92);
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
}

.randomize {
  position: absolute;
  right: 14px;
  bottom: 14px;
  padding: 7px 13px;
  border-radius: 999px;
  font-size: 0.72rem;
  color: #fff;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(6px);

  &:hover {
    background: rgba(0, 0, 0, 0.75);
  }
}

.hover {
  display: flex;
  align-items: center;
  justify-content: center;

  .hint {
    position: absolute;
    left: 14px;
    top: 14px;
    font-size: 0.66rem;
    opacity: 0.6;
  }

  .mini {
    width: 66%;
    aspect-ratio: 16 / 10;
    border-radius: 6px;
    background: linear-gradient(135deg, #cfe0ff, #e7d6ff);
    display: flex;
    align-items: center;
    padding: 10px;
    color: #2a2a2a;
    font-weight: 600;
    font-size: 0.9rem;
  }
}

.time {
  display: flex;
  align-items: center;
  justify-content: center;

  .phone {
    width: 42%;
    aspect-ratio: 9 / 19;
    border-radius: 14px;
    background: linear-gradient(160deg, #4cc3ff, #7af0c0);
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding-top: 18px;
    font-size: 0.8rem;
    font-weight: 600;
    color: #fff;
  }
}
</style>
