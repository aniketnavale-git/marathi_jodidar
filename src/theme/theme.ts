import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const primaryColor = '#901c60';
export const primaryLight = '#fdf2f7';
export const accentColor = '#2e7d32'; // Verified / Active / Chat Green
export const screenBackground = '#f4f4f6'; // Neutral app-wide canvas

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: primaryColor,
    onPrimary: '#ffffff',
    primaryContainer: primaryLight,
    onPrimaryContainer: '#4a0b31',
    secondary: '#7e5264',
    onSecondary: '#ffffff',
    secondaryContainer: '#f6e7ee',
    onSecondaryContainer: '#311020',
    tertiary: accentColor,
    onTertiary: '#ffffff',
    tertiaryContainer: '#e8f5e9',
    onTertiaryContainer: '#002107',
    background: screenBackground,
    onBackground: '#1f1f24',
    surface: '#ffffff',
    onSurface: '#1f1f24',
    surfaceVariant: '#f0f0f4',
    onSurfaceVariant: '#666670',
    outline: '#8a8a93',
    outlineVariant: '#e6e6eb',
    error: '#ba1a1a',
    onError: '#ffffff',
  },
};
