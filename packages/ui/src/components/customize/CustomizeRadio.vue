<script setup lang="ts">
type Option = { value: string; label: string }

defineProps<{
  modelValue: string
  options: Option[]
}>()

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <div class="radio">
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      class="cell"
      :class="{ active: modelValue === opt.value }"
      @click="emit('update:modelValue', opt.value)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<style scoped lang="scss">
.radio {
  display: flex;
  width: 100%;
  gap: 0;
}

.cell {
  flex: 1;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--sg-orange);
  border-radius: 5px;
  background: rgba(255, 67, 10, 0);
  transition: background 0.12s ease;

  &:hover {
    background: rgba(255, 67, 10, 0.06);
  }

  &.active {
    background: rgba(255, 67, 10, 0.1);
  }
}
</style>
