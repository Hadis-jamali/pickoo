import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { hiddenFromScreenReaders } from '../accessibility';
import { colors, wheelColors } from '../theme';

const pieceColors = [colors.green, wheelColors.clay, wheelColors.dot, colors.white];

// The golden angle spreads the pieces evenly without randomness.
const pieces = Array.from({ length: 28 }, (_, index) => {
  const angle = (index * 137.5 * Math.PI) / 180;
  const distance = 90 + (index % 5) * 24;
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    spin: `${(index % 2 ? 1 : -1) * (180 + index * 20)}deg`,
    color: pieceColors[index % pieceColors.length],
  };
});

export function Confetti() {
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.timing(progress, { toValue: 1, duration: 1200, useNativeDriver: true });
    animation.start();
    return () => animation.stop();
  }, [progress]);

  return (
    <View style={styles.origin} pointerEvents="none" {...hiddenFromScreenReaders}>
      {pieces.map(({ x, y, spin, color }, index) => (
        <Animated.View
          key={index}
          style={[
            styles.piece,
            {
              backgroundColor: color,
              opacity: progress.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 1, 0] }),
              transform: [
                { translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [0, x] }) },
                {
                  translateY: progress.interpolate({
                    inputRange: [0, 0.6, 1],
                    outputRange: [0, y - 30, y + 80],
                  }),
                },
                { rotate: progress.interpolate({ inputRange: [0, 1], outputRange: ['0deg', spin] }) },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  origin: { position: 'absolute', left: '50%', top: '50%' },
  piece: { position: 'absolute', width: 8, height: 14, borderRadius: 2 },
});
