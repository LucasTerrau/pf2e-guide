// Normaliza acentos para busca tolerante a PT/EN — usado por todas as telas
// de lista com filtro de texto e pelo índice de busca global.

const bs = String.fromCharCode(92);
const accentPattern = new RegExp('[' + bs + 'u0300-' + bs + 'u036f]', 'g');

export const norm = (value: string) => value.normalize('NFD').replace(accentPattern, '').toLowerCase();
