export const MIN_OPTIONS = 2;
export const MAX_OPTIONS = 6;
export const MAX_OPTION_LENGTH = 24;

const MIN_RESULT_FONT_SIZE = 22;
const MAX_RESULT_FONT_SIZE = 112;
const MAX_RESULT_LINES = 3;
const MAX_ROLLING_FONT_SIZE = 48;

// Approximate width of a heavy letter, as a share of the font size.
const letterWidth = (letter: string) => {
  if (/[MWmw]|[^\u0000-\u06FF]/.test(letter)) return 1.1;
  return /[a-z ]/.test(letter) ? 0.62 : 0.75;
};

const textWidth = (text: string) =>
  [...text].reduce((width, letter) => width + letterWidth(letter), 0);

const fontSizeWithin = (size: number, max: number) =>
  Math.max(MIN_RESULT_FONT_SIZE, Math.min(max, Math.floor(size)));

// Prefer keeping words on one line, but allow long words to wrap rather than becoming unreadable.
// Several words shrink together so the result takes about MAX_RESULT_LINES lines.
export function resultFontSize(text: string, availableWidth: number): number {
  const longestWord = Math.max(...text.split(/\s+/).map(textWidth));
  const size = Math.min(
    availableWidth / longestWord,
    (availableWidth * MAX_RESULT_LINES) / textWidth(text),
  );
  return fontSizeWithin(size, MAX_RESULT_FONT_SIZE);
}

// Fits the name on one line, never larger than the result it turns into.
export function rollingFontSize(text: string, availableWidth: number): number {
  return fontSizeWithin(availableWidth / textWidth(text), MAX_ROLLING_FONT_SIZE);
}
