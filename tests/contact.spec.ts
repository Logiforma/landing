// @vitest-environment jsdom
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Ecosphere, { EcoSelect } from 'vue-ecosphere'
import ContactForm from '@/components/contact/ContactForm.vue'
import { products } from '@/data/products'

const fetchMock = vi.fn()

beforeEach(() => {
  fetchMock.mockReset()
  vi.stubGlobal('fetch', fetchMock)
  vi.stubGlobal('location', { ...window.location, hostname: 'www.logiforma.com' })
})
afterEach(() => vi.unstubAllGlobals())

async function filled() {
  const form = mount(ContactForm, { global: { plugins: [Ecosphere] }, attachTo: document.body })
  await form.find('input[autocomplete="name"]').setValue(' Ana Ruiz ')
  await form.find('input[type="email"]').setValue('ana@example.com')
  form.findComponent(EcoSelect).vm.$emit('update:modelValue', 'campus')
  await form.find('textarea').setValue('We have 900 students.')
  return form
}

describe('contact form', () => {
  it('offers every product', () => {
    const form = mount(ContactForm, { global: { plugins: [Ecosphere] } })
    const offered = form.findComponent(EcoSelect).props('options').map((o) => (o as { value: string }).value)
    expect(offered).toEqual(expect.arrayContaining(products.map((p) => p.id)))
    form.unmount()
  })

  it('sends the enquiry, then says so', async () => {
    fetchMock.mockResolvedValue({ status: 202 })
    const form = await filled()
    await form.find('form').trigger('submit')
    await flushPromises()
    const [url, init] = fetchMock.mock.calls[0]!
    expect(url).toBe('https://api.auth.logiforma.com/contact')
    expect(JSON.parse(init.body)).toEqual({
      name: 'Ana Ruiz',
      email: 'ana@example.com',
      company: '',
      product: 'campus',
      message: 'We have 900 students.',
      leave_empty: '',
    })
    expect(form.text()).toContain('Message sent')
    form.unmount()
  })

  it.each([
    ['a refusal', () => Promise.resolve({ status: 503 }), 'try again in a moment'],
    ['a missing endpoint', () => Promise.resolve({ status: 404 }), 'try again in a moment'],
    ['too many messages', () => Promise.resolve({ status: 429 }), 'try again later'],
    ['refused details', () => Promise.resolve({ status: 422 }), 'check your name'],
    ['no connection', () => Promise.reject(new TypeError('Failed to fetch')), 'check your connection'],
  ])('never claims success on %s, and keeps the text', async (_name, answer, words) => {
    fetchMock.mockImplementation(answer)
    const form = await filled()
    await form.find('form').trigger('submit')
    await flushPromises()
    expect(form.text()).not.toContain('Message sent')
    expect(form.get('[role="alert"]').text()).toContain('Your message was not sent')
    expect(form.text()).toContain(words)
    expect((form.find('textarea').element as HTMLTextAreaElement).value).toBe('We have 900 students.')
    form.unmount()
  })

  it('sends once when submitted twice', async () => {
    fetchMock.mockReturnValue(new Promise(() => {}))
    const form = await filled()
    await form.find('form').trigger('submit')
    await form.find('form').trigger('submit')
    expect(fetchMock).toHaveBeenCalledTimes(1)
    form.unmount()
  })

  it('sends nothing until the form is complete', async () => {
    const form = mount(ContactForm, { global: { plugins: [Ecosphere] }, attachTo: document.body })
    await form.find('form').trigger('submit')
    await flushPromises()
    expect(fetchMock).not.toHaveBeenCalled()
    form.unmount()
  })
})
