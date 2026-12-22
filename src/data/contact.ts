import { authUrl } from './links'

export interface Enquiry {
  name: string
  email: string
  company: string
  product: string
  message: string
  /** The form's hidden field. Only a script fills it in. */
  leave_empty: string
}

export type SendResult = 'sent' | 'invalid' | 'busy' | 'failed'

const TIMEOUT_MS = 20_000

/** The login service's API takes enquiries and emails them to the team. */
function contactUrl(): string {
  const base = import.meta.env.VITE_AUTH_API_URL || authUrl().replace('://auth.', '://api.auth.')
  return `${base}/contact`
}

/** `sent` only when the service has accepted the enquiry; anything else is a failure to show. */
export async function sendEnquiry(enquiry: Enquiry): Promise<SendResult> {
  const abort = new AbortController()
  const timer = setTimeout(() => abort.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(contactUrl(), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(enquiry),
      signal: abort.signal,
    })
    if (response.status === 202) return 'sent'
    if (response.status === 422) return 'invalid'
    if (response.status === 429) return 'busy'
    return 'failed'
  } catch {
    return 'failed'
  } finally {
    clearTimeout(timer)
  }
}
