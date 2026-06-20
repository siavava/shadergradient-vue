<script setup lang="ts">
import EnvironmentMap from './EnvironmentMap.vue'
import type { LightsT } from '../types'

defineProps<Partial<LightsT>>()
</script>

<template>
  <TresAmbientLight
    v-if="lightType === '3d'"
    :intensity="(brightness || 1) * Math.PI"
  />
  <EnvironmentMap
    v-else-if="lightType === 'env'"
    :env-preset="envPreset"
    :background="false"
  />
</template>
