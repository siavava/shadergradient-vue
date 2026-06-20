<script setup lang="ts">
import { watch, onUnmounted } from 'vue'
import { useTresContext, useLoop } from '@tresjs/core'
import * as THREE from 'three'
import CameraControls from 'camera-controls'
import {
  zoomOutPlanes,
  zoomOutSphere,
  defaultPlanesZoom,
  defaultSphereDistance,
} from '../consts'
import { dToR } from '../utils'
import type { GradientT } from '../types'

const props = withDefaults(
  defineProps<
    GradientT & { smoothTime?: number; enableTransition?: boolean }
  >(),
  { smoothTime: 0.05, enableTransition: true }
)

const emit = defineEmits<{
  cameraUpdate: [updates: Partial<GradientT>]
}>()

CameraControls.install({ THREE })

const { camera, renderer } = useTresContext()
const controls = new CameraControls(
  camera.value as THREE.PerspectiveCamera,
  renderer.value.domElement
)

let userControlling = false

controls.smoothTime = props.smoothTime
;(controls as unknown as { zoomSpeed: number }).zoomSpeed = 10
controls.dollySpeed = 5
controls.maxDistance = 1000
controls.restThreshold = 0.01
controls.mouseButtons.left = CameraControls.ACTION.ROTATE
controls.mouseButtons.right = CameraControls.ACTION.NONE
controls.touches.two = CameraControls.ACTION.NONE
controls.touches.three = CameraControls.ACTION.NONE

function applyActionsForType(type: GradientT['type']): void {
  const zoomOrDolly =
    type === 'sphere' ? CameraControls.ACTION.ZOOM : CameraControls.ACTION.DOLLY
  controls.mouseButtons.middle = zoomOrDolly
  controls.mouseButtons.wheel = zoomOrDolly
}

function rotate(): void {
  controls.rotateTo(
    dToR(props.cAzimuthAngle ?? 180),
    dToR(props.cPolarAngle ?? 90),
    props.enableTransition
  )
}

function zoomAndDolly(): void {
  const transition = props.enableTransition
  if (props.zoomOut) {
    const target = props.type === 'sphere' ? zoomOutSphere : zoomOutPlanes
    controls.dollyTo(target.distance, transition)
    controls.zoomTo(target.zoom, transition)
    return
  }
  if (props.type === 'sphere') {
    controls.zoomTo(props.cameraZoom ?? 1, transition)
    controls.dollyTo(defaultSphereDistance, transition)
  } else {
    controls.dollyTo(props.cDistance ?? 3.6, transition)
    controls.zoomTo(defaultPlanesZoom, transition)
  }
}

const toDegrees = (radians: number) => Math.round((radians * 180) / Math.PI)

function emitCameraUpdate(): void {
  const updates: Partial<GradientT> = {
    cAzimuthAngle: toDegrees(controls.azimuthAngle),
    cPolarAngle: toDegrees(controls.polarAngle),
  }
  if (props.type === 'sphere') {
    if (Number.isFinite(controls.camera.zoom))
      updates.cameraZoom = Number(controls.camera.zoom.toFixed(2))
  } else if (Number.isFinite(controls.distance)) {
    updates.cDistance = Number(controls.distance.toFixed(2))
  }
  emit('cameraUpdate', updates)
}

function handleControlStart(): void {
  userControlling = true
  controls.smoothTime = 0
}

function handleRest(): void {
  userControlling = false
  controls.smoothTime = props.smoothTime
  emitCameraUpdate()
}

controls.addEventListener('controlstart', handleControlStart)
controls.addEventListener('rest', handleRest)

applyActionsForType(props.type)
rotate()
zoomAndDolly()

watch(() => [props.cAzimuthAngle, props.cPolarAngle], rotate)
watch(
  () => [props.type, props.cameraZoom, props.cDistance, props.zoomOut],
  () => {
    applyActionsForType(props.type)
    zoomAndDolly()
  }
)

const { onBeforeRender } = useLoop()
onBeforeRender(({ delta }) => {
  if (!userControlling) controls.smoothTime = props.smoothTime
  controls.update(delta)
})

onUnmounted(() => {
  controls.removeEventListener('controlstart', handleControlStart)
  controls.removeEventListener('rest', handleRest)
  controls.dispose()
})
</script>

<template>
  <slot />
</template>
