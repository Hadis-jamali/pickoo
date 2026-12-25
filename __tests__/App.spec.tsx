import { fireEvent, render, screen } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import App from '../App';

const press = async (name: string) =>
  fireEvent.press(await screen.findByRole('button', { name }));

describe('App', () => {
  it('goes from the first screen to the other option and back', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    jest.spyOn(Math, 'random').mockReturnValue(0);
    await render(<App />);

    await press('Pick for me');
    await fireEvent.changeText(screen.getByLabelText('Option 1'), 'Pizza');
    await fireEvent.changeText(screen.getByLabelText('Option 2'), 'Sushi');
    await press('Decide for me');
    expect(await screen.findByText('Pizza')).toBeOnTheScreen();

    await press('Hmm, not sure');
    await press('A little bit…');
    expect(await screen.findByText('Sushi')).toBeOnTheScreen();
    expect(await screen.findByText('You knew it!')).toBeOnTheScreen();

    await press('Done');
    expect(screen.getByRole('header', { name: 'Pickoo' })).toBeOnTheScreen();

    await press('Pick for me');
    await press('Pizza or Sushi');
    expect(screen.getByLabelText('Option 1')).toHaveProp('defaultValue', 'Pizza');
    expect(screen.getByLabelText('Option 2')).toHaveProp('defaultValue', 'Sushi');
  });
});
