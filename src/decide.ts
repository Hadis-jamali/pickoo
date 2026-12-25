// "Pizza", " pizza " and "PIZZA" are the same option.
const optionKey = (option: string) => option.trim().replace(/\s+/g, ' ').toLowerCase();

export function cleanOptions(options: string[]): string[] {
  const unique = new Map<string, string>();
  for (const option of options) {
    const key = optionKey(option);
    if (key && !unique.has(key)) unique.set(key, option.trim());
  }
  return [...unique.values()];
}

// Positions of the options that repeat an earlier one.
export function findRepeats(options: string[]): number[] {
  const keys = options.map(optionKey);
  return keys.flatMap((key, index) => (key && keys.indexOf(key) < index ? [index] : []));
}

export function pickOne(options: string[], random = Math.random): string {
  return options[Math.floor(random() * options.length)];
}

export function otherOptions(options: string[], picked: string): string[] {
  return options.filter((option) => option !== picked);
}

export function joinOptions(options: string[]): string {
  if (options.length < 2) return options.join('');
  return `${options.slice(0, -1).join(', ')} and ${options[options.length - 1]}`;
}
