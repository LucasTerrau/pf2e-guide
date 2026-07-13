// Design tokens do PF2e Guide — estética "terminal / CLI" do protótipo.
// Fundo quase preto, acento âmbar/ouro, cartões escuros com borda sutil.

export const colors = {
  bg: '#0C0C0E',
  bgElevated: '#151517',
  card: '#18181B',
  cardBorder: '#2A2A2E',
  gold: '#E0AE4E',
  goldDim: '#8C6A2E',
  goldSoft: 'rgba(224,174,78,0.12)',
  text: '#F2EFE6',
  textMuted: '#9B968A',
  textFaint: '#67635B',
  heart: '#D6564A',
  tab: '#0A0A0C',

  // paleta de tags por categoria
  green: '#5AA469', // Comum / Divino / Cura
  greenSoft: 'rgba(90,164,105,0.14)',
  blue: '#5A8BB0', // Arcano / Percepção
  blueSoft: 'rgba(90,139,176,0.14)',
  purple: '#9678C4', // Oculto / Magia
  purpleSoft: 'rgba(150,120,196,0.14)',
  red: '#C4635A', // Complexidade / Fogo / Combate
  redSoft: 'rgba(196,99,90,0.14)',
  amberSoft: 'rgba(224,174,78,0.16)',
};

// contraste alto (tecnologia assistiva) — sobrepõe alguns tokens
export const highContrast = {
  bg: '#000000',
  card: '#0A0A0A',
  cardBorder: '#FFFFFF',
  text: '#FFFFFF',
  textMuted: '#E8E8E8',
  gold: '#FFD452',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const radius = { sm: 6, md: 10, lg: 14, pill: 999 };

export const font = {
  mono: 'monospace', // títulos, comandos, números (estética terminal)
  size: { xs: 11, sm: 13, md: 15, lg: 18, xl: 22, xxl: 28 },
};
