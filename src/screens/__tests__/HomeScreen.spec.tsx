import { fireEvent, render, screen } from '@testing-library/react-native';
import { Linking } from 'react-native';
import { PRIVACY_URL } from '../../brand';
import { HomeScreen } from '../HomeScreen';

describe('HomeScreen', () => {
  it('shows the app name and starts a decision', async () => {
    const onStart = jest.fn();
    await render(<HomeScreen decided={false} onStart={onStart} />);
    expect(screen.getByRole('header', { name: 'Pickoo' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Pick for me' }));
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('says something else after a decision', async () => {
    const { rerender } = await render(<HomeScreen decided={false} onStart={jest.fn()} />);
    expect(screen.getByText(/Can't decide/)).toBeOnTheScreen();
    await rerender(<HomeScreen decided onStart={jest.fn()} />);
    expect(screen.getByText(/What a ride!/)).toBeOnTheScreen();
  });

  it('opens the privacy policy', async () => {
    const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    await render(<HomeScreen decided={false} onStart={jest.fn()} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Privacy policy' }));
    expect(openURL).toHaveBeenCalledWith(PRIVACY_URL);
  });
});
