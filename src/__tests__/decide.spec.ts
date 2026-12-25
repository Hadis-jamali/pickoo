import { cleanOptions, findRepeats, joinOptions, otherOptions, pickOne } from '../decide';

describe('findRepeats', () => {
  it('ignores case, extra spaces and empty boxes', () => {
    expect(findRepeats(['Fish chips', '', ' fish   CHIPS ', '', 'Pizza'])).toEqual([2]);
  });
});

describe('cleanOptions', () => {
  it('drops blanks and case-insensitive duplicates', () => {
    expect(cleanOptions([' Pizza ', '', '   ', 'pizza', 'Sushi'])).toEqual(['Pizza', 'Sushi']);
  });
});

describe('pickOne', () => {
  it('can return the first and the last option', () => {
    expect(pickOne(['a', 'b', 'c'], () => 0)).toBe('a');
    expect(pickOne(['a', 'b', 'c'], () => 0.999)).toBe('c');
  });
});

describe('otherOptions', () => {
  it('leaves out the picked option', () => {
    expect(otherOptions(['a', 'b', 'c'], 'b')).toEqual(['a', 'c']);
  });
});

describe('joinOptions', () => {
  it.each([
    [['Pasta'], 'Pasta'],
    [['Pasta', 'Sushi'], 'Pasta and Sushi'],
    [['Pasta', 'Sushi', 'Tacos'], 'Pasta, Sushi and Tacos'],
  ])('joins %j into a readable list', (options, expected) => {
    expect(joinOptions(options)).toBe(expected);
  });

  it('can join with "or"', () => {
    expect(joinOptions(['Pasta', 'Sushi', 'Tacos'], 'or')).toBe('Pasta, Sushi or Tacos');
  });
});
