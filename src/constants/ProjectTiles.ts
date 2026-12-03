// Bento-grid presentation for each project, keyed by project id.
// tier 1: large feature tile · tier 2: wide tile · tier 3: half-width logo tile · tier 4: small logo tile
export type ProjectTileConfig = {
  tier: 1 | 2 | 3 | 4
  logo: { width: number; height: number }
  /** Extra classes for the logo in tier 1/2 tiles, where it sits in the lower right. */
  logoClass?: string
}

export const PROJECT_TILES: Record<string, ProjectTileConfig> = {
  wisely: { tier: 1, logo: { width: 623, height: 800 }, logoClass: 'w-1/2 right-6 -bottom-6' },
  'nook-doku': { tier: 1, logo: { width: 800, height: 534 }, logoClass: 'w-4/5 -right-2 -bottom-3' },
  boolder: { tier: 2, logo: { width: 1200, height: 500 }, logoClass: 'w-[130%] -right-2 -bottom-1' },
  aprl: { tier: 3, logo: { width: 4608, height: 4608 } },
  'event-planner': { tier: 3, logo: { width: 800, height: 682 } },
  'cocktail-finder': { tier: 4, logo: { width: 830, height: 927 } },
  uci: { tier: 4, logo: { width: 439, height: 491 } },
  scrapyard: { tier: 4, logo: { width: 800, height: 800 } },
  seance: { tier: 4, logo: { width: 120, height: 174 } },
}
