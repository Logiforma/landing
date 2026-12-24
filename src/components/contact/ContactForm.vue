<script setup lang="ts">
import { nextTick, reactive, ref, watch } from 'vue'
import {
  EcoButton,
  EcoCard,
  EcoEmailField,
  EcoEmptyState,
  EcoFieldGrid,
  EcoNotice,
  EcoSelect,
  EcoTextField,
  EcoTextarea,
} from 'vue-ecosphere'
import { sendEnquiry, type SendResult } from '@/data/contact'

const form = reactive({
  name: '',
  email: '',
  company: '',
  product: null as string | null,
  message: '',
  leaveEmpty: '',
})

const productOptions = [
  { value: 'campus', label: 'Campus (schools & colleges)' },
  { value: 'channelpilot', label: 'ChannelPilot (Infor M3)' },
  { value: 'workforce', label: 'Workforce (HR & people ops)' },
  { value: 'nexus', label: 'Nexus (data infrastructure)' },
  { value: 'forge', label: 'Forge (custom builds)' },
  { value: 'multiple', label: 'Multiple / Platform' },
  { value: 'other', label: 'Something else' },
]

type Field = 'name' | 'email' | 'product' | 'message'
const errors = reactive<Partial<Record<Field, string>>>({})
const submitted = ref(false)
const sending = ref(false)
const problem = ref('')

const PROBLEMS: Record<Exclude<SendResult, 'sent'>, string> = {
  invalid: 'Please check your name, email address and message, then send it again.',
  busy: 'We have had a lot of messages in the last hour. Please try again later.',
  failed: 'Please check your connection and try again in a moment.',
}
const MESSAGE_MAX = 5000

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(): boolean {
  errors.name = form.name.trim() ? undefined : 'Enter your name.'
  errors.email = !form.email.trim()
    ? 'Enter your email address.'
    : EMAIL.test(form.email.trim())
      ? undefined
      : 'Enter an address like you@company.com.'
  errors.product = form.product ? undefined : 'Choose the product you are interested in.'
  errors.message = !form.message.trim()
    ? 'Tell us about your project or challenge.'
    : form.message.trim().length > MESSAGE_MAX
      ? `Keep your message under ${MESSAGE_MAX} characters.`
      : undefined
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
  if (sending.value) return
  problem.value = ''
  if (!validate()) {
    // Like native validation did: take the user to the first field to fix.
    await nextTick()
    formEl.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  sending.value = true
  const result = await sendEnquiry({
    name: form.name.trim(),
    email: form.email.trim(),
    company: form.company.trim(),
    product: form.product!,
    message: form.message.trim(),
    leave_empty: form.leaveEmpty,
  })
  sending.value = false
  if (result === 'sent') submitted.value = true
  else problem.value = PROBLEMS[result]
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
      <!-- People never see or reach this field; a script that fills in every field does. -->
      <div class="lf-contact-form__trap" aria-hidden="true">
        <input
          v-model="form.leaveEmpty"
          type="text"
          name="leave_empty"
          tabindex="-1"
          autocomplete="off"
        />
      </div>
      <div class="lf-contact-form__submit">
        <EcoNotice
          v-if="problem"
          class="lf-contact-form__problem"
          tone="danger"
          role="alert"
          title="Your message was not sent"
        >
          {{ problem }} What you wrote is still here.
        </EcoNotice>
        <EcoButton type="submit" variant="primary" wide :loading="sending">Send message</EcoButton>
      </div>
    </form>
  </EcoCard>
</template>

<style scoped>
.lf-contact-form__submit {
  margin-top: var(--sp-24);
}

.lf-contact-form__problem {
  margin-bottom: var(--sp-16);
}

.lf-contact-form__trap {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
</style>
