import { useState } from 'react';
import { type Animated, StyleSheet, View } from 'react-native';
import { Wheel } from './Wheel';

// Any smaller and the face is hard to see, so the wheel is left out.
const MIN_SIZE = 64;

type Props = { maxSize: number; turn?: Animated.Value };

// Laid over the free space of a screen, so it never pushes other content away.
export function FittedWheel({ maxSize, turn }: Props) {
  const [fits, setFits] = useState(true);

  return (
    <View
      style={[styles.space, { maxHeight: maxSize }]}
      onLayout={({ nativeEvent }) => setFits(nativeEvent.layout.height >= MIN_SIZE)}
    >
      <View style={[styles.wheel, !fits && styles.hidden]}>
        <Wheel turn={turn} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  space: { flex: 1 },
  wheel: { position: 'absolute', top: 0, bottom: 0, aspectRatio: 1, alignSelf: 'center' },
  hidden: { opacity: 0 },
});
