import type { Texture } from 'three'
import vertexShader from './halftone.vertex.glsl'
import fragmentShader from './halftone.fragment.glsl'

/**
 * RGB Halftone shader for three.js.
 *	NOTE:
 * 		Shape (1 = Dot, 2 = Ellipse, 3 = Line, 4 = Square)
 *		Blending Mode (1 = Linear, 2 = Multiply, 3 = Add, 4 = Lighter, 5 = Darker)
 */

type Uniform<T> = { value: T }

export type HalftoneUniforms = {
  tDiffuse: Uniform<Texture | null>
  shape: Uniform<number>
  radius: Uniform<number>
  rotateR: Uniform<number>
  rotateG: Uniform<number>
  rotateB: Uniform<number>
  scatter: Uniform<number>
  width: Uniform<number>
  height: Uniform<number>
  blending: Uniform<number>
  blendingMode: Uniform<number>
  greyscale: Uniform<boolean>
  disable: Uniform<boolean>
}

export const HalftoneShader: {
  uniforms: HalftoneUniforms
  vertexShader: string
  fragmentShader: string
} = {
  uniforms: {
    tDiffuse: { value: null },
    shape: { value: 1 },
    radius: { value: 2 },
    rotateR: { value: (Math.PI / 12) * 1 },
    rotateG: { value: (Math.PI / 12) * 2 },
    rotateB: { value: (Math.PI / 12) * 3 },
    scatter: { value: 1 },
    width: { value: 20 },
    height: { value: 20 },
    blending: { value: 1 },
    blendingMode: { value: 1 },
    greyscale: { value: false },
    disable: { value: false },
  },
  vertexShader,
  fragmentShader,
}
