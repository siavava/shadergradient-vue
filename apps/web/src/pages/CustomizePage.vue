<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/vue'
import type { GradientT } from '@shadergradient/vue'
import { useGradientStore, type GradientState } from '../stores/gradient'
import SiteLogo from '../components/SiteLogo.vue'
import PresetCycler from '../components/PresetCycler.vue'
import ControlBar from '../components/customize/ControlBar.vue'
import ExportModal from '../components/customize/ExportModal.vue'

const g = useGradientStore()
const easyView = ref(false)
const showExport = ref(false)

onMounted(() => {
  const search = window.location.search
  if (search && search.length > 1) g.applyUrl(search)
  else g.applyPreset(0)
  window.history.replaceState(null, '', `/customize${g.queryString}`)
})

watch(
  () => g.queryString,
  (query) => {
    window.history.replaceState(null, '', `/customize${query}`)
  }
)

function onCameraUpdate(updates: Partial<GradientT>): void {
  g.patch(updates as Partial<GradientState>)
}
</script>

<template>
  <div class="customize">
    <div class="canvas">
      <ShaderGradientCanvas
        :key="`${g.state.pixelDensity}-${g.state.fov}`"
        env-base-path="/hdr/"
        :pixel-density="g.state.pixelDensity"
        :fov="g.state.fov"
        :lazy-load="false"
      >
        <ShaderGradient v-bind="g.state" @camera-update="onCameraUpdate" />
      </ShaderGradientCanvas>
    </div>

    <header v-show="!easyView" class="top">
      <SiteLogo />
    </header>

    <div v-show="!easyView" class="preset">
      <PresetCycler />
    </div>

    <div v-show="!easyView" class="dock">
      <ControlBar
        @easy-view="easyView = true"
        @export-code="showExport = true"
      />
    </div>

    <button
      v-show="easyView"
      type="button"
      class="exit-easy"
      @click="easyView = false"
    >
      Exit easy view
    </button>

    <ExportModal :open="showExport" @close="showExport = false" />
  </div>
</template>

<style scoped lang="scss">
.customize {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.canvas {
  position: absolute;
  inset: 0;
}

.top {
  position: absolute;
  top: 20px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  z-index: 10;
}

.preset {
  position: absolute;
  top: 16%;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  z-index: 10;
  pointer-events: none;

  :deep(button) {
    pointer-events: auto;
  }
}

.dock {
  position: absolute;
  bottom: 22px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  z-index: 20;
}

@media (max-width: 560px) {
  .dock {
    bottom: 0;
  }
}

.exit-easy {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 20;
  padding: 9px 18px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font-size: 0.8rem;
  backdrop-filter: blur(8px);
}
</style>
