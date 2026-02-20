import { Platform, TextStyle } from 'react-native';

export const families = {
  sans: Platform.select({
    ios: 'System',
    android: 'sans-serif',
    default: 'System',
  }),
};

export const weights: Record<string, TextStyle['fontWeight']> = {
  thin: '100',
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  black: '900',
};

export const sizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
};

export const variants = {
  h1: {
    fontSize: sizes['3xl'],
    lineHeight: 38,
    fontWeight: weights.bold,
  },
  h2: {
    fontSize: sizes['2xl'],
    lineHeight: 32,
    fontWeight: weights.bold,
  },
  h3: {
    fontSize: sizes.xl,
    lineHeight: 28,
    fontWeight: weights.semibold,
  },
  body: {
    fontSize: sizes.base,
    lineHeight: 24,
    fontWeight: weights.normal,
  },
  bodySm: {
    fontSize: sizes.sm,
    lineHeight: 20,
    fontWeight: weights.normal,
  },
  caption: {
    fontSize: sizes.xs,
    lineHeight: 16,
    fontWeight: weights.normal,
  },
  label: {
    fontSize: sizes.xs,
    lineHeight: 16,
    fontWeight: weights.medium,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
};

export type TypographyVariant = keyof typeof variants;
