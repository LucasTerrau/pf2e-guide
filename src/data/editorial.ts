
export type Ruleset = 'remaster' | 'legacy' | 'optional' | 'future';

export type EditorialMeta = {
  source: string;
  ruleset: Ruleset;
  reviewedAt: string;
};
