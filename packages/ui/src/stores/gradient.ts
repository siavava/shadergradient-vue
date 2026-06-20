import { defineStore } from 'pinia'
import { reactive, computed } from 'vue'
import qs from 'query-string'
import { presets } from '@siavava/shadergradient-vue'
import type {
  typeT,
  animateT,
  LightTypeT,
  EnvironmentPresetT,
} from '@siavava/shadergradient-vue'

/**
 * ## GradientState
 *
 * The full set of query-driven gradient parameters, matching
 * the shape that shadergradient.co serialises into its URL.
 * Defaults come from the `halo` preset.
 */
export interface GradientState {
  type: typeT
  shader: string
  animate: animateT
  uTime: number
  uSpeed: number
  uStrength: number
  uDensity: number
  uFrequency: number
  uAmplitude: number
  range: 'enabled' | 'disabled'
  rangeStart: number
  rangeEnd: number
  loop?: 'on' | 'off'
  loopDuration?: number
  positionX: number
  positionY: number
  positionZ: number
  rotationX: number
  rotationY: number
  rotationZ: number
  color1: string
  color2: string
  color3: string
  reflection: number
  cAzimuthAngle: number
  cPolarAngle: number
  cDistance: number
  cameraZoom: number
  lightType: LightTypeT
  brightness: number
  envPreset: EnvironmentPresetT
  grain: 'on' | 'off'
  pixelDensity: number
  fov: number
  wireframe: boolean
  [key: string]: unknown
}

const DEFAULT_STATE = presets.halo!.props as unknown as GradientState

const QS_OPTIONS = {
  parseNumbers: true,
  parseBooleans: true,
  arrayFormat: 'index' as const,
}

/**
 * ## useGradientStore
 *
 * Holds the live gradient parameters for the customizer,
 * keeps the active preset index, and serialises the state to a
 * query string so the canvas, the URL and the controls stay in
 * lock-step (the Vue analogue of the React `useQueryStore`).
 *
 * ### Returns
 * | Name | Type | Description |
 * | --- | --- | --- |
 * | state | GradientState | The reactive parameter object bound to the gradient |
 * | activePreset | Ref<number> | Index of the currently applied preset |
 * | queryString | ComputedRef<string> | `?a=b&…` serialisation of `state` |
 * | setParam | (key, value) => void | Update one parameter |
 * | applyUrl | (url: string) => void | Replace state from a preset/query URL |
 * | applyPreset | (index: number) => void | Apply preset by index |
 */
export const useGradientStore = defineStore('gradient', () => {
  const state = reactive<GradientState>({ ...DEFAULT_STATE })
  const activePreset = reactive({ value: 0 })

  const queryString = computed(
    () => '?' + qs.stringify(state as Record<string, unknown>, QS_OPTIONS)
  )

  function setParam<K extends keyof GradientState>(
    key: K,
    value: GradientState[K]
  ): void {
    state[key] = value
  }

  function patch(partial: Partial<GradientState>): void {
    Object.assign(state, partial)
  }

  function applyUrl(url: string): void {
    const search = url.includes('?') ? url.slice(url.indexOf('?')) : url
    const parsed = qs.parse(search, QS_OPTIONS) as Partial<GradientState>
    Object.assign(state, DEFAULT_STATE, parsed)
  }

  function applyPreset(index: number): void {
    const list = Object.values(presets)
    const preset = list[index]
    if (!preset) return
    activePreset.value = index
    Object.assign(state, DEFAULT_STATE, preset.props)
  }

  return {
    state,
    activePreset,
    queryString,
    setParam,
    patch,
    applyUrl,
    applyPreset,
  }
})
