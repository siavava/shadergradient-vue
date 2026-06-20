<script setup lang="ts">
import { useGradientStore } from '../../../stores/gradient'
import ControlRow from '../ControlRow.vue'
import CustomizeSlider from '../CustomizeSlider.vue'
import CustomizeNumberInput from '../CustomizeNumberInput.vue'

const g = useGradientStore()
</script>

<template>
  <div class="panel">
    <ControlRow label="Distance">
      <CustomizeSlider
        :model-value="g.state.cDistance"
        :min="0"
        :max="20"
        :step="0.1"
        @update:model-value="(v) => g.setParam('cDistance', v)"
      />
    </ControlRow>
    <ControlRow
      label="Camera Angle"
      tip="Rotate the camera around the gradient"
    >
      <div class="axes">
        <label>azimuth</label>
        <CustomizeNumberInput
          :model-value="g.state.cAzimuthAngle"
          :step="1"
          spinner
          @update:model-value="(v) => g.setParam('cAzimuthAngle', v)"
        />
        <label>polar</label>
        <CustomizeNumberInput
          :model-value="g.state.cPolarAngle"
          :step="1"
          spinner
          @update:model-value="(v) => g.setParam('cPolarAngle', v)"
        />
      </div>
    </ControlRow>
    <ControlRow label="Object Position">
      <div class="axes">
        <label>x</label>
        <CustomizeNumberInput
          :model-value="g.state.positionX"
          @update:model-value="(v) => g.setParam('positionX', v)"
        />
        <label>y</label>
        <CustomizeNumberInput
          :model-value="g.state.positionY"
          @update:model-value="(v) => g.setParam('positionY', v)"
        />
        <label>z</label>
        <CustomizeNumberInput
          :model-value="g.state.positionZ"
          @update:model-value="(v) => g.setParam('positionZ', v)"
        />
      </div>
    </ControlRow>
    <ControlRow label="Object Rotation">
      <div class="axes">
        <label>x</label>
        <CustomizeNumberInput
          :model-value="g.state.rotationX"
          :step="1"
          @update:model-value="(v) => g.setParam('rotationX', v)"
        />
        <label>y</label>
        <CustomizeNumberInput
          :model-value="g.state.rotationY"
          :step="1"
          @update:model-value="(v) => g.setParam('rotationY', v)"
        />
        <label>z</label>
        <CustomizeNumberInput
          :model-value="g.state.rotationZ"
          :step="1"
          @update:model-value="(v) => g.setParam('rotationZ', v)"
        />
      </div>
    </ControlRow>
    <ControlRow label="Field of view">
      <CustomizeSlider
        :model-value="g.state.fov"
        :min="20"
        :max="120"
        :step="1"
        @update:model-value="(v) => g.setParam('fov', v)"
      />
    </ControlRow>
  </div>
</template>

<style scoped lang="scss">
.panel {
  display: flex;
  flex-direction: column;
}

.axes {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;

  label {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--sg-orange);
    opacity: 0.75;
  }
}
</style>
