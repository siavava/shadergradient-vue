<script setup lang="ts">
import { ref, reactive, computed, watch, onBeforeUnmount } from 'vue'
import { hexToHsv, hsvToHex, type Hsv } from '../../composables/color'

const props = defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const SIZE = 180
const hsv = reactive<Hsv>(hexToHsv(props.modelValue))

watch(
  () => props.modelValue,
  (hex) => {
    const next = hexToHsv(hex)
    if (hsvToHex(hsv) !== hex) Object.assign(hsv, next)
  }
)

function commit(): void {
  emit('update:modelValue', hsvToHex(hsv))
}

const thumb = computed(() => {
  const r = (hsv.s / 100) * (SIZE / 2)
  const rad = (hsv.h * Math.PI) / 180
  return {
    left: `${SIZE / 2 + Math.sin(rad) * r}px`,
    top: `${SIZE / 2 - Math.cos(rad) * r}px`,
  }
})

const hueColor = computed(() => hsvToHex({ h: hsv.h, s: hsv.s, v: 100 }))

const wheel = ref<HTMLDivElement | null>(null)
let dragging: 'wheel' | 'value' | null = null

function pickWheel(e: PointerEvent): void {
  const el = wheel.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const dx = e.clientX - rect.left - SIZE / 2
  const dy = e.clientY - rect.top - SIZE / 2
  let deg = (Math.atan2(dx, -dy) * 180) / Math.PI
  if (deg < 0) deg += 360
  hsv.h = deg
  hsv.s = Math.min(1, Math.hypot(dx, dy) / (SIZE / 2)) * 100
  commit()
}

function pickValue(e: PointerEvent): void {
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  hsv.v = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)) * 100
  commit()
}

function onMove(e: PointerEvent): void {
  if (dragging === 'wheel') pickWheel(e)
  else if (dragging === 'value') pickValue(e)
}
function stop(): void {
  dragging = null
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerup', stop)
}
function start(kind: 'wheel' | 'value', e: PointerEvent): void {
  dragging = kind
  if (kind === 'wheel') pickWheel(e)
  else pickValue(e)
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', stop)
}

onBeforeUnmount(stop)
</script>

<template>
  <div class="picker">
    <div
      ref="wheel"
      class="wheel"
      :style="{ width: `${SIZE}px`, height: `${SIZE}px` }"
      @pointerdown="start('wheel', $event)"
    >
      <div class="thumb" :style="thumb" />
    </div>
    <div
      class="value"
      :style="{ background: `linear-gradient(to right, #000, ${hueColor})` }"
      @pointerdown="start('value', $event)"
    >
      <div class="thumb" :style="{ left: `${hsv.v}%` }" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.picker {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.wheel {
  position: relative;
  border-radius: 50%;
  cursor: crosshair;
  touch-action: none;
  background:
    radial-gradient(circle, #fff 0%, transparent 70%),
    conic-gradient(
      from 0deg,
      hsl(0, 100%, 50%),
      hsl(60, 100%, 50%),
      hsl(120, 100%, 50%),
      hsl(180, 100%, 50%),
      hsl(240, 100%, 50%),
      hsl(300, 100%, 50%),
      hsl(360, 100%, 50%)
    );
}

.value {
  position: relative;
  width: 180px;
  height: 12px;
  border-radius: 999px;
  cursor: pointer;
  touch-action: none;
}

.thumb {
  position: absolute;
  top: 50%;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: transparent;
  border: 2px solid #fff;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
  transform: translate(-50%, -50%);
  pointer-events: none;
}
</style>
