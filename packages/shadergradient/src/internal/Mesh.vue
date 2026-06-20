<script setup lang="ts">
import { computed, shallowRef, watchEffect, type ShallowRef } from 'vue'
import type { Mesh } from 'three'
import { useShaderMaterial } from './useShaderMaterial'
import { dToR } from '../utils'
import type { MeshT } from '../types'

const props = defineProps<MeshT>()

defineOptions({ inheritAttrs: false })

const meshCount = 192

const meshRef = shallowRef<Mesh | null>(null)
const { material } = useShaderMaterial(props)

watchEffect(() => {
  const mesh = (meshRef as ShallowRef<Mesh | null>).value
  if (mesh) mesh.material = material.value
})

const position = computed<[number, number, number]>(() => [
  props.positionX ?? 0,
  props.positionY ?? 0,
  props.positionZ ?? 0,
])

const rotation = computed<[number, number, number]>(() => [
  dToR(props.rotationX ?? 0),
  dToR(props.rotationY ?? 0),
  dToR(props.rotationZ ?? 0),
])
</script>

<template>
  <TresMesh
    ref="meshRef"
    name="shadergradient-mesh"
    :position="position"
    :rotation="rotation"
  >
    <TresPlaneGeometry v-if="type === 'plane'" :args="[10, 10, 1, meshCount]" />
    <TresIcosahedronGeometry
      v-else-if="type === 'sphere'"
      :args="[1, meshCount / 3]"
    />
    <TresPlaneGeometry
      v-else-if="type === 'waterPlane'"
      :args="[10, 10, meshCount, meshCount]"
    />
  </TresMesh>
</template>
