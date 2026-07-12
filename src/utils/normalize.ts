
const bs = String.fromCharCode(92);
const accentPattern = new RegExp('[' + bs + 'u0300-' + bs + 'u036f]', 'g');

export const norm = (value: string) => value.normalize('NFD').replace(accentPattern, '').toLowerCase();
