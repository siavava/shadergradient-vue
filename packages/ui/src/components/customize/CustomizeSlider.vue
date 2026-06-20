<script setup lang="ts">
import CustomizeNumberInput from './CustomizeNumberInput.vue'

defineProps<{
  modelValue: number
  min: number
  max: number
  step: number
}>()

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

function onSlide(e: Event): void {
  emit('update:modelValue', Number((e.target as HTMLInputElement).value))
}
</script>

<template>
  <div class="slider">
    <CustomizeNumberInput
      :model-value="modelValue"
      :step="step"
      @update:model-value="(v: number) => emit('update:modelValue', v)"
    />
    <input
      class="range"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :value="modelValue"
      @input="onSlide"
    />
  </div>
</template>

<style scoped lang="scss">
.slider {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
}

.range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 2px;
  background: var(--sg-orange);
  border-radius: 2px;
  outline: none;
  cursor: pointer;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--sg-orange);
    cursor: pointer;
  }

  &::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border: none;
    border-radius: 50%;
    background: var(--sg-orange);
    cursor: pointer;
  }
}
</style>
