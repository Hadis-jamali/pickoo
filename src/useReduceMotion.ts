import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

// Undefined until the system setting has been read.
export function useReduceMotion() {
  const [reduceMotion, setReduceMotion] = useState<boolean>();

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion, (error: unknown) => {
      console.warn('Could not read the reduce motion setting; animations are disabled.', error);
      setReduceMotion(true);
    });
  }, []);

  return reduceMotion;
}
