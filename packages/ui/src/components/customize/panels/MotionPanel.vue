<script setup lang="ts">
import { computed } from 'vue'
import { useGradientStore } from '../../../stores/gradient'
import ControlRow from '../ControlRow.vue'
import CustomizeRadio from '../CustomizeRadio.vue'
import CustomizeSlider from '../CustomizeSlider.vue'
import CustomizeRangeSlider from '../CustomizeRangeSlider.vue'

const g = useGradientStore()

const onOff = [
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' },
]

const range = computed(() => (g.state.range === 'enabled' ? 'on' : 'off'))
function setRange(v: string): void {
  g.setParam('range', v === 'on' ? 'enabled' : 'disabled')
}

const loop = computed(() => g.state.loop ?? 'off')
</script>

<template>
  <div class="panel">
    <ControlRow label="Animate">
      <CustomizeRadio
        :model-value="g.state.animate"
        :options="onOff"
        @update:model-value="(v) => g.setParam('animate', v as 'on' | 'off')"
      />
    </ControlRow>
    <ControlRow label="Speed">
      <CustomizeSlider
        :model-value="g.state.uSpeed"
        :min="0"
        :max="2"
        :step="0.1"
        @update:model-value="(v) => g.setParam('uSpeed', v)"
      />
    </ControlRow>
    <ControlRow
      label="Range"
      tip="Play only a section of the animation timeline"
    >
      <CustomizeRadio
        :model-value="range"
        :options="onOff"
        @update:model-value="setRange"
      />
    </ControlRow>
    <ControlRow
      label="Range Start/End"
      tip="The start and end time of the animation range"
    >
      <CustomizeRangeSlider
        :start="g.state.rangeStart"
        :end="g.state.rangeEnd"
        :min="0"
        :max="40"
        :step="1"
        @update:start="(v) => g.setParam('rangeStart', v)"
        @update:end="(v) => g.setParam('rangeEnd', v)"
      />
    </ControlRow>
    <ControlRow
      label="Loop"
      tip="Seamlessly loop the animation back to its start"
    >
      <CustomizeRadio
        :model-value="loop"
        :options="onOff"
        @update:model-value="(v) => g.setParam('loop', v as 'on' | 'off')"
      />
    </ControlRow>
    <ControlRow label="Loop Duration">
      <CustomizeSlider
        :model-value="g.state.loopDuration ?? 6"
        :min="1"
        :max="20"
        :step="0.5"
        @update:model-value="(v) => g.setParam('loopDuration', v)"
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
