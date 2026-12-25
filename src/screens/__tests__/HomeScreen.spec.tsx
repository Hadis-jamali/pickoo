import { fireEvent, render, screen } from '@testing-library/react-native';
import { HomeScreen } from '../HomeScreen';

describe('HomeScreen', () => {
  it('shows the app name and starts a decision', async () => {
    const onStart = jest.fn();
    await render(<HomeScreen onStart={onStart} />);
    expect(screen.getByRole('header', { name: 'Pickoo' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Pick for me' }));
    expect(onStart).toHaveBeenCalledTimes(1);
  });
});
