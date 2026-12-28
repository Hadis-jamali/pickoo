import { useState } from 'react';
import { Animated, StyleSheet, View, type ViewStyle } from 'react-native';
import { Wheel } from './Wheel';

// Any smaller and the face is hard to see, so the wheel is left out.
const MIN_SIZE = 64;

type Props = { maxSize: number; transform?: Animated.WithAnimatedValue<ViewStyle['transform']> };

// Laid over the free space of a screen, so it never pushes other content away.
export function FittedWheel({ maxSize, transform }: Props) {
  const [fits, setFits] = useState(true);

  return (
    <View
      style={[styles.space, { maxHeight: maxSize }]}
      onLayout={({ nativeEvent }) => setFits(nativeEvent.layout.height >= MIN_SIZE)}
    >
      <Animated.View style={[StyleSheet.absoluteFill, !fits && styles.hidden, { transform }]}>
        <Wheel size="100%" />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  space: { flex: 1 },
  hidden: { opacity: 0 },
});
