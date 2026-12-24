# Logiforma website

The public marketing site at [logiforma.com](https://logiforma.com): the product suite (Campus,
ChannelPilot, Workforce, Nexus and Forge), pricing, company, contact and legal pages. It is a static
single-page app with no backend of its own; the contact form posts to Logiforma's login API.

> Logiforma developers: start with the engineering guide on the [organisation page](https://github.com/Logiforma) (visible to members).

## Where things are

Vue 3 with TypeScript, Vite, Vue Router and [`vue-ecosphere`](https://ecosphere.dev), the only UI
system.

| Path | What |
|---|---|
| `src/router/index.ts` | Routes, and the title and description of each page |
| `src/data/products/` | Product copy, features and pricing, one file per product |
| `src/views/` | One file per page; `views/products/` are thin wrappers over `ProductPage.vue` |
| `src/components/ProductPage.vue` | The product page, built from the product data |
| `src/components/shared/` | Marketing parts built from Ecosphere components and tokens |
| `src/assets/main.css` | Layout only: page width, section rhythm, reveal |
| `scripts/generate-sitemap.ts` | Writes `dist/sitemap.xml` after a build |
| `index.html` | Default meta tags and structured data |

### Add a product

The home, pricing and product pages read `src/data/products/`. The rest is listed by hand:

1. Add the data file and include it in `src/data/products/index.ts`.
2. Add a view in `src/views/products/` and a route with its meta.
3. Add it to `src/components/NavBar.vue`, `src/components/FooterSection.vue`,
   `src/components/productIcons.ts` and the options in `src/components/contact/ContactForm.vue`.
   The API must accept the new option first.
4. Add an illustration in `src/components/products/art/` and an entry in
   `src/components/products/BentoGrid.vue`.
5. Add the page to `scripts/generate-sitemap.ts` and the product to `tests/products.spec.ts`.

## UI rules

- Use Ecosphere components for generic UI, and import them in the file that uses them so their props
  are type-checked.
- Use Ecosphere's type classes (`display-1`, `eyebrow`, `body`…) and tokens (`var(--accent)`,
  `var(--sp-24)`…). Never hard-code colours, fonts, shadows or radii, and add no font CDN links.
- Prefix app classes with `lf-`. Ecosphere's stylesheet uses many short global names (`.hero`,
  `.card`, `.plan`, `.tag`…), and scoped styles do not protect against them.
- For internal links use the `to` prop: `<EcoButton to="/products">`, `<EcoLink to="/about">`.
- If Ecosphere lacks something, add it to
  [vue-ecosphere](https://github.com/bacon-delight/vue-ecosphere) and release it first.

## Run it locally

Node `^20.19.0 || >=22.12.0`.

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check, build, sitemap
npm run preview   # serve the production build
```

No environment variables are needed. `VITE_AUTH_API_URL` points the contact form at another API; from
`localhost` the deployed one refuses it, and the form says the message was not sent.

## Test and lint

```sh
npm test          # vitest
npm run lint      # oxlint, then ESLint; both fix files in place
npm run format    # oxfmt on src/
```

`tests/pages.spec.ts` renders every route and fails on any Vue warning, or if a page does not have
exactly one `display-1` heading. `tests/products.spec.ts` checks the product data. CI runs the tests
and the build, not the linters.

## Deploy

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs the tests on every pull request,
and tests, builds and deploys on every push to `dev` or `main`.

- **Pushing to `main` publishes logiforma.com.** Pushing to `dev` publishes the development site.
- **`main` has a newer version of this workflow than `dev`.** Keep `main`'s version when you merge the two.

## Keep this current

If your change makes anything here wrong, fix this README in the same pull request.
