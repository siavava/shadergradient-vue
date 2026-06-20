<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue: number
    step?: number
    spinner?: boolean
    width?: string
  }>(),
  { step: 0.1, spinner: false, width: '56px' }
)

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

const display = computed(() => {
  const v = props.modelValue
  return Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2)))
})

function commit(raw: string): void {
  const n = Number(raw)
  if (!Number.isNaN(n)) emit('update:modelValue', n)
}

function bump(direction: 1 | -1): void {
  emit(
    'update:modelValue',
    Number((props.modelValue + direction * props.step).toFixed(4))
  )
}
</script>

<template>
  <div class="num" :style="{ width }">
    <input
      type="text"
      :value="display"
      inputmode="decimal"
      @change="commit(($event.target as HTMLInputElement).value)"
    />
    <div v-if="spinner" class="spin">
      <button type="button" tabindex="-1" @click="bump(1)">▲</button>
      <button type="button" tabindex="-1" @click="bump(-1)">▼</button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.num {
  display: flex;
  align-items: center;
  height: 28px;
  background: rgba(255, 67, 10, 0.08);
  border-radius: 5px;
  overflow: hidden;
  flex-shrink: 0;

  input {
    width: 100%;
    height: 100%;
    border: none;
    background: transparent;
    color: var(--sg-orange);
    font-size: 0.82rem;
    font-weight: 500;
    text-align: center;
    outline: none;
    padding: 0 4px;
    min-width: 0;
  }
}

.spin {
  display: flex;
  flex-direction: column;
  padding-right: 3px;

  button {
    font-size: 0.42rem;
    line-height: 1;
    color: var(--sg-orange);
    opacity: 0.7;
    padding: 1px;

    &:hover {
      opacity: 1;
    }
  }
}
</style>
