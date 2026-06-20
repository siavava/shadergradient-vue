import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('@shadergradient/vue', async () => {
  const { presets } =
    await import('../../../../packages/shadergradient/src/presets')
  return { presets }
})

const { useGradientStore } = await import('./gradient')

describe('useGradientStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('applies a preset by index', () => {
    const g = useGradientStore()
    g.applyPreset(0)
    expect(g.activePreset.value).toBe(0)
    expect(g.state.type).toBe('plane')
    expect(g.state.color1).toBe('#ff5005')

    g.applyPreset(1)
    expect(g.activePreset.value).toBe(1)
    expect(g.state.type).toBe('sphere')
  })

  it('sets a single parameter', () => {
    const g = useGradientStore()
    g.setParam('uStrength', 7)
    expect(g.state.uStrength).toBe(7)
  })

  it('parses a url into typed state', () => {
    const g = useGradientStore()
    g.applyUrl('?type=sphere&uSpeed=0.8&grain=off')
    expect(g.state.type).toBe('sphere')
    expect(g.state.uSpeed).toBe(0.8)
    expect(g.state.grain).toBe('off')
  })

  it('serialises state to a query string', () => {
    const g = useGradientStore()
    g.applyPreset(0)
    expect(g.queryString).toContain('color1=%23ff5005')
    expect(g.queryString).toContain('type=plane')
  })

  it('round-trips state through its own query string', () => {
    const g = useGradientStore()
    g.applyPreset(3)
    const serialised = g.queryString
    g.applyUrl(serialised)
    expect(g.queryString).toBe(serialised)
  })
})
