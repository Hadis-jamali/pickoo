import { MAX_OPTION_LENGTH, resultFontSize, rollingFontSize } from '../rules';

const WIDTH = 334;

describe('resultFontSize', () => {
  it('uses the largest size for short words', () => {
    expect(resultFontSize('R', WIDTH)).toBe(112);
  });

  it('keeps a word on one line when it fits above the minimum size', () => {
    expect(resultFontSize('wwwwww', WIDTH)).toBe(50);
  });

  it('makes several words smaller than one of them alone', () => {
    expect(resultFontSize('fish and chips and peas', WIDTH)).toBeLessThan(
      resultFontSize('chips', WIDTH),
    );
  });

  it.each(['W', 'w'])('keeps a readable minimum size for a long word of "%s"', (letter) => {
    expect(resultFontSize(letter.repeat(MAX_OPTION_LENGTH), WIDTH)).toBe(22);
  });
});

describe('rollingFontSize', () => {
  it('fits a sentence on one line and is never larger than the result', () => {
    for (const text of ['R', 'Pizza', 'fish and chips and peas']) {
      expect(rollingFontSize(text, WIDTH)).toBeLessThanOrEqual(resultFontSize(text, WIDTH));
    }
    expect(rollingFontSize('Pizza', WIDTH)).toBe(48);
    expect(rollingFontSize('fish and chips and peas', WIDTH)).toBeLessThan(30);
  });
});
