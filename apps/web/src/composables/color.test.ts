import { describe, it, expect } from 'vitest'
import { hexToHsv, hsvToHex, isValidHex } from './color'

describe('isValidHex', () => {
  it('accepts 3- and 6-digit hex', () => {
    expect(isValidHex('#fff')).toBe(true)
    expect(isValidHex('#ff5005')).toBe(true)
  })

  it('rejects malformed values', () => {
    expect(isValidHex('ff5005')).toBe(false)
    expect(isValidHex('#xyz')).toBe(false)
  })
})

describe('hsv ↔ hex', () => {
  it('maps primary colours', () => {
    expect(hsvToHex({ h: 0, s: 100, v: 100 })).toBe('#ff0000')
    expect(hsvToHex({ h: 120, s: 100, v: 100 })).toBe('#00ff00')
    expect(hsvToHex({ h: 240, s: 100, v: 100 })).toBe('#0000ff')
  })

  it('round-trips an arbitrary colour', () => {
    const hex = '#ff5005'
    expect(hsvToHex(hexToHsv(hex))).toBe(hex)
  })

  it('reads hue and saturation from a known colour', () => {
    const { h, s } = hexToHsv('#ff5005')
    expect(h).toBeCloseTo(18, 0)
    expect(s).toBeGreaterThan(95)
  })
})
