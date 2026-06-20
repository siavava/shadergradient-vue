<script setup lang="ts">
import { computed } from 'vue'
import CustomizeNumberInput from './CustomizeNumberInput.vue'

const props = defineProps<{
  start: number
  end: number
  min: number
  max: number
  step: number
}>()

const emit = defineEmits<{
  'update:start': [value: number]
  'update:end': [value: number]
}>()

const pct = (v: number) => ((v - props.min) / (props.max - props.min)) * 100
const fillStyle = computed(() => ({
  left: `${pct(props.start)}%`,
  width: `${pct(props.end) - pct(props.start)}%`,
}))

function onStart(e: Event): void {
  const v = Math.min(
    Number((e.target as HTMLInputElement).value),
    props.end - props.step
  )
  emit('update:start', v)
}
function onEnd(e: Event): void {
  const v = Math.max(
    Number((e.target as HTMLInputElement).value),
    props.start + props.step
  )
  emit('update:end', v)
}
</script>

<template>
  <div class="range-row">
    <CustomizeNumberInput
      :model-value="start"
      :step="step"
      @update:model-value="(v: number) => emit('update:start', v)"
    />
    <div class="dual">
      <div class="track" />
      <div class="fill" :style="fillStyle" />
      <input
        class="thumb"
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :value="start"
        @input="onStart"
      />
      <input
        class="thumb"
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :value="end"
        @input="onEnd"
      />
    </div>
    <CustomizeNumberInput
      :model-value="end"
      :step="step"
      @update:model-value="(v: number) => emit('update:end', v)"
    />
  </div>
</template>

<style scoped lang="scss">
.range-row {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
}

.dual {
  position: relative;
  flex: 1;
  height: 16px;
}

.track,
.fill {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  height: 8px;
  border-radius: 999px;
}

.track {
  left: 0;
  width: 100%;
  background: rgba(255, 67, 10, 0.2);
}

.fill {
  background: rgba(255, 67, 10, 0.7);
}

.thumb {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 16px;
  margin: 0;
  -webkit-appearance: none;
  appearance: none;
  background: transparent;
  pointer-events: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--sg-orange);
    cursor: pointer;
    pointer-events: auto;
  }

  &::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border: none;
    border-radius: 50%;
    background: var(--sg-orange);
    cursor: pointer;
    pointer-events: auto;
  }
}
</style>
