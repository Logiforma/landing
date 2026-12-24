import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { products } from '@/data/products'

// These lists are kept by hand, so a new product is easy to leave out.
describe('every product is listed', () => {
  it.each(['scripts/generate-sitemap.ts', 'src/components/FooterSection.vue', 'src/components/NavBar.vue'])(
    'links to each product page in %s',
    (file) => {
      const source = readFileSync(file, 'utf8')
      const missing = products.filter((p) => !new RegExp(`['"]${p.slug}['"]`).test(source))
      expect(missing.map((p) => p.name)).toEqual([])
    },
  )

  it("names each product in the page's search and link-preview descriptions", () => {
    const html = readFileSync('index.html', 'utf8')
    const descriptions = [...html.matchAll(/(?:name|property)="(?:og:|twitter:)?description" content="([^"]+)"/g)]
    expect(descriptions).toHaveLength(3)
    for (const [, text] of descriptions) for (const p of products) expect(text).toContain(p.name)
  })
})
