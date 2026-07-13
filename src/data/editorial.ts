// Metadados editoriais compartilhados por todo conteúdo do catálogo (cap. 3.1/13 do plano mestre).

export type Ruleset = 'remaster' | 'legacy' | 'optional' | 'future';

export type EditorialMeta = {
  source: string;
  ruleset: Ruleset;
  reviewedAt: string;
};
