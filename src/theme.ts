import type { TextStyle, ViewStyle } from 'react-native';

export const colors = {
  background: '#FFFFFF',
  tint: '#E4EEE4',
  surface: '#F0F2F0',
  line: '#DDE4DE',
  ink: '#14211A',
  green: '#143D22',
  darkGray: '#3C4540',
  muted: '#5F6B63',
  error: '#B3261E',
  white: '#FFFFFF',
};

export const wheelColors = {
  rim: '#143D12',
  lime: '#E3F1C8',
  clay: '#B57B66',
  dot: '#68756D',
  tongue: '#E58A73',
};

export const SCREEN_PADDING = 28;
export const MAX_CONTENT_WIDTH = 480;

// Limits for the system text size, so large text doesn't split words or fill the screen.
export const MAX_DISPLAY_SCALE = 1.3;
export const MAX_CONTROL_SCALE = 1.6;

export const textStyle = (
  fontSize: number,
  fontWeight: TextStyle['fontWeight'] = '700',
  color: string = colors.ink,
) => ({ fontSize, fontWeight, color }) satisfies TextStyle;

export const displayStyle = (fontSize: number) =>
  ({
    ...textStyle(fontSize, '800'),
    lineHeight: Math.round(fontSize * 1.1),
    letterSpacing: fontSize * -0.035,
  }) satisfies TextStyle;

// The point of a speech bubble: a square turned on its corner, half hidden behind the bubble.
export const bubbleTail = (size: number) =>
  ({
    position: 'absolute',
    width: size,
    height: size,
    borderRadius: size / 6,
    backgroundColor: colors.white,
    transform: [{ rotate: '45deg' }],
  }) satisfies ViewStyle;
