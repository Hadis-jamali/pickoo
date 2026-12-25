import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

// Undefined until the system setting has been read.
export function useReduceMotion() {
  const [reduceMotion, setReduceMotion] = useState<boolean>();

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled().then(
      (value) => {
        if (active) setReduceMotion(value);
      },
      (error: unknown) => {
        if (!active) return;
        console.warn('Could not read the reduce motion setting; animations are disabled.', error);
        setReduceMotion(true);
      },
    );
    return () => {
      active = false;
    };
  }, []);

  return reduceMotion;
}
