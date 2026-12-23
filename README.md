# Logiforma — Landing

The public marketing website for Logiforma (**logiforma.com** in production, **logiforma.dev** in development). A Vue 3 + Vite
single-page app that presents the product suite — Campus, ChannelPilot,
Workforce, Nexus and Forge — along with pricing, company and contact pages.
It has no backend of its own; the contact form posts to Logiforma's login API, which must accept a
product option before the form offers it.

## Short description

> Marketing site for the Logiforma platform, built with Vue 3 + Vite and
> deployed to S3 + CloudFront via the Atlas infrastructure contract.

## Tech stack

- **Vue 3** (Composition API, `<script setup>`) + **TypeScript**
- **[vue-ecosphere](https://ecosphere.dev/)** — the Logiforma design system and the
  only UI system here (see [UI](#ui) below)
- **Vite** for the dev server and production bundling
- **vue-router** for client-side routing
- **ESLint** + **oxlint** / **oxfmt** for linting and formatting
- Sitemap generated at build time from the route table

## Project structure

```
src/
  App.vue                 # Root layout (NavBar + <RouterView> + FooterSection + EcoToaster)
  main.ts                 # App bootstrap: router, Ecosphere plugin, styles
  assets/main.css         # Layout glue only (page width, section rhythm, reveal)
  router/                 # Routes and per-route SEO meta
  data/products/          # Single source of truth for the product suite
  components/
    NavBar.vue            # Top bar: products menu (EcoMenu), mobile drawer (EcoDrawer)
    FooterSection.vue     # Site footer
    ProductPage.vue       # Data-driven product detail template
    ProductIcon.vue       # Per-product RemixIcon (map in productIcons.ts)
    shared/               # Marketing composites built from Eco components and tokens
  views/
    HomeView.vue          # Landing page
    ProductsView.vue      # Product suite overview (bento grid)
    PricingView.vue       # Cross-product pricing summary
    AboutView.vue         # Company page
    ContactView.vue       # Get a demo / contact
    PrivacyView.vue       # Privacy policy
    TermsView.vue         # Terms of service
    products/             # Thin per-product wrappers over ProductPage
scripts/
  generate-sitemap.ts     # Emits dist/sitemap.xml after build
```

Products are defined once in [`src/data/products/`](src/data/products/).
Adding a product there flows automatically into the home grid, products page,
pricing summary and navigation — you only need to add a route and a
`views/products/*View.vue` wrapper.

## UI

Every screen is built from [`vue-ecosphere`](https://www.npmjs.com/package/vue-ecosphere)
(registered globally in `main.ts`, with `vue-ecosphere/styles.css` imported before
`assets/main.css`) in Ecosphere's own look: its fonts, colours and icons (RemixIcon) ship
with the package, so there are no font CDN links, brand colour variables or other UI kits.

- Use Eco components for generic UI (buttons, cards, fields, menus, drawers, disclosures,
  badges, KPIs, toasts). Import them per file so they are type-checked.
- Use Ecosphere's type classes (`display-1/2/3`, `eyebrow`, `subhead`, `body`, `body-sm`,
  `caption`, `num`) and tokens (`var(--accent)`, `var(--sp-24)`, `var(--r-md)`…). Never
  hard-code colours, fonts, shadows or radii; app CSS is layout glue only.
- Marketing composites (page heroes, section headers, product cards, bento illustrations,
  pricing) live in `src/components/shared/` and the page folders, built from Eco parts.
- App classes take an `lf-` prefix: `vue-ecosphere/styles.css` styles many short global
  class names (`.hero`, `.card`, `.plan`, `.tag`…), and scoped styles do not protect you.
- `shared/RouteButton.vue` and `shared/RouteLink.vue` wrap EcoButton / EcoLink in
  RouterLink until vue-ecosphere ships the router-aware `to` prop
  ([#17](https://github.com/bacon-delight/vue-ecosphere/pull/17),
  [#19](https://github.com/bacon-delight/vue-ecosphere/pull/19)); then use `<EcoButton :to>`.
- If Ecosphere lacks something, add it to vue-ecosphere and release it rather than
  hand-rolling it here.

## Getting started

Requires Node `^20.19.0 || >=22.12.0`.

```sh
npm install
```

### Develop (hot reload)

```sh
npm run dev
```

### Type-check, build and generate the sitemap

```sh
npm run build
```

### Preview the production build

```sh
npm run preview
```

### Test

```sh
npm test
```

`tests/products.spec.ts` checks the product data; `tests/pages.spec.ts` renders every
route with Ecosphere and fails on any Vue warning.

### Lint and format

```sh
npm run lint
npm run format
```

## Deployment

Deployment is automated via GitHub Actions
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) — pushing to a
tracked branch builds and ships the site:

| Branch | Environment |
| ------ | ----------- |
| `dev`  | `dev`       |
| `main` | `PROD`      |

This repo **does not create any AWS resources**. Infrastructure (the S3 bucket,
CloudFront distribution, ACM certificate, Cloudflare DNS and the OIDC deploy
role) is owned by the `Logiforma/atlas` repository. The workflow:

1. Runs `npm ci`, tests and the build without AWS credentials. Pull requests stop here.
2. Downloads that build in the deployment job and assumes the Atlas `landing-deployer` role via GitHub OIDC.
3. Reads the bucket, distribution ID and production URL from the Atlas SSM contract at
   `/logiforma/<env>/landing/*`.
4. Uploads fingerprinted assets first and publishes `index.html` last (immutable caching for fingerprinted `assets/`,
   revalidate-always for `index.html` and other files).
5. Invalidates the CloudFront cache and verifies that the site serves this build's HTML.

Manual deployments use the selected branch. Only `main` and `dev` may deploy.
During the first production rollout, Atlas supplies a CloudFront preview URL
until the domain handoff is complete. See the
[Atlas rollout guide](https://github.com/Logiforma/atlas/blob/main/docs/LANDING_PRODUCTION.md).

Atlas must be deployed for the target environment **before** the first Landing
deploy, and the environment's `AWS_ROLE_ARN` secret must point at the Atlas
`logiforma-landing-deployer-<env>` role.

## IDE setup

[VS Code](https://code.visualstudio.com/) +
[Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
(disable Vetur). Type checking uses `vue-tsc` in place of `tsc`.
