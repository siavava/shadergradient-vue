<script setup lang="ts">
import { useGradientStore } from '../../../stores/gradient'
import ControlRow from '../ControlRow.vue'
import CustomizeRadio from '../CustomizeRadio.vue'
import CustomizeSlider from '../CustomizeSlider.vue'

const g = useGradientStore()

const typeOptions = [
  { value: 'plane', label: 'Plane' },
  { value: 'sphere', label: 'Sphere' },
  { value: 'waterPlane', label: 'Water' },
]

const shaderOptions = [
  { value: 'defaults', label: 'Default' },
  { value: 'glass', label: 'Glass' },
  { value: 'cosmic', label: 'Cosmic' },
]
</script>

<template>
  <div class="panel">
    <ControlRow label="Type">
      <CustomizeRadio
        :model-value="g.state.type"
        :options="typeOptions"
        @update:model-value="
          (v) => g.setParam('type', v as typeof g.state.type)
        "
      />
    </ControlRow>
    <ControlRow label="Shader">
      <CustomizeRadio
        :model-value="g.state.shader"
        :options="shaderOptions"
        @update:model-value="(v) => g.setParam('shader', v)"
      />
    </ControlRow>
    <ControlRow label="Noise Strength" tip="Control the height of the bumps">
      <CustomizeSlider
        :model-value="g.state.uStrength"
        :min="0"
        :max="10"
        :step="0.1"
        @update:model-value="(v) => g.setParam('uStrength', v)"
      />
    </ControlRow>
    <ControlRow label="Noise Density" tip="Control the frequency of the bumps">
      <CustomizeSlider
        :model-value="g.state.uDensity"
        :min="0"
        :max="5"
        :step="0.1"
        @update:model-value="(v) => g.setParam('uDensity', v)"
      />
    </ControlRow>
    <ControlRow label="Pixel Density">
      <CustomizeSlider
        :model-value="g.state.pixelDensity"
        :min="0.5"
        :max="3"
        :step="0.5"
        @update:model-value="(v) => g.setParam('pixelDensity', v)"
      />
    </ControlRow>
  </div>
</template>

<style scoped lang="scss">
.panel {
  display: flex;
  flex-direction: column;
}
</style>
