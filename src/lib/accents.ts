export type AccentKey = 'teal' | 'vermilion' | 'ochre' | 'cobalt';

export interface AccentTokens {
  name: string;
  solid: string;
  softBg: string;
  softBorder: string;
  onDark: string;
  onFolio: string;
  shadow: string;
}

export const ACCENTS: Record<AccentKey, AccentTokens> = {
  teal: {
    name: 'Arcane Teal',
    solid: 'var(--accent-teal)',
    softBg: 'var(--wash-teal)',
    softBorder: 'var(--border-teal)',
    onDark: 'var(--accent-teal)',
    onFolio: 'var(--accent-teal-ink)',
    shadow: 'var(--accent-teal)',
  },
  vermilion: {
    name: 'Poster Vermilion',
    solid: 'var(--accent-vermilion)',
    softBg: 'var(--wash-vermilion)',
    softBorder: 'var(--border-vermilion)',
    onDark: 'var(--accent-vermilion)',
    onFolio: 'var(--accent-vermilion-ink)',
    shadow: 'var(--accent-vermilion)',
  },
  ochre: {
    name: 'Norvik Ochre',
    solid: 'var(--accent-ochre)',
    softBg: 'var(--wash-ochre)',
    softBorder: 'var(--border-ochre)',
    onDark: 'var(--accent-ochre)',
    onFolio: 'var(--accent-ochre-ink)',
    shadow: 'var(--accent-ochre)',
  },
  cobalt: {
    name: 'Ink Cobalt',
    solid: 'var(--accent-cobalt)',
    softBg: 'var(--wash-cobalt)',
    softBorder: 'var(--border-cobalt)',
    onDark: 'var(--accent-cobalt)',
    onFolio: 'var(--accent-cobalt-ink)',
    shadow: 'var(--accent-cobalt)',
  },
};

export function getAccent(key: AccentKey): AccentTokens {
  return ACCENTS[key];
}
