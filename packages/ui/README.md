# @siavava/shadergradient-vue-ui

The **web customizer UI** for [`@siavava/shadergradient-vue`](https://www.npmjs.com/package/@siavava/shadergradient-vue) — the control panel, the gradient state store, and the individual control widgets. This is the Vue counterpart of `@shadergradient/ui` (web only; no Framer/Figma overrides).

Like the upstream `ui` package, it is **stateful**: it ships a Pinia store (`useGradientStore`) that the controls read and write, so you can drop in a full customizer with almost no glue code.

## Install

```bash
bun add @siavava/shadergradient-vue-ui @siavava/shadergradient-vue
# peers:
bun add vue pinia
```

`vue` (`^3.4`) and `pinia` (`^2 || ^3`) are peer dependencies — make sure Pinia is installed on your app (`app.use(createPinia())`).

## Quick start — a full customizer

```vue
<script setup lang="ts">
import {
  ShaderGradientCanvas,
  ShaderGradient,
} from '@siavava/shadergradient-vue'
import { useGradientStore, ControlBar } from '@siavava/shadergradient-vue-ui'
import { watch, onMounted } from 'vue'

const g = useGradientStore()

// load the first preset, then keep the URL in sync with the controls
onMounted(() => g.applyPreset(0))
watch(
  () => g.queryString,
  (q) => window.history.replaceState(null, '', `/customize${q}`)
)
</script>

<template>
  <div style="position: fixed; inset: 0">
    <ShaderGradientCanvas
      :pixel-density="g.state.pixelDensity"
      :fov="g.state.fov"
    >
      <ShaderGradient v-bind="g.state" />
    </ShaderGradientCanvas>

    <ControlBar
      style="position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%)"
      @export-code="/* open your export modal */"
      @easy-view="/* hide the panel, etc. */"
    />
  </div>
</template>
```

The `ControlBar` reads and mutates the shared store, so binding `g.state` to `ShaderGradient` is all that's needed to make the controls live.

## Exports

**Store + types**

- `useGradientStore()` — the Pinia store (see below)
- `GradientState` — the full parameter type

**Colour helpers**

- `hexToHsv(hex)`, `hsvToHex({ h, s, v })`, `isValidHex(hex)`, and the `Hsv` type

**Components**

- `ControlBar` — the tabbed control panel (Shape / Colors / Motion / View) + action icons. Emits `easy-view` and `export-code`.
- `PresetCycler` — the "00 Halo ↓ ↑" preset navigator
- `ExportModal` — a code/URL export dialog (`:open`, `@close`)
- `ColorWheel`, `ControlRow`, and the building-block controls: `CustomizeSlider`, `CustomizeRadio`, `CustomizeColorInput`, `CustomizeNumberInput`, `CustomizeRangeSlider`
- The panels: `ShapePanel`, `ColorsPanel`, `MotionPanel`, `ViewPanel`

## Store API

`useGradientStore()` returns:

| Member                 | Type                  | Description                                                        |
| ---------------------- | --------------------- | ------------------------------------------------------------------ |
| `state`                | `GradientState`       | Reactive parameters — bind to `<ShaderGradient v-bind="state" />`. |
| `activePreset`         | `{ value: number }`   | Index of the applied preset.                                       |
| `queryString`          | `ComputedRef<string>` | `?a=b&…` serialisation (the `shadergradient.co` URL format).       |
| `setParam(key, value)` | `fn`                  | Update one parameter.                                              |
| `patch(partial)`       | `fn`                  | Merge several parameters (e.g. from a `@camera-update`).           |
| `applyUrl(url)`        | `fn`                  | Replace state from a preset/query URL.                             |
| `applyPreset(index)`   | `fn`                  | Apply a preset by index (0–9).                                     |

## Styling

Components are scoped-SCSS and self-contained; the published bundle includes its CSS. The look uses an orange accent (`#ff430a`) and the Inter / Lora type families on the demo, but the controls inherit your app's fonts.

## License

MIT
