## UI

The UI system is **vue-ecosphere** (npm, docs at ecosphere.dev) — the only one allowed here.
It is registered in `src/main.ts`, and `vue-ecosphere/styles.css` is imported before
`src/assets/main.css`. Use the `ecosphere` skill for the component API.

- Generic UI comes from Eco components (import them per file for type checking); marketing
  composites (`src/components/shared/`, heroes, product cards, bento art, pricing) are built
  from Eco parts and tokens.
- Ecosphere's own look: its type classes (`display-1/2/3`, `eyebrow`, `subhead`, `body`,
  `body-sm`, `caption`, `num`) and tokens only. No hard-coded colours, fonts, shadows or
  radii, no font CDN links, no other UI kit; `main.css` stays layout glue.
- Prefix app classes with `lf-`: Ecosphere styles short global class names (`.hero`,
  `.card`, `.plan`, `.step`, `.tag`…) and scoped styles do not protect against them.
- `shared/RouteButton.vue` / `shared/RouteLink.vue` are workarounds until vue-ecosphere
  releases router-aware `to` (bacon-delight/vue-ecosphere#17, #19); then switch to
  `<EcoButton :to>` / `<EcoLink :to>` and delete them, together with the
  `aria-current` rule in `nav/DesktopNav.vue`.
- If Ecosphere lacks something, fix or add it upstream in vue-ecosphere, release, then use it.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- ALWAYS read graphify-out/GRAPH_REPORT.md before reading any source files, running grep/glob searches, or answering codebase questions. The graph is your primary map of the codebase.
- IF graphify-out/wiki/index.md EXISTS, navigate it instead of reading raw files
- For cross-module "how does X relate to Y" questions, prefer `graphify query "<question>"`, `graphify path "<A>" "<B>"`, or `graphify explain "<concept>"` over grep — these traverse the graph's EXTRACTED + INFERRED edges instead of scanning files
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
