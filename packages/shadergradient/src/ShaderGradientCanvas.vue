<script setup lang="ts">
import {
  ref,
  computed,
  provide,
  onMounted,
  onUnmounted,
  type CSSProperties,
} from 'vue'
import { TresCanvas } from '@tresjs/core'
import {
  ShaderChunk,
  NoToneMapping,
  LinearSRGBColorSpace,
  type WebGLRendererParameters,
} from 'three'
import { shaderGradientCanvasKey } from './internal/context'

const props = withDefaults(
  defineProps<{
    style?: CSSProperties
    pixelDensity?: number
    fov?: number
    pointerEvents?: 'none' | 'auto'
    envBasePath?: string
    lazyLoad?: boolean
    threshold?: number
    rootMargin?: string
    preserveDrawingBuffer?: boolean
    powerPreference?: WebGLPowerPreference
  }>(),
  {
    pixelDensity: 1,
    fov: 45,
    lazyLoad: true,
    threshold: 0.1,
    rootMargin: '0px',
  }
)

provide(shaderGradientCanvasKey, {
  get envBasePath() {
    return props.envBasePath
  },
})

const container = ref<HTMLDivElement | null>(null)
const mounted = ref(false)
const webglSupported = ref(true)
const isInView = ref(!props.lazyLoad)
const visible = computed(() => !props.lazyLoad || isInView.value)
const showCanvas = computed(
  () => mounted.value && webglSupported.value && visible.value
)

let observer: IntersectionObserver | null = null
onMounted(() => {
  mounted.value = true
  webglSupported.value = detectWebGL()
  if (!webglSupported.value) return
  applyShaderChunkFix()
  if (!props.lazyLoad || !container.value) return
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry) isInView.value = entry.isIntersecting
    },
    { threshold: props.threshold, rootMargin: props.rootMargin }
  )
  observer.observe(container.value)
})
onUnmounted(() => observer?.disconnect())

function detectWebGL(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    )
  } catch {
    return false
  }
}

const containerStyle = computed<CSSProperties>(() => ({
  width: '100%',
  height: '100%',
  ...props.style,
}))

const canvasStyle = computed<CSSProperties>(() => ({
  pointerEvents: props.pointerEvents,
}))

const glParams = computed<Partial<WebGLRendererParameters>>(() => ({
  preserveDrawingBuffer: props.preserveDrawingBuffer,
  powerPreference: props.powerPreference,
}))

function applyShaderChunkFix(): void {
  const chunk = ShaderChunk as Record<string, string>
  chunk['uv2_pars_vertex'] = ''
  chunk['uv2_vertex'] = ''
  chunk['uv2_pars_fragment'] = ''
  chunk['encodings_fragment'] = ''
}
</script>

<template>
  <div ref="container" :style="containerStyle">
    <TresCanvas
      v-if="showCanvas"
      :key="`${pixelDensity}-${fov}`"
      :dpr="pixelDensity"
      :tone-mapping="NoToneMapping"
      :output-color-space="LinearSRGBColorSpace"
      :gl="glParams"
      :style="canvasStyle"
    >
      <TresPerspectiveCamera :fov="fov" :position="[0, 0, 5]" />
      <slot />
    </TresCanvas>
    <slot v-else-if="mounted && !webglSupported" name="fallback" />
  </div>
</template>
