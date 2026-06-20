<script setup lang="ts">
import { watch, onUnmounted, shallowRef } from 'vue'
import { useTresContext } from '@tresjs/core'
import { EquirectangularReflectionMapping, type Texture } from 'three'
import { RGBELoader } from 'three-stdlib'
import { useShaderGradientCanvasContext } from './context'
import { defaultEnvBasePath } from '../consts'
import type { EnvironmentPresetT } from '../types'

const props = defineProps<{
  envPreset?: EnvironmentPresetT
  background?: boolean
}>()

const { scene } = useTresContext()
const { envBasePath } = useShaderGradientCanvasContext()
const path = envBasePath || defaultEnvBasePath
const loader = new RGBELoader().setPath(path)

const current = shallowRef<Texture | null>(null)

watch(
  () => props.envPreset,
  (preset) => {
    if (!preset) return
    loader.load(
      `${preset}.hdr`,
      (texture) => {
        texture.mapping = EquirectangularReflectionMapping
        current.value = texture
        scene.value.environment = texture
        if (props.background) scene.value.background = texture
      },
      undefined,
      () => {
        console.warn(
          `[shadergradient] could not load env map "${preset}.hdr" from ${path}`
        )
      }
    )
  },
  { immediate: true }
)

onUnmounted(() => {
  if (scene.value) {
    scene.value.environment = null
    if (props.background) scene.value.background = null
  }
  current.value?.dispose()
})
</script>

<template>
  <slot />
</template>
