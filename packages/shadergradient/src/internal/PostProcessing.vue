<script setup lang="ts">
import { watch, onUnmounted } from 'vue'
import { useTresContext, useLoop } from '@tresjs/core'
import { EffectComposer, RenderPass } from 'three-stdlib'
import {
  HalftonePass,
  type HalftoneParams,
} from '../postprocessing/HalftonePass'

const props = withDefaults(defineProps<{ disable?: boolean }>(), {
  disable: false,
})

const { renderer, scene, camera, sizes } = useTresContext()

const halftoneParams: HalftoneParams = {
  shape: 1,
  radius: 2,
  rotateR: Math.PI / 12,
  rotateB: (Math.PI / 12) * 2,
  rotateG: (Math.PI / 12) * 3,
  scatter: 1,
  blending: 1,
  blendingMode: 1,
  greyscale: false,
}

const composer = new EffectComposer(renderer.value)
const renderPass = new RenderPass(scene.value, camera.value!)
const halftonePass = new HalftonePass(sizes.width.value, sizes.height.value, {
  ...halftoneParams,
  disable: props.disable,
})
composer.addPass(renderPass)
composer.addPass(halftonePass)

watch(
  () => props.disable,
  (disable) => {
    halftonePass.uniforms.disable.value = disable
  },
  { immediate: true }
)

watch(
  () => [sizes.width.value, sizes.height.value] as const,
  ([w, h]) => {
    composer.setSize(w, h)
    halftonePass.setSize(w, h)
  }
)

const { render } = useLoop()
render(() => {
  renderer.value.autoClear = true
  composer.render()
})

onUnmounted(() => {
  renderPass.dispose()
  halftonePass.dispose()
  composer.dispose()
})
</script>

<template>
  <slot />
</template>
