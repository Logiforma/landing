<script setup lang="ts">
import { nextTick, reactive, ref, watch } from 'vue'
import {
  EcoButton,
  EcoCard,
  EcoEmailField,
  EcoEmptyState,
  EcoFieldGrid,
  EcoSelect,
  EcoTextField,
  EcoTextarea,
} from 'vue-ecosphere'

const form = reactive({
  name: '',
  email: '',
  company: '',
  product: null as string | null,
  message: '',
})

const productOptions = [
  { value: 'campus', label: 'Campus (schools & colleges)' },
  { value: 'channelpilot', label: 'ChannelPilot (Infor M3)' },
  { value: 'workforce', label: 'Workforce (HR & people ops)' },
  { value: 'nexus', label: 'Nexus (data infrastructure)' },
  { value: 'multiple', label: 'Multiple / Platform' },
  { value: 'other', label: 'Something else' },
]

type Field = 'name' | 'email' | 'product' | 'message'
const errors = reactive<Partial<Record<Field, string>>>({})
const submitted = ref(false)

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(): boolean {
  errors.name = form.name.trim() ? undefined : 'Enter your name.'
  errors.email = !form.email.trim()
    ? 'Enter your email address.'
    : EMAIL.test(form.email.trim())
      ? undefined
      : 'Enter an address like you@company.com.'
  errors.product = form.product ? undefined : 'Choose the product you are interested in.'
  errors.message = form.message.trim() ? undefined : 'Tell us about your project or challenge.'
  return !errors.name && !errors.email && !errors.product && !errors.message
}

// A shown error clears as soon as its field changes.
for (const field of ['name', 'email', 'product', 'message'] as const) {
  watch(
    () => form[field],
    () => {
      errors[field] = undefined
    },
  )
}

const formEl = ref<HTMLFormElement | null>(null)

async function handleSubmit() {
  if (!validate()) {
    // Like native validation did: take the user to the first field to fix.
    await nextTick()
    formEl.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  // Replace with API integration when backend is ready
  submitted.value = true
}
</script>

<template>
  <EcoCard class="fade-in">
    <EcoEmptyState
      v-if="submitted"
      icon="checkbox-circle-line"
      title="Message sent"
      text="Thanks for reaching out. We’ll get back to you within 24 hours."
      as="h3"
    />
    <form v-else ref="formEl" novalidate @submit.prevent="handleSubmit">
      <EcoFieldGrid first>
        <EcoTextField
          v-model="form.name"
          label="Name"
          placeholder="Your name"
          required
          autocomplete="name"
          :error="errors.name"
        />
        <EcoEmailField
          v-model="form.email"
          label="Email"
          placeholder="you@company.com"
          required
          :error="errors.email"
        />
      </EcoFieldGrid>
      <EcoFieldGrid>
        <EcoTextField
          v-model="form.company"
          label="Company"
          placeholder="Your company"
          autocomplete="organization"
        />
        <EcoSelect
          v-model="form.product"
          :options="productOptions"
          label="Product of interest"
          placeholder="Select a product"
          required
          :error="errors.product"
        />
      </EcoFieldGrid>
      <EcoTextarea
        v-model="form.message"
        label="Message"
        placeholder="Tell us about your project or challenge..."
        required
        :error="errors.message"
      />
      <div class="lf-contact-form__submit">
        <EcoButton type="submit" variant="primary" wide>Send message</EcoButton>
      </div>
    </form>
  </EcoCard>
</template>

<style scoped>
.lf-contact-form__submit {
  margin-top: var(--sp-24);
}
</style>
