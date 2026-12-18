import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import AuthLayout from './AuthLayout.vue'

const mountLayout = () => mount(AuthLayout, { slots: { default: '<form data-test="inner">Formulaire</form>' } })

describe('AuthLayout', () => {
  it('affiche le contenu du slot dans main', () => {
    const wrapper = mountLayout()
    expect(wrapper.get('main [data-test="inner"]').text()).toBe('Formulaire')
  })

  it('contient la marque en en-tête et le panneau avec le slogan exact', () => {
    const wrapper = mountLayout()
    expect(wrapper.get('header.auth-brand').text()).toContain('ReWind')
    expect(wrapper.get('[data-test="auth-panel"]').text()).toContain('Le journal de vos restaurations horlogères.')
  })

  it('affiche le logo de l’application dans le panneau (desktop) et dans l’en-tête (mobile), décoratif', () => {
    const wrapper = mountLayout()
    for (const selector of ['[data-test="auth-panel"] img.auth-logo-img', 'header.auth-brand img.auth-logo-img']) {
      const img = wrapper.get(selector)
      expect(img.attributes('src')).toBe('/logo_app.webp')
      expect(img.attributes('alt')).toBe('')
    }
  })

  it('le nom ReWind est écrit sous le logo, sans cadran dessiné dans le panneau', () => {
    const wrapper = mountLayout()
    expect(wrapper.get('[data-test="auth-panel"] .auth-logo').text()).toBe('ReWind')
    expect(wrapper.find('[data-test="auth-panel"] svg').exists()).toBe(false)
    expect(wrapper.text()).not.toContain('Watch Restoration Tracker')
  })

  it("n'introduit aucun titre (h1 à h6)", () => {
    expect(mountLayout().find('h1, h2, h3, h4, h5, h6').exists()).toBe(false)
  })

  it('le panneau a trois puces', () => {
    expect(mountLayout().findAll('[data-test="auth-panel"] li')).toHaveLength(3)
  })
})
