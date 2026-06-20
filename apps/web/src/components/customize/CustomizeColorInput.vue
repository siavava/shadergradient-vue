<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const picker = ref<HTMLInputElement | null>(null)

function openPicker(): void {
  picker.value?.click()
}

function onPick(e: Event): void {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}

function onHex(e: Event): void {
  const v = (e.target as HTMLInputElement).value.trim()
  if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v)) emit('update:modelValue', v)
}

const safe = () =>
  /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(props.modelValue)
    ? props.modelValue
    : '#000000'
</script>

<template>
  <div class="color">
    <button
      type="button"
      class="swatch"
      :style="{ background: modelValue }"
      @click="openPicker"
    />
    <input
      ref="picker"
      class="native"
      type="color"
      :value="safe()"
      @input="onPick"
    />
    <input class="hex" type="text" :value="modelValue" @change="onHex" />
  </div>
</template>

<style scoped lang="scss">
.color {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}

.swatch {
  flex: 1;
  height: 28px;
  border-radius: 5px;
  cursor: pointer;
}

.native {
  position: absolute;
  width: 0;
  height: 0;
  opacity: 0;
  pointer-events: none;
}

.hex {
  width: 90px;
  height: 28px;
  text-align: center;
  border: none;
  border-radius: 5px;
  background: rgba(255, 67, 10, 0.1);
  color: var(--sg-orange);
  font-size: 0.82rem;
  font-weight: 500;
  outline: none;
}
</style>
