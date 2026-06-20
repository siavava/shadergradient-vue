<script setup lang="ts">
defineProps<{ label: string; info?: boolean }>()
</script>

<template>
  <div class="row">
    <div class="label">
      <span>{{ label }}</span>
      <span v-if="info" class="info">&#9432;</span>
    </div>
    <div class="control">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
.row {
  display: flex;
  align-items: center;
  min-height: 40px;
}

.label {
  width: 130px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--sg-orange);

  .info {
    font-size: 0.72rem;
    opacity: 0.6;
  }
}

@media (max-width: 560px) {
  .row {
    min-height: 36px;
  }

  .label {
    width: 96px;
    font-size: 0.78rem;
  }

  .control {
    gap: 8px;
  }
}

.control {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 14px;
}
</style>
