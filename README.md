# ShaderGradient for Vue

A Vue 3 port of [ShaderGradient](https://shadergradient.co/) — customizable, animated 3D gradients — built on [TresJS](https://tresjs.org/) (the Vue renderer for Three.js). This workspace contains the library and a demo site that reproduces the shadergradient.co experience.

```text
packages/shadergradient   →  @siavava/shadergradient-vue   (the renderer library)
apps/web                  →  the demo site (landing, customizer, pricing)
```

## Library usage

```vue
<script setup lang="ts">
import {
  ShaderGradientCanvas,
  ShaderGradient,
} from '@siavava/shadergradient-vue'
</script>

<template>
  <ShaderGradientCanvas>
    <ShaderGradient
      :c-distance="24"
      color1="#ff5005"
      color2="#dbba95"
      color3="#d0bce1"
    />
  </ShaderGradientCanvas>
</template>
```

Drive it with explicit props, a preset, or a `shadergradient.co` URL:

```vue
<ShaderGradient
  control="query"
  url-string="https://shadergradient.co/customize?animate=on&..."
/>
```

Peer dependencies: `vue`, `three`, `@tresjs/core`, `three-stdlib`, `camera-controls`.

## What it ports

- The full renderer: GLSL shaders (`defaults` / `glass` / `cosmic` / `positionMix`),
  the `MeshPhysicalMaterial` + `onBeforeCompile` injection, `camera-controls`
  camera animation, halftone-grain post-processing, and HDR environment lighting.
- All 10 presets (`halo`, `pensive`, `mint`, …) and the URL query format.

The React → Vue mapping: `useFrame`/`useThree` → `useLoop`/`useTresContext`,
component scene-graph → TresJS declarative components, the Zustand store → Pinia.

## Develop

```bash
bun install
bun run dev          # demo site on :5173
bun run lint         # eslint (flat config, eslint-plugin-vue 10.8.0)
bun run typecheck    # vue-tsc on library + app
bun run build        # build the library, then the demo
```

> Stop the dev server before `bun run build:lib` — a running Vite dev server and a
> library build can't share the same esbuild service at once.

## License

MIT — same as the upstream [ruucm/shadergradient](https://github.com/ruucm/shadergradient).
