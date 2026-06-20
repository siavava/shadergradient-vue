export function degToRad(deg: number) {
  return deg * (Math.PI / 180)
}

export * from './color'

export function dToR(d: number) {
  return (d / 180) * Math.PI
}
export function dToRArr(degrees: number[]) {
  return degrees.map((d) => dToR(d))
}

export function formatUrlString(urlString: string) {
  return urlString
    .replace('http://localhost:3001/customize', '')
    .replace('https://shadergradient.co/customize', '')
    .replace('https://www.shadergradient.co/customize', '')
}

export function formatFramerProps({
  position,
  rotation,
  cameraAngle,
  noise,
  canvas,
  ...rest
}: any) {
  const { positionX, positionY, positionZ } = position || {}
  const { rotationX, rotationY, rotationZ } = rotation || {}
  const { cAzimuthAngle, cPolarAngle } = cameraAngle || {}
  const { uDensity, uStrength } = noise || {}
  const {
    pixelDensity,
    fov,
    preserveDrawingBuffer,
    powerPreference,
  } = canvas || {}

  const parsedPowerPreference =
    powerPreference && powerPreference !== 'default'
      ? powerPreference
      : undefined

  return {
    positionX,
    positionY,
    positionZ,
    rotationX,
    rotationY,
    rotationZ,
    cAzimuthAngle,
    cPolarAngle,
    uDensity,
    uStrength,
    pixelDensity,
    fov,
    preserveDrawingBuffer,
    powerPreference: parsedPowerPreference,
    ...rest,
  }
}

type CanvasPropSources = {
  queryPixelDensity?: number
  queryFov?: number
  queryPreserveDrawingBuffer?: boolean
  queryPowerPreference?: WebGLPowerPreference
  props: any
  defaultPixelDensity?: number
  defaultFov?: number
}

export function mergeCanvasProps({
  queryPixelDensity,
  queryFov,
  queryPreserveDrawingBuffer,
  queryPowerPreference,
  props,
  defaultPixelDensity = 1,
  defaultFov = 45,
}: CanvasPropSources) {
  const flattened = formatFramerProps(props)

  return {
    pixelDensity:
      queryPixelDensity ??
      flattened.pixelDensity ??
      props.pixelDensity ??
      defaultPixelDensity,
    fov: queryFov ?? flattened.fov ?? props.fov ?? defaultFov,
    preserveDrawingBuffer:
      queryPreserveDrawingBuffer ??
      flattened.preserveDrawingBuffer ??
      props.preserveDrawingBuffer,
    powerPreference:
      queryPowerPreference ??
      flattened.powerPreference ??
      props.powerPreference,
  }
}

export * from './platform'
