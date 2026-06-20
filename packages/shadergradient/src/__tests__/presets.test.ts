import { describe, it, expect } from 'vitest'
import { presets, presetsArray } from '../presets'

describe('presets', () => {
  it('exposes the ten named presets', () => {
    expect(Object.keys(presets)).toHaveLength(10)
    expect(presets.halo).toBeDefined()
    expect(presets.cottonCandy).toBeDefined()
  })

  it('gives every preset a title, colour and props', () => {
    for (const preset of presetsArray) {
      expect(typeof preset.title).toBe('string')
      expect(typeof preset.color).toBe('string')
      expect(preset.props).toBeTypeOf('object')
    }
  })

  it('keeps the halo preset on the default orange palette', () => {
    expect(presets.halo!.props.color1).toBe('#ff5005')
    expect(presets.halo!.props.type).toBe('plane')
  })
})
