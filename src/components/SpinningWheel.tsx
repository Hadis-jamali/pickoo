import { useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';
import { FittedWheel } from './FittedWheel';

const MAX_SIZE = 240;

type Props = { spinning: boolean; duration: number };

export function SpinningWheel({ spinning, duration }: Props) {
  const [turn] = useState(() => new Animated.Value(0));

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

  return <FittedWheel maxSize={MAX_SIZE} transform={[{ rotate }]} />;
}
