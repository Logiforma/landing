import type { IconName } from 'vue-ecosphere'

/** The RemixIcon glyph that stands for each product in navigation, chips and cards. */
const icons: Record<string, IconName> = {
  campus: 'graduation-cap-line',
  channelpilot: 'share-line',
  workforce: 'team-line',
  nexus: 'database-2-line',
  forge: 'sparkling-line',
}

export function productIcon(id: string): IconName {
  return icons[id] ?? 'layout-grid-line'
}
