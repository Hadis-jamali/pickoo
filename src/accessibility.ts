import type { ViewProps } from 'react-native';

export const hiddenFromScreenReaders = {
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants',
} satisfies ViewProps;
