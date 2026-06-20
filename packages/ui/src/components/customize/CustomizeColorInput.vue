<script setup lang="ts">
import { ref } from 'vue'
import { onClickOutside } from '@vueuse/core'
import ColorWheel from './ColorWheel.vue'
import { isValidHex } from '../../composables/color'

defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const open = ref(false)
const popover = ref<HTMLDivElement | null>(null)
onClickOutside(popover, () => (open.value = false))

function onHex(e: Event): void {
  const v = (e.target as HTMLInputElement).value.trim()
  if (isValidHex(v)) emit('update:modelValue', v)
}
</script>

<template>
  <div class="color">
    <div class="anchor">
      <button
        type="button"
        class="swatch"
        :style="{ background: modelValue }"
        @click="open = !open"
      />
      <div v-if="open" ref="popover" class="popover">
        <ColorWheel
          :model-value="modelValue"
          @update:model-value="(v: string) => emit('update:modelValue', v)"
        />
      </div>
    </div>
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

.anchor {
  position: relative;
  flex: 1;
}

.swatch {
  width: 100%;
  height: 28px;
  border-radius: 5px;
  cursor: pointer;
}

.popover {
  position: absolute;
  bottom: calc(100% + 12px);
  left: 0;
  z-index: 100;
  padding: 16px;
  background: #fff;
  border-radius: 8px;
  filter: drop-shadow(0 4px 16px rgba(0, 0, 0, 0.25));

  &::after {
    content: '';
    position: absolute;
    bottom: -6px;
    left: 24px;
    width: 12px;
    height: 12px;
    background: #fff;
    transform: rotate(45deg);
  }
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
