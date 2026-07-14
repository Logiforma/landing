# Logiforma — Landing

The public marketing website for Logiforma (**logiforma.dev**). A Vue 3 + Vite
single-page app that presents the product suite — Campus, ChannelPilot,
Workforce, Nexus and Forge — along with pricing, company and contact pages.

## Short description

> Marketing site for the Logiforma platform, built with Vue 3 + Vite and
> deployed to S3 + CloudFront via the Atlas infrastructure contract.

## Tech stack

- **Vue 3** (Composition API, `<script setup>`) + **TypeScript**
- **Vite** for the dev server and production bundling
- **vue-router** for client-side routing
- **ESLint** + **oxlint** / **oxfmt** for linting and formatting
- Sitemap generated at build time from the route table

## Project structure

```
src/
  App.vue                 # Root layout (NavBar + <RouterView> + FooterSection)
  main.ts                 # App bootstrap + router mount
  router/                 # Routes and per-route SEO meta
  data/products.ts        # Single source of truth for the product suite
  components/
    NavBar.vue            # Top nav + products dropdown
    FooterSection.vue     # Site footer
    ProductPage.vue       # Data-driven product detail template
    ProductIcon.vue       # Per-product graphical SVG icons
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

Products are defined once in [`src/data/products.ts`](src/data/products.ts).
Adding a product there flows automatically into the home grid, products page,
pricing summary and navigation — you only need to add a route and a
`views/products/*View.vue` wrapper.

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
| `main` | `prod`      |

This repo **does not create any AWS resources**. Infrastructure (the S3 bucket,
CloudFront distribution, ACM certificate, Cloudflare DNS and the OIDC deploy
role) is owned by the `Logiforma/atlas` repository. The workflow:

1. Assumes the Atlas `landing-deployer` role via GitHub OIDC.
2. Reads the bucket and distribution ID from the Atlas SSM contract at
   `/logiforma/<env>/landing/*`.
3. Syncs `dist/` to S3 (immutable caching for fingerprinted `assets/`,
   revalidate-always for `index.html` and other files).
4. Invalidates the CloudFront cache.

Atlas must be deployed for the target environment **before** the first Landing
deploy, and the environment's `AWS_ROLE_ARN` secret must point at the Atlas
`logiforma-landing-deployer-<env>` role.

## IDE setup

[VS Code](https://code.visualstudio.com/) +
[Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
(disable Vetur). Type checking uses `vue-tsc` in place of `tsc`.
