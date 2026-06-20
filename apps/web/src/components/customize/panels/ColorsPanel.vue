<script setup lang="ts">
import { computed } from 'vue'
import { useGradientStore } from '../../../stores/gradient'
import ControlRow from '../ControlRow.vue'
import CustomizeRadio from '../CustomizeRadio.vue'
import CustomizeSlider from '../CustomizeSlider.vue'
import CustomizeColorInput from '../CustomizeColorInput.vue'

const g = useGradientStore()

const onOff = [
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' },
]

const environment = computed(() => (g.state.lightType === 'env' ? 'on' : 'off'))
function setEnvironment(v: string): void {
  g.setParam('lightType', v === 'on' ? 'env' : '3d')
}
</script>

<template>
  <div class="panel">
    <ControlRow label="Color 1">
      <CustomizeColorInput
        :model-value="g.state.color1"
        @update:model-value="(v) => g.setParam('color1', v)"
      />
    </ControlRow>
    <ControlRow label="Color 2">
      <CustomizeColorInput
        :model-value="g.state.color2"
        @update:model-value="(v) => g.setParam('color2', v)"
      />
    </ControlRow>
    <ControlRow label="Color 3">
      <CustomizeColorInput
        :model-value="g.state.color3"
        @update:model-value="(v) => g.setParam('color3', v)"
      />
    </ControlRow>
    <ControlRow
      label="Grain"
      tip="Add a film-grain noise texture over the gradient"
    >
      <CustomizeRadio
        :model-value="g.state.grain"
        :options="onOff"
        @update:model-value="(v) => g.setParam('grain', v as 'on' | 'off')"
      />
    </ControlRow>
    <ControlRow
      label="Environment"
      tip="Light the surface with a reflective environment"
    >
      <CustomizeRadio
        :model-value="environment"
        :options="onOff"
        @update:model-value="setEnvironment"
      />
    </ControlRow>
    <ControlRow label="Brightness">
      <CustomizeSlider
        :model-value="g.state.brightness"
        :min="0"
        :max="3"
        :step="0.1"
        @update:model-value="(v) => g.setParam('brightness', v)"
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
