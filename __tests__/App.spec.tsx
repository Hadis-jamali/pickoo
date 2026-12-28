import { fireEvent, render, screen } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import App from '../App';

const press = async (name: string) =>
  fireEvent.press(await screen.findByRole('button', { name }));

describe('App', () => {
  beforeEach(() => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    jest.spyOn(Math, 'random').mockReturnValue(0);
  });

  it('goes from the first screen to the other option and back', async () => {
    await render(<App />);

    await press('Pick for me');
    await fireEvent.changeText(screen.getByLabelText('Option 1'), 'Pizza');
    await fireEvent.changeText(screen.getByLabelText('Option 2'), 'Sushi');
    await press('Decide for me');
    expect(await screen.findByText('Pizza')).toBeOnTheScreen();

    await press('Am I happy with the result?');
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

  it('lets the user choose when there are more than two options', async () => {
    await render(<App />);
    await press('Pick for me');
    await press('Add option');
    for (const [index, option] of ['Dinner', 'Cinema', 'Bowling'].entries()) {
      await fireEvent.changeText(screen.getByLabelText(`Option ${index + 1}`), option);
    }
    await press('Decide for me');
    await press('Am I happy with the result?');
    await press('A little bit…');
    expect(screen.queryByRole('button', { name: 'Dinner' })).toBeNull();

    await press('Bowling');
    expect(await screen.findByText('You knew it!')).toBeOnTheScreen();
    expect(screen.getByText('Bowling')).toBeOnTheScreen();

    await press('Done');
    expect(screen.getByText(/What a ride!/)).toBeOnTheScreen();
  });
});
