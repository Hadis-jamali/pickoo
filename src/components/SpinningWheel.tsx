import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { Wheel } from './Wheel';

const MAX_SIZE = 240;
// Any smaller and the face is hard to see, so the wheel is left out.
const MIN_SIZE = 64;

type Props = { spinning: boolean; duration: number };

export function SpinningWheel({ spinning, duration }: Props) {
  const [turn] = useState(() => new Animated.Value(0));
  const [fits, setFits] = useState(true);

  useEffect(() => {
    if (!spinning) return;
    const animation = Animated.timing(turn, {
      toValue: 1,
      duration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [spinning, duration, turn]);

  // Whole turns, so the face ends upright.
  const rotate = turn.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '1080deg'] });

  return (
    <View
      style={styles.space}
      onLayout={({ nativeEvent }) => setFits(nativeEvent.layout.height >= MIN_SIZE)}
    >
      <Animated.View style={[StyleSheet.absoluteFill, !fits && styles.hidden, { transform: [{ rotate }] }]}>
        <Wheel size="100%" />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  // The wheel is laid over this space, so it only uses what is free and never pushes the answer away.
  space: { flex: 1, maxHeight: MAX_SIZE },
  hidden: { opacity: 0 },
});
