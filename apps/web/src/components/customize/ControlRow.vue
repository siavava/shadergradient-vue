<script setup lang="ts">
defineProps<{ label: string; tip?: string }>()
</script>

<template>
  <div class="row">
    <div class="label">
      <span>{{ label }}</span>
      <span v-if="tip" class="info" tabindex="0">
        <svg viewBox="0 0 24 24" width="13" height="13">
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
          />
          <circle cx="12" cy="8" r="1.1" fill="currentColor" />
          <path
            d="M12 11v6"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
          />
        </svg>
        <span class="tooltip">{{ tip }}</span>
      </span>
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
}

.info {
  position: relative;
  display: inline-flex;
  align-items: center;
  color: var(--sg-orange);
  opacity: 0.55;
  cursor: help;
  outline: none;

  &:hover,
  &:focus-visible {
    opacity: 1;
  }
}

.tooltip {
  position: absolute;
  bottom: calc(100% + 9px);
  left: -10px;
  z-index: 50;
  width: max-content;
  max-width: 180px;
  padding: 9px 12px;
  border-radius: 8px;
  background: var(--sg-orange);
  color: #fff;
  font-size: 0.8rem;
  font-weight: 500;
  line-height: 1.3;
  opacity: 0;
  transform: translateY(4px);
  transition:
    opacity 0.14s ease,
    transform 0.14s ease;
  pointer-events: none;

  &::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 16px;
    width: 11px;
    height: 11px;
    margin-top: -6px;
    background: var(--sg-orange);
    transform: rotate(45deg);
  }
}

.info:hover .tooltip,
.info:focus-visible .tooltip {
  opacity: 1;
  transform: translateY(0);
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
