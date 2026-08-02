// Knowledge versioning — Knowledge Asset Engineering v3.1
//
// The framework version and the knowledge itself are versioned separately.
// Bumping a domain pack (Airport A5 → A6) signals a content refresh without
// touching the framework version. The audit reports pages lagging behind the
// current pack so refresh work is visible rather than guessed at.

export const KNOWLEDGE_ASSET_VERSION = '3.1';

/** Current pack versions — the baseline every route is measured against. */
export const CURRENT_PACKS = {
  knowledgePack: 'KP-2026-08',
  airport: 'A5',
  industrial: 'I2',
  pilgrim: 'P3',
  port: 'PT1',
  railway: 'R2',
  corporate: 'C2',
  temple: 'T1',
  tourism: 'TR1',
  metro: 'M1',
} as const;

export type KnowledgePackName = keyof Omit<typeof CURRENT_PACKS, 'knowledgePack'>;

export interface KnowledgePacks {
  /** Knowledge Asset framework version, e.g. "3.1". */
  assetVersion: string;
  /** Knowledge pack generation, e.g. "KP-2026-08". */
  knowledgePack: string;
  /** Domain pack versions actually consumed by this page. */
  packs: Partial<Record<KnowledgePackName, string>>;
}

/** Pack names that are behind the current baseline. */
export const lagBehindCurrent = (kp?: KnowledgePacks): string[] => {
  if (!kp) return [];
  const lag: string[] = [];
  if (kp.knowledgePack !== CURRENT_PACKS.knowledgePack) lag.push('knowledgePack');
  for (const [name, version] of Object.entries(kp.packs)) {
    if (CURRENT_PACKS[name as KnowledgePackName] !== version) lag.push(name);
  }
  return lag;
};
