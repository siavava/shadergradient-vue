import type { InjectionKey } from 'vue'
import { inject } from 'vue'

/**
 * ## ShaderGradientCanvasContext
 *
 * The per-canvas context shared from `ShaderGradientCanvas`
 * down to the gradient subtree. Mirrors the React package's
 * `useShaderGradientCanvasContext` so the `EnvironmentMap`
 * can resolve where to load its HDR assets from.
 */
export type ShaderGradientCanvasContext = {
  envBasePath?: string
}

export const shaderGradientCanvasKey: InjectionKey<ShaderGradientCanvasContext> =
  Symbol('shadergradient-canvas')

/**
 * ## useShaderGradientCanvasContext
 *
 * Reads the canvas context provided by the nearest
 * `ShaderGradientCanvas` ancestor, falling back to an empty
 * object when used outside of one.
 */
export function useShaderGradientCanvasContext(): ShaderGradientCanvasContext {
  return inject(shaderGradientCanvasKey, {})
}
