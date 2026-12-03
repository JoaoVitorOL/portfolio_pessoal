import { Platform } from 'react-native';

export const colors = {
  // Dark Tech Profissional (#0F172A base)
  bgPrimary: '#0B1120',       // Deep slate navy background
  bgSecondary: '#0F172A',     // Main surface
  bgCard: '#1E293B',          // Elevated card surface
  bgCardHover: '#263449',     // Interactive card hover/press
  bgCardSubtle: '#162032',    // Nested block / accordion body
  bgHeader: 'rgba(15, 23, 42, 0.92)',
  bgFooter: '#090E1A',

  // Borders & Dividers
  borderSubtle: '#1E293B',
  borderDefault: '#334155',
  borderAccent: '#06B6D4',    // Cyan accent border

  // Accents
  accentPrimary: '#06B6D4',   // Vibrant cyan
  accentSecondary: '#10B981', // Emerald highlight
  accentGlow: 'rgba(6, 182, 212, 0.16)',
  accentSoft: 'rgba(6, 182, 212, 0.10)',
  markBg: 'rgba(6, 182, 212, 0.18)',
  markBorder: 'rgba(6, 182, 212, 0.45)',
  markText: '#67E8F9',

  // Typography
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  textLink: '#38BDF8',

  // Semantic
  badgeBg: '#0F172A',
  badgeBorder: '#334155',
  white: '#FFFFFF',
};

export const fonts = {
  sans: Platform.select({
    web: "'Inter', 'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    default: undefined,
  }),
  serif: Platform.select({
    web: "'Merriweather', Georgia, serif",
    default: undefined,
  }),
  mono: Platform.select({
    web: "'JetBrains Mono', 'Fira Code', monospace",
    default: 'monospace',
  }),
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};
