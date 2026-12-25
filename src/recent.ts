import { Platform, Settings } from 'react-native';
import { sameDecision } from './decide';

export const MAX_RECENT = 3;

const STORAGE_KEY = 'recentDecisions';

// Settings is built into React Native but only works on iOS. Elsewhere nothing is remembered.
const canStore = Platform.OS === 'ios';

export function loadRecent(): string[][] {
  const stored: unknown = canStore ? Settings.get(STORAGE_KEY) : undefined;
  return Array.isArray(stored) ? stored : [];
}

export function saveRecent(recent: string[][]) {
  if (canStore) Settings.set({ [STORAGE_KEY]: recent });
}

// Newest first, without repeating a decision.
export function addRecent(recent: string[][], options: string[]): string[][] {
  const others = recent.filter((decision) => !sameDecision(decision, options));
  return [options, ...others].slice(0, MAX_RECENT);
}
