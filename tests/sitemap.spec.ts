import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { products } from '@/data/products'

it('lists every product page in the sitemap', () => {
  const script = readFileSync('scripts/generate-sitemap.ts', 'utf8')
  for (const product of products) expect(script).toContain(`"${product.slug}"`)
})
