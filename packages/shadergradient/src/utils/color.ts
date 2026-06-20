type Rgb = { r: number; g: number; b: number }

function hexToRgb(hex: string): Rgb | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: parseInt(result[1]!, 16),
        g: parseInt(result[2]!, 16),
        b: parseInt(result[3]!, 16),
      }
    : null
}

function rgbStringToRgb(rgbString: string): Rgb | null {
  const result = rgbString.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/)
  return result
    ? {
        r: parseInt(result[1]!),
        g: parseInt(result[2]!),
        b: parseInt(result[3]!),
      }
    : null
}

export function colorToRgb(color: string): Rgb | null {
  if (color.startsWith('#')) {
    return hexToRgb(color)
  } else if (color.startsWith('rgb')) {
    return rgbStringToRgb(color)
  } else {
    throw new Error('Invalid color format')
  }
}

export function formatColor(color = 0): number {
  return color / 255
}
