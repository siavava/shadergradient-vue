# @siavava/shadergradient-vue

Customizable 3D, animated gradients for **Vue 3**, built on [TresJS](https://tresjs.org/) (the Vue renderer for Three.js). A Vue port of [ShaderGradient](https://shadergradient.co/) / [`@shadergradient/react`](https://github.com/ruucm/shadergradient).

This package ships only the **renderer** — `ShaderGradient` and `ShaderGradientCanvas`. For a ready-made control panel, pair it with [`@siavava/shadergradient-vue-ui`](https://www.npmjs.com/package/@siavava/shadergradient-vue-ui).

## Install

```bash
bun add @siavava/shadergradient-vue
# peers:
bun add vue three @tresjs/core three-stdlib camera-controls
```

> `three`, `@tresjs/core`, `three-stdlib`, and `camera-controls` are peer/runtime deps so your app controls the versions. `vue` is a peer dependency (`^3.4`).

## Quick start

```vue
<script setup lang="ts">
import {
  ShaderGradientCanvas,
  ShaderGradient,
} from '@siavava/shadergradient-vue'
</script>

<template>
  <ShaderGradientCanvas style="position: fixed; inset: 0">
    <ShaderGradient
      :c-distance="24"
      color1="#ff5005"
      color2="#dbba95"
      color3="#d0bce1"
    />
  </ShaderGradientCanvas>
</template>
```

`ShaderGradient` must be a child of `ShaderGradientCanvas` (the canvas provides the Three.js context).

## Drive it three ways

**1 — Props** (shown above). Any prop you omit falls back to the `halo` preset.

**2 — A preset:**

```vue
<script setup lang="ts">
import {
  ShaderGradientCanvas,
  ShaderGradient,
  presets,
} from '@siavava/shadergradient-vue'
</script>

<template>
  <ShaderGradientCanvas>
    <ShaderGradient v-bind="presets.mint.props" />
  </ShaderGradientCanvas>
</template>
```

**3 — A `shadergradient.co` URL** (e.g. copied from the customizer):

```vue
<ShaderGradient
  control="query"
  url-string="https://shadergradient.co/customize?animate=on&type=waterPlane&color1=%2394ffd1&…"
/>
```

## `ShaderGradientCanvas` props

| Prop                    | Type                   | Default | Notes                                                                                  |
| ----------------------- | ---------------------- | ------- | -------------------------------------------------------------------------------------- |
| `pixelDensity`          | `number`               | `1`     | Device pixel ratio. Higher = sharper + slower.                                         |
| `fov`                   | `number`               | `45`    | Camera field of view.                                                                  |
| `pointerEvents`         | `'none' \| 'auto'`     | —       | Set `none` to make the canvas non-interactive (lets the page scroll / receive clicks). |
| `envBasePath`           | `string`               | a CDN   | Base URL for the HDR environment maps used by `lightType: 'env'`.                      |
| `lazyLoad`              | `boolean`              | `true`  | Mount the WebGL canvas only while it's in view (IntersectionObserver).                 |
| `threshold`             | `number`               | `0.1`   | IntersectionObserver threshold for `lazyLoad`.                                         |
| `rootMargin`            | `string`               | `'0px'` | IntersectionObserver root margin for `lazyLoad`.                                       |
| `preserveDrawingBuffer` | `boolean`              | —       | Needed if you read pixels / export the canvas to an image.                             |
| `powerPreference`       | `WebGLPowerPreference` | —       | Hint for the GPU (`'high-performance'`, …).                                            |
| `style`                 | `CSSProperties`        | —       | Style for the wrapper element.                                                         |

It also exposes a `#fallback` slot, rendered when WebGL is unavailable, and is SSR-safe (the canvas mounts client-side only).

## `ShaderGradient` props

| Prop                                                      | Type                                                 | Description                                         |
| --------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------- |
| `type`                                                    | `'plane' \| 'sphere' \| 'waterPlane'`                | Mesh shape.                                         |
| `shader`                                                  | `'defaults' \| 'glass' \| 'cosmic' \| 'positionMix'` | Shader family.                                      |
| `color1` / `color2` / `color3`                            | `string`                                             | Gradient colours (hex or `rgb()`).                  |
| `animate`                                                 | `'on' \| 'off'`                                      | Animate over time.                                  |
| `uSpeed`                                                  | `number`                                             | Animation speed.                                    |
| `uStrength`                                               | `number`                                             | Noise strength (bump height).                       |
| `uDensity`                                                | `number`                                             | Noise density (bump frequency).                     |
| `uFrequency`                                              | `number`                                             | Surface distortion frequency.                       |
| `uAmplitude`                                              | `number`                                             | Surface amplitude (sphere).                         |
| `uTime`                                                   | `number`                                             | Fixed time when `animate: 'off'`.                   |
| `range` / `rangeStart` / `rangeEnd`                       | `'enabled' \| 'disabled'`, `number`                  | Play only a slice of the timeline.                  |
| `loop` / `loopDuration`                                   | `'on' \| 'off'`, `number`                            | Seamlessly loop the animation.                      |
| `positionX/Y/Z`, `rotationX/Y/Z`                          | `number`                                             | Mesh transform (rotation in degrees).               |
| `reflection`                                              | `number`                                             | Surface reflectivity (0–1).                         |
| `cDistance`, `cAzimuthAngle`, `cPolarAngle`, `cameraZoom` | `number`                                             | Camera placement (angles in degrees).               |
| `lightType`                                               | `'3d' \| 'env'`                                      | Ambient light, or an HDR environment.               |
| `brightness`                                              | `number`                                             | Light intensity.                                    |
| `envPreset`                                               | `'city' \| 'dawn' \| 'lobby'`                        | HDR map when `lightType: 'env'`.                    |
| `grain`                                                   | `'on' \| 'off'`                                      | Film-grain (halftone) post-processing.              |
| `control`                                                 | `'props' \| 'query'`                                 | Read props directly, or parse `urlString`.          |
| `urlString`                                               | `string`                                             | A `shadergradient.co` URL (with `control="query"`). |

**Event:** `@camera-update="(updates) => …"` fires after the user drags the camera, with the new `cAzimuthAngle` / `cPolarAngle` / `cDistance` / `cameraZoom`.

## Presets

Ten named presets are exported as `presets` (and `presetsArray`): `halo`, `pensive`, `mint`, `interstella`, `nightyNight`, `violaOrientalis`, `universe`, `sunset`, `mandarin`, `cottonCandy`. Each is `{ title, color, props }`.

## Notes

- **SSR / Nuxt:** the canvas only renders on the client; guard accordingly or wrap in `<ClientOnly>`.
- **Environment maps:** `lightType: 'env'` presets load HDR files from `envBasePath` (a CDN by default). Override it to self-host.
- The renderer maps the React/R3F architecture onto TresJS — `useFrame`/`useThree` → `useLoop`/`useTresContext`.

## License

MIT
