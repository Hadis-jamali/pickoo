import { Settings } from 'react-native';
import { addRecent, loadRecent, saveRecent } from '../recent';

const food = ['Pizza', 'Sushi'];
const sport = ['Run', 'Gym'];
const film = ['Comedy', 'Horror'];

describe('addRecent', () => {
  it('puts the newest decision first and keeps three', () => {
    expect(addRecent([food, sport, film], ['Tea', 'Coffee'])).toEqual([
      ['Tea', 'Coffee'],
      food,
      sport,
    ]);
  });

  it('moves a repeated decision to the top, whatever its order or capitals', () => {
    expect(addRecent([sport, food], ['sushi', 'PIZZA'])).toEqual([['sushi', 'PIZZA'], sport]);
  });

  it('keeps decisions that only share some options', () => {
    expect(addRecent([food], [...food, 'Burger'])).toHaveLength(2);
  });
});

describe('storage', () => {
  it('loads what was saved', () => {
    saveRecent([food, sport]);
    expect(loadRecent()).toEqual([food, sport]);
  });

  it.each([undefined, null, 'Pizza'])('starts empty when %p is stored', (value) => {
    jest.spyOn(Settings, 'get').mockReturnValueOnce(value);
    expect(loadRecent()).toEqual([]);
  });
});
