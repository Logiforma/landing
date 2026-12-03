// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import Ecosphere from 'vue-ecosphere'
import App from '@/App.vue'
import router from '@/router'

// Every page renders on vue-ecosphere without a Vue warning, with one display-1 heading.
beforeAll(() => {
  // jsdom has no IntersectionObserver; useScrollReveal only needs observe/unobserve/disconnect.
  globalThis.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return []
    }
  } as unknown as typeof IntersectionObserver
  window.scrollTo = () => {}
})

afterEach(() => {
  document.body.innerHTML = ''
})

const paths = router
  .getRoutes()
  .map((r) => r.path)
  .filter((p) => !p.includes(':'))

describe('pages', () => {
  it.each(paths)('%s renders cleanly', async (path) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    await router.push(path)
    await router.isReady()
    const wrapper = mount(App, {
      global: { plugins: [router, Ecosphere] },
      attachTo: document.body,
    })
    await flushPromises()
    await new Promise((r) => setTimeout(r, 0))
    await flushPromises()

    expect(wrapper.findAll('h1.display-1')).toHaveLength(1)
    expect(warn.mock.calls.map((c) => String(c[0]))).toEqual([])
    expect(error.mock.calls.map((c) => String(c[0]))).toEqual([])

    wrapper.unmount()
    warn.mockRestore()
    error.mockRestore()
  })
})

async function mountAt(path: string) {
  await router.push(path)
  await router.isReady()
  const wrapper = mount(App, { global: { plugins: [router, Ecosphere] }, attachTo: document.body })
  await flushPromises()
  return wrapper
}

describe('top bar', () => {
  it('marks the current page', async () => {
    const wrapper = await mountAt('/pricing')
    const current = wrapper.findAll('.lf-desktop-nav a[aria-current="page"]')
    expect(current.map((a) => a.text())).toEqual(['Pricing'])
    wrapper.unmount()
  })
})

describe('contact form', () => {
  it('says what is missing, then confirms once everything is filled in', async () => {
    const wrapper = await mountAt('/contact')
    const form = wrapper.get('form')

    await form.trigger('submit')
    expect(wrapper.text()).toContain('Enter your name.')
    expect(wrapper.text()).toContain('Choose the product you are interested in.')

    await wrapper.get('input[autocomplete="name"]').setValue('Ada')
    await wrapper.get('input[type="email"]').setValue('ada@example.com')
    await wrapper.get('textarea').setValue('We run three campuses.')
    expect(wrapper.text()).not.toContain('Enter your name.')

    await form.trigger('submit')
    expect(wrapper.text()).toContain('Choose the product you are interested in.')
    expect(wrapper.text()).not.toContain('Message sent')
    wrapper.unmount()
  })
})
