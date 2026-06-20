<script setup lang="ts">
import {
  ShaderGradientCanvas,
  ShaderGradient,
  presets,
} from '@shadergradient/vue'

const props = presets.mint!.props
</script>

<template>
  <div class="panel">
    <header>
      <span class="logo">▦ ShaderGradient</span>
      <h3>Export GIF / Video</h3>
      <p class="meta">
        Estimated file size : 17.9MB &nbsp;|&nbsp; Duration : 3s
      </p>
    </header>
    <div class="preview">
      <ShaderGradientCanvas
        env-base-path="/hdr/"
        :pixel-density="1"
        :fov="45"
        :lazy-load="true"
      >
        <ShaderGradient v-bind="props" />
      </ShaderGradientCanvas>
    </div>
    <div class="rows">
      <div class="r">
        <span>Range</span>
        <span class="box">5</span>
        <span class="track"><i style="width: 30%" /></span>
        <span class="box">8</span>
      </div>
      <div class="r">
        <span>Pixel Density</span>
        <span class="track wide"><i style="width: 60%" /></span>
        <span class="box">2</span>
      </div>
      <div class="r">
        <span>Frame Rate</span>
        <span class="track wide"><i style="width: 45%" /></span>
        <span class="box">10</span>
      </div>
      <div class="r">
        <span>Destination</span>
        <span class="seg">
          <span class="off">Local File</span>
          <span class="on">Add to Canvas</span>
        </span>
      </div>
    </div>
    <button type="button" class="add">Add GIF to canvas</button>
  </div>
</template>

<style scoped lang="scss">
.panel {
  width: 100%;
  max-width: 360px;
  background: #fff;
  color: #222;
  border-radius: 12px;
  padding: 14px;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45);
}

header {
  text-align: center;

  .logo {
    font-size: 0.6rem;
    color: #444;
  }
  h3 {
    margin-top: 8px;
    font-size: 0.86rem;
    font-weight: 600;
  }
  .meta {
    font-size: 0.58rem;
    color: #999;
    margin-top: 2px;
  }
}

.preview {
  margin-top: 12px;
  aspect-ratio: 16 / 7;
  border-radius: 6px;
  overflow: hidden;
}

.rows {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.r {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.64rem;
  color: #555;

  span:first-child {
    width: 78px;
    flex-shrink: 0;
  }
}

.box {
  min-width: 26px;
  text-align: center;
  padding: 3px 4px;
  border-radius: 4px;
  background: #f1f1f1;
  font-size: 0.6rem;
}

.track {
  flex: 1;
  height: 3px;
  border-radius: 999px;
  background: #e5e5e5;
  position: relative;

  i {
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    border-radius: 999px;
    background: #bbb;
  }

  &.wide {
    flex: 1;
  }
}

.seg {
  display: flex;
  flex: 1;
  border-radius: 5px;
  overflow: hidden;
  background: #f1f1f1;
  font-size: 0.58rem;

  .off,
  .on {
    flex: 1;
    text-align: center;
    padding: 4px;
  }
  .on {
    background: #fff;
    box-shadow: 0 0 0 1px #e5e5e5;
    border-radius: 4px;
  }
}

.add {
  margin-top: 14px;
  width: 100%;
  padding: 9px;
  border-radius: 7px;
  background: var(--sg-orange);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 600;
}
</style>
