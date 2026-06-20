import { describe, it, expect } from 'vitest'
import {
  colorToRgb,
  formatColor,
  degToRad,
  dToR,
  dToRArr,
  formatUrlString,
} from '../utils'

describe('colorToRgb', () => {
  it('parses hex colours', () => {
    expect(colorToRgb('#ff5005')).toEqual({ r: 255, g: 80, b: 5 })
    expect(colorToRgb('#000000')).toEqual({ r: 0, g: 0, b: 0 })
  })

  it('parses rgb() strings', () => {
    expect(colorToRgb('rgb(10, 20, 30)')).toEqual({ r: 10, g: 20, b: 30 })
  })

  it('throws on an unknown format', () => {
    expect(() => colorToRgb('hsl(0,0,0)')).toThrow()
  })
})

describe('formatColor', () => {
  it('normalises a 0–255 channel to 0–1', () => {
    expect(formatColor(255)).toBe(1)
    expect(formatColor(0)).toBe(0)
    expect(formatColor()).toBe(0)
  })
})

describe('degrees to radians', () => {
  it('converts single values', () => {
    expect(dToR(180)).toBeCloseTo(Math.PI)
    expect(degToRad(90)).toBeCloseTo(Math.PI / 2)
  })

  it('converts arrays', () => {
    const [a, b] = dToRArr([180, 360])
    expect(a).toBeCloseTo(Math.PI)
    expect(b).toBeCloseTo(Math.PI * 2)
  })
})

describe('formatUrlString', () => {
  it('strips the shadergradient.co customize domain', () => {
    expect(
      formatUrlString('https://shadergradient.co/customize?type=plane')
    ).toBe('?type=plane')
  })

  it('leaves a bare query string untouched', () => {
    expect(formatUrlString('?type=sphere')).toBe('?type=sphere')
  })
})
