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

// The order doesn't matter: "Pizza or Sushi" is the same decision as "Sushi or Pizza".
export function sameDecision(a: string[], b: string[]): boolean {
  const key = (options: string[]) => options.map(optionKey).sort().join('\n');
  return key(a) === key(b);
}

export function pickOne(options: string[], random = Math.random): string {
  return options[Math.floor(random() * options.length)];
}

export function otherOptions(options: string[], picked: string): string[] {
  return options.filter((option) => option !== picked);
}

export function joinOptions(options: string[], word: 'and' | 'or' = 'and'): string {
  if (options.length < 2) return options.join('');
  return `${options.slice(0, -1).join(', ')} ${word} ${options[options.length - 1]}`;
}

export type Result = {
  options: string[];
  picked: string;
  // The first pick, when the user was disappointed with it.
  rejected?: string;
};

// With two options, being disappointed with one means wanting the other.
export function knewIt({ options, rejected }: Result): boolean {
  return rejected !== undefined && options.length === 2;
}
