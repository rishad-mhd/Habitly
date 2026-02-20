export const palette = {
  // Common
  white: '#FFFFFF',
  black: '#000000',
  red: '#FF3B30',
  green: '#34C759',
  blue: '#007AFF',
  gray: '#8E8E93',

  // Custom Premium Colors
  slate50: '#F8FAFC',
  slate100: '#F1F5F9',
  slate200: '#E2E8F0',
  slate300: '#CBD5E1',
  slate400: '#94A3B8',
  slate500: '#64748B',
  slate600: '#475569',
  slate700: '#334155',
  slate800: '#1E293B',
  slate900: '#0F172A',
  slate950: '#020617',

  violet500: '#8B5CF6',
  violet600: '#7C3AED',
};

export const lightTheme = {
  background: palette.white,
  surface: palette.slate50,
  surfaceElevated: palette.white,
  text: palette.slate900,
  textSecondary: palette.slate500,
  primary: palette.violet600,
  border: palette.slate200,
  error: palette.red,
  success: palette.green,
  divider: palette.slate100,
};

export const darkTheme = {
  background: palette.slate950,
  surface: palette.slate900,
  surfaceElevated: palette.slate800,
  text: palette.slate50,
  textSecondary: palette.slate400,
  primary: palette.violet500,
  border: palette.slate800,
  error: palette.red,
  success: palette.green,
  divider: palette.slate800,
};

export type ThemeColors = typeof lightTheme;
