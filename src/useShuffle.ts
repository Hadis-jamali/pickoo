import { useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';
import { useReduceMotion } from './useReduceMotion';

export const SHUFFLE_DURATION = 3000;

// `turn` goes from 0 to 1 and moves the wheel and the names together.
export function useShuffle() {
  const [turn] = useState(() => new Animated.Value(0));
  const [finished, setFinished] = useState(false);
  const reduceMotion = useReduceMotion();
  // Waits for the system setting, so nothing moves before it is known.
  const animated = reduceMotion === false;

  useEffect(() => {
    if (!animated) return;
    const animation = Animated.timing(turn, {
      toValue: 1,
      duration: SHUFFLE_DURATION,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start();
    const timer = setTimeout(() => setFinished(true), SHUFFLE_DURATION);
    return () => {
      animation.stop();
      clearTimeout(timer);
    };
  }, [animated, turn]);

  return { turn, shuffling: animated && !finished, revealed: reduceMotion || finished, reduceMotion };
}
