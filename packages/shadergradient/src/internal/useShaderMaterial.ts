import { type ShallowRef, shallowRef, watch, onUnmounted } from 'vue'
import { useLoop } from '@tresjs/core'
import * as THREE from 'three'
import { colorToRgb, formatColor } from '../utils'
import type { MeshT } from '../types'
import * as shaders from '../shaders'

type ShaderKey = keyof typeof shaders

/**
 * ## useShaderMaterial
 *
 * Builds and drives the gradient's `MeshPhysicalMaterial`,
 * the Vue analogue of the React package's `Materials`
 * component. The GLSL for the active shader/type is injected
 * through `onBeforeCompile`; numeric uniforms mutate in place
 * for smooth control dragging, while a shader or colour change
 * rebuilds the material. `uTime` advances on the Tres render
 * loop, honouring the `animate`, `range` and `loop` props.
 *
 * ### Returns
 * | Name | Type | Description |
 * | --- | --- | --- |
 * | material | ShallowRef<MeshPhysicalMaterial> | The live material, reassigned on rebuild |
 */
export function useShaderMaterial(props: MeshT): {
  material: ShallowRef<THREE.MeshPhysicalMaterial>
} {
  const clock = new THREE.Clock()
  const material = shallowRef<THREE.MeshPhysicalMaterial>(buildMaterial(props))

  watch(
    () => [props.shader, props.type],
    () => {
      const old = material.value
      material.value = buildMaterial(props)
      old.dispose()
    }
  )

  watch(
    () => [props.color1, props.color2, props.color3],
    () => applyColors(material.value, props)
  )

  watch(
    () => [
      props.uSpeed,
      props.uStrength,
      props.uDensity,
      props.uFrequency,
      props.uAmplitude,
      props.loop,
      props.loopDuration,
    ],
    () => {
      const data = material.value.userData
      setUniform(data, 'uSpeed', props.uSpeed)
      setUniform(data, 'uNoiseStrength', props.uStrength)
      setUniform(data, 'uNoiseDensity', props.uDensity)
      setUniform(data, 'uFrequency', props.uFrequency)
      setUniform(data, 'uAmplitude', props.uAmplitude)
      setUniform(data, 'uLoop', props.loop === 'on' ? 1 : 0)
      setUniform(data, 'uLoopDuration', props.loopDuration || 5)
    }
  )

  watch(
    () => [props.reflection, props.shader],
    () => {
      if (props.shader !== 'glass') {
        material.value.roughness =
          1 - (typeof props.reflection === 'number' ? props.reflection : 0.1)
      }
    }
  )

  watch(
    () => props.animate,
    (animate) => {
      if (animate === 'on') clock.start()
      else clock.stop()
    },
    { immediate: true }
  )

  const { onBeforeRender } = useLoop()
  onBeforeRender(() => {
    const data = material.value.userData
    if (props.animate !== 'on' || !data.uTime) return

    let elapsed = clock.getElapsedTime()
    const { loop, loopDuration, range, rangeStart, rangeEnd } = props

    if (
      loop === 'on' &&
      Number.isFinite(loopDuration) &&
      (loopDuration || 0) > 0
    ) {
      elapsed = elapsed % (loopDuration as number)
      if (data.uLoop) data.uLoop.value = 1
      if (data.uLoopDuration) data.uLoopDuration.value = loopDuration
    } else {
      if (data.uLoop) data.uLoop.value = 0
      if (
        range === 'enabled' &&
        Number.isFinite(rangeStart) &&
        Number.isFinite(rangeEnd) &&
        (rangeEnd as number) > (rangeStart as number)
      ) {
        elapsed = (rangeStart as number) + elapsed
        if (elapsed >= (rangeEnd as number)) {
          elapsed = rangeStart as number
          clock.start()
        }
      }
    }

    data.uTime.value = elapsed
  })

  onUnmounted(() => material.value.dispose())

  return { material }
}

function setUniform(
  userData: Record<string, { value: unknown }>,
  name: string,
  value: unknown
): void {
  if (userData[name]) userData[name]!.value = value
}

function buildMaterial(props: MeshT): THREE.MeshPhysicalMaterial {
  const shader = (props.shader || 'defaults') as ShaderKey
  const type = props.type || 'plane'
  const { vertex, fragment } = shaders[shader][type]

  const color1 = props.color1 || '#ff5005'
  const color2 = props.color2 || '#dbba95'
  const color3 = props.color3 || '#d0bce1'

  const baseUniforms: Record<string, unknown> = {
    colors: [color1, color2, color3],
    uTime: props.uTime ?? 0,
    uSpeed: props.uSpeed ?? 0.4,
    uLoadingTime: 1,
    uNoiseDensity: props.uDensity ?? 1.3,
    uNoiseStrength: props.uStrength ?? 4,
    uFrequency: props.uFrequency ?? 5.5,
    uAmplitude: props.uAmplitude ?? 0,
    uIntensity: 0.5,
    uLoop: props.loop === 'on' ? 1 : 0,
    uLoopDuration: props.loopDuration || 5,
  }

  const glassUniforms =
    shader === 'glass'
      ? {
          uColor1: colorToRgb(color1),
          uColor2: colorToRgb(color2),
          uColor3: colorToRgb(color3),
          uTransparency: 0.1,
          uRefraction: 1.5,
          uChromaticAberration: 0.1,
          uFresnelPower: 2.0,
          uReflectivity: 0.9,
          uWaveAmplitude: 0.02,
          uWaveFrequency: 5.0,
          uDistortion: 0.1,
          uFlowSpeed: 0.1,
          uFlowDirection: { x: 1.0, y: 0.5 },
          uLiquidEffect: 0.5,
          uFoamIntensity: 0.3,
          envMapIntensity: 1.0,
        }
      : {}

  const uniforms = { ...baseUniforms, ...glassUniforms }

  const uC1 = colorToRgb(color1)
  const uC2 = colorToRgb(color2)
  const uC3 = colorToRgb(color3)
  const rgbColors = {
    uC1r: { value: formatColor(uC1?.r) },
    uC1g: { value: formatColor(uC1?.g) },
    uC1b: { value: formatColor(uC1?.b) },
    uC2r: { value: formatColor(uC2?.r) },
    uC2g: { value: formatColor(uC2?.g) },
    uC2b: { value: formatColor(uC2?.b) },
    uC3r: { value: formatColor(uC3?.r) },
    uC3g: { value: formatColor(uC3?.g) },
    uC3b: { value: formatColor(uC3?.b) },
  }

  const uniformValues = Object.entries(uniforms).reduce<
    Record<string, { value: unknown }>
  >((acc, [name, value]) => {
    acc[name] = { value }
    return acc
  }, {})

  const allUniforms = { ...uniformValues, ...rgbColors }

  const reflection =
    typeof props.reflection === 'number' ? props.reflection : 0.1

  const materialConfig: THREE.MeshPhysicalMaterialParameters = {
    userData: allUniforms,
    metalness: shader === 'glass' ? 0.0 : 0.2,
    roughness: shader === 'glass' ? 0.1 : 1 - reflection,
    side: THREE.DoubleSide,
  }

  if (shader === 'glass') {
    materialConfig.transparent = true
    materialConfig.opacity = 0.3
    materialConfig.transmission = 0.9
    materialConfig.thickness = 0.5
    materialConfig.clearcoat = 1.0
    materialConfig.clearcoatRoughness = 0.0
    materialConfig.ior = 1.5
    materialConfig.envMapIntensity = 1.0
  }

  const material = new THREE.MeshPhysicalMaterial(materialConfig)
  material.onBeforeCompile = (s: THREE.WebGLProgramParametersWithUniforms) => {
    s.uniforms = { ...s.uniforms, ...allUniforms }
    s.vertexShader = vertex
    s.fragmentShader = fragment
  }
  return material
}

/**
 * ## applyColors
 *
 * Mutates the live colour uniforms (`uC1r…uC3b`, the `colors`
 * array, and the glass `uColor*`) in place so changing a colour
 * never triggers a shader recompile.
 */
function applyColors(material: THREE.MeshPhysicalMaterial, props: MeshT): void {
  const color1 = props.color1 || '#ff5005'
  const color2 = props.color2 || '#dbba95'
  const color3 = props.color3 || '#d0bce1'
  const data = material.userData

  const c1 = colorToRgb(color1)
  const c2 = colorToRgb(color2)
  const c3 = colorToRgb(color3)
  setUniform(data, 'uC1r', formatColor(c1?.r))
  setUniform(data, 'uC1g', formatColor(c1?.g))
  setUniform(data, 'uC1b', formatColor(c1?.b))
  setUniform(data, 'uC2r', formatColor(c2?.r))
  setUniform(data, 'uC2g', formatColor(c2?.g))
  setUniform(data, 'uC2b', formatColor(c2?.b))
  setUniform(data, 'uC3r', formatColor(c3?.r))
  setUniform(data, 'uC3g', formatColor(c3?.g))
  setUniform(data, 'uC3b', formatColor(c3?.b))

  setUniform(data, 'colors', [color1, color2, color3])
  setUniform(data, 'uColor1', c1)
  setUniform(data, 'uColor2', c2)
  setUniform(data, 'uColor3', c3)
}
