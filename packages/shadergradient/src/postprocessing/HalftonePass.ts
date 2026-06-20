import {
  ShaderMaterial,
  UniformsUtils,
  type WebGLRenderer,
  type WebGLRenderTarget,
} from 'three'
import { Pass, FullScreenQuad } from 'three-stdlib'
import { HalftoneShader, type HalftoneUniforms } from './HalftoneShader'

export type HalftoneParams = {
  shape?: number
  radius?: number
  rotateR?: number
  rotateG?: number
  rotateB?: number
  scatter?: number
  blending?: number
  blendingMode?: number
  greyscale?: boolean
  disable?: boolean
}

/**
 * ## HalftonePass
 *
 * RGB halftone post-processing pass — the grain effect layered
 * over the gradient. A port of the Three.js `HalftonePass`
 * example, extended with a `disable` uniform so the pass can be
 * toggled without being unmounted from the composer.
 */
export class HalftonePass extends Pass {
  uniforms: HalftoneUniforms
  material: ShaderMaterial
  fsQuad: FullScreenQuad

  constructor(width: number, height: number, params: HalftoneParams) {
    super()

    this.uniforms = UniformsUtils.clone(
      HalftoneShader.uniforms
    ) as HalftoneUniforms
    this.material = new ShaderMaterial({
      uniforms: this.uniforms,
      fragmentShader: HalftoneShader.fragmentShader,
      vertexShader: HalftoneShader.vertexShader,
    })

    this.uniforms.width.value = width
    this.uniforms.height.value = height
    this.uniforms.disable.value = params.disable ?? false

    this.fsQuad = new FullScreenQuad(this.material)
  }

  override render(
    renderer: WebGLRenderer,
    writeBuffer: WebGLRenderTarget,
    readBuffer: WebGLRenderTarget
  ): void {
    this.uniforms.tDiffuse.value = readBuffer.texture

    if (this.renderToScreen) {
      renderer.setRenderTarget(null)
      this.fsQuad.render(renderer)
    } else {
      renderer.setRenderTarget(writeBuffer)
      if (this.clear) renderer.clear()
      this.fsQuad.render(renderer)
    }
  }

  override setSize(width: number, height: number): void {
    this.uniforms.width.value = width
    this.uniforms.height.value = height
  }

  override dispose(): void {
    this.material.dispose()
    this.fsQuad.dispose()
  }
}
