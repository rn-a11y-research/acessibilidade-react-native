import { MD3LightTheme } from 'react-native-paper';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#000000',
    onPrimary: '#FFFFFF',
    primaryContainer: '#1F1F1F',
    onPrimaryContainer: '#FFFFFF',
    secondary: '#5C5C5C',
    onSecondary: '#FFFFFF',
    background: '#FFFFFF',
    onBackground: '#0A0A0A',
    surface: '#FFFFFF',
    onSurface: '#0A0A0A',
    surfaceVariant: '#F2F2F2',
    onSurfaceVariant: '#3D3D3D',
    outline: '#9E9E9E',
    outlineVariant: '#D9D9D9',
  },
};

export const palette = {
  black: '#0A0A0A',
  white: '#FFFFFF',
  grey900: '#1F1F1F',
  grey700: '#3D3D3D',
  grey500: '#5C5C5C',
  grey300: '#9E9E9E',
  grey200: '#D9D9D9',
  grey100: '#F2F2F2',
};
