<script setup lang="ts">
import { computed } from 'vue'
import qs from 'query-string'
import { presets } from './presets'
import { formatUrlString } from './utils'
import Mesh from './internal/Mesh.vue'
import Lights from './internal/Lights.vue'
import PostProcessing from './internal/PostProcessing.vue'
import CameraControls from './internal/CameraControls.vue'
import type { GradientT } from './types'

const props = defineProps<GradientT>()
const emit = defineEmits<{ cameraUpdate: [updates: Partial<GradientT>] }>()

const resolved = computed<GradientT>(() => {
  if (props.control === 'query' && props.urlString) {
    const parsed = qs.parse(formatUrlString(props.urlString), {
      parseNumbers: true,
      parseBooleans: true,
      arrayFormat: 'index',
    }) as Partial<GradientT>
    return { ...presets.halo!.props, ...parsed } as GradientT
  }
  return { ...presets.halo!.props, ...props } as GradientT
})
</script>

<template>
  <Mesh v-bind="resolved" />
  <Lights
    :light-type="resolved.lightType"
    :brightness="resolved.brightness"
    :env-preset="resolved.envPreset"
  />
  <PostProcessing :disable="resolved.grain === 'off'" />
  <CameraControls
    v-bind="resolved"
    @camera-update="(u: Partial<GradientT>) => emit('cameraUpdate', u)"
  />
</template>
