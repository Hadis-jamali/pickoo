import { Settings } from 'react-native';
import { sameDecision } from './decide';

const MAX_RECENT = 3;
const STORAGE_KEY = 'recentDecisions';

export function loadRecent(): string[][] {
  const stored: unknown = Settings.get(STORAGE_KEY);
  return Array.isArray(stored) ? stored : [];
}

export function saveRecent(recent: string[][]) {
  Settings.set({ [STORAGE_KEY]: recent });
}

// Newest first, without repeating a decision.
export function addRecent(recent: string[][], options: string[]): string[][] {
  const others = recent.filter((decision) => !sameDecision(decision, options));
  return [options, ...others].slice(0, MAX_RECENT);
}
