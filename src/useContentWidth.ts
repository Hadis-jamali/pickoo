import { useWindowDimensions } from 'react-native';
import { MAX_CONTENT_WIDTH, SCREEN_PADDING } from './theme';

export function useContentWidth() {
  return Math.min(useWindowDimensions().width, MAX_CONTENT_WIDTH) - 2 * SCREEN_PADDING;
}
