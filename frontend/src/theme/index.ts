import type { ThemeConfig } from 'antd';

export const colors = {
  primary: '#32A041',
  primaryLight: '#4DB85A',
  primaryDark: '#267A32',
  primaryBg: '#ecfdf5',
  primaryBgHover: 'rgba(50,160,65,0.1)',

  danger: '#CD191E',
  dangerBg: 'rgba(205,25,30,0.08)',

  accent: '#1d9bf0',
  accentBg: 'rgba(29,155,240,0.1)',

  textPrimary: '#0f1419',
  textSecondary: '#536471',
  textMuted: 'rgba(0,0,0,0.45)',

  bgBase: '#f5f7fa',
  bgCard: '#ffffff',
  bgCardHover: '#f7f9f9',

  border: '#edf2f7',
  borderLight: 'rgba(0,0,0,0.04)',
  borderMedium: '#e2e8f0',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const borderRadius = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  pill: 20,
  circle: '50%',
} as const;

export const typography = {
  fontFamily: "'Inter', system-ui, Avenir, Helvetica, Arial, sans-serif",
  fontSize: {
    xs: 12,
    sm: 13,
    base: 14,
    md: 15,
    lg: 16,
    xl: 18,
    '2xl': 20,
    '3xl': 24,
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  lineHeight: {
    tight: 1.3,
    base: 1.5,
    relaxed: 1.6,
  },
} as const;

export const shadows = {
  sm: '0 1px 2px rgba(0,0,0,0.05)',
  md: '0 4px 12px rgba(0,0,0,0.06)',
  lg: '0 8px 24px rgba(0,0,0,0.08)',
  xl: '0 20px 40px rgba(0,0,0,0.1)',
  card: '0 20px 40px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.02)',
} as const;


export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: colors.primary,
    colorError: colors.danger,
    borderRadius: borderRadius.sm,
    fontFamily: typography.fontFamily,
    colorBgBase: colors.bgBase,
    colorTextBase: colors.textPrimary,
    colorBorder: colors.borderMedium,
  },
  components: {
    Button: {
      borderRadius: borderRadius.pill,
      fontWeight: typography.fontWeight.semibold,
    },
    Input: {
      borderRadius: borderRadius.md,
    },
    Card: {
      borderRadius: borderRadius.lg,
    },
  },
};
