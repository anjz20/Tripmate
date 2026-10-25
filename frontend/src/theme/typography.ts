import { TextStyle, Platform } from 'react-native';

const serifFont = Platform.select({
  ios: 'Playfair Display',
  android: 'serif',
  default: 'serif',
});

const sansFont = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: 'System',
});

export const typography: { [key: string]: TextStyle } = {
  display: {
    fontFamily: serifFont,
    fontSize: 38,
    lineHeight: 46,
    fontWeight: '700',
    letterSpacing: -0.8,
  },
  headlineLg: {
    fontFamily: serifFont,
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  headlineMd: {
    fontFamily: serifFont,
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  headlineSm: {
    fontFamily: serifFont,
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
  },
  titleLg: {
    fontFamily: sansFont,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
  },
  titleMd: {
    fontFamily: sansFont,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
  },
  bodyLg: {
    fontFamily: sansFont,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
  },
  bodyMd: {
    fontFamily: sansFont,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '400',
  },
  bodySm: {
    fontFamily: sansFont,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '400',
  },
  labelLg: {
    fontFamily: sansFont,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  labelMd: {
    fontFamily: sansFont,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  labelSm: {
    fontFamily: sansFont,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
};
