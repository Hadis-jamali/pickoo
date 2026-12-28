import { useEffect, useState } from 'react';
import { useReduceMotion } from './useReduceMotion';

// Gaps between names, in ms. They grow so the shuffle slows down before it stops.
const delays = [80, 80, 80, 80, 90, 100, 110, 130, 150, 180, 220, 300, 400];

export const SHUFFLE_DURATION = delays.reduce((total, delay) => total + delay, 0);

export function useShuffle(options: string[], picked: string) {
  const [frame, setFrame] = useState(0);
  const reduceMotion = useReduceMotion();
  // Waits for the system setting, so nothing moves before it is known.
  const shuffling = reduceMotion === false;
  const revealed = reduceMotion !== undefined && (!shuffling || frame >= delays.length);

  useEffect(() => {
    if (!shuffling) return;
    let time = 0;
    const timers = delays.map((delay, index) => {
      time += delay;
      return setTimeout(() => setFrame(index + 1), time);
    });
    return () => timers.forEach(clearTimeout);
  }, [shuffling]);

  const name = revealed ? picked : options[frame % options.length];
  return { name, revealed, shuffling, reduceMotion };
}
