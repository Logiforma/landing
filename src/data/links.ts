// Unified login lives at auth.<this apex> — env-correct on logiforma.com
// and logiforma.dev alike; local dev falls back to the dev broker.
export function authUrl(): string {
  const host = window.location.hostname
  if (host === 'localhost' || host === '127.0.0.1') return 'https://auth.logiforma.dev'
  return `https://auth.${host.replace(/^www\./, '')}`
}

/** Sign-up on the broker, carrying the product the visitor is signing up for. */
export function signupUrl(product: string): string {
  return `${authUrl()}/?view=signup&product=${product}`
}
