import { act, render, screen } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { RevealScreen } from '../RevealScreen';

const props = { options: ['Pasta', 'Pizza', 'Sushi'], picked: 'Pizza', onDone: jest.fn() };

const setReduceMotion = (enabled: boolean) =>
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(enabled);

describe('RevealScreen', () => {
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('shuffles through the options before it reveals the pick', async () => {
    jest.useFakeTimers();
    setReduceMotion(false);
    await render(<RevealScreen {...props} />);
    expect(screen.getByText('Pasta')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Done' })).toBeNull();

    await act(() => jest.advanceTimersByTime(3000));
    expect(screen.getByText('Pizza')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Done' })).toBeOnTheScreen();
  });

  it('reveals the pick at once when motion is reduced', async () => {
    setReduceMotion(true);
    await render(<RevealScreen {...props} />);
    expect(await screen.findByText('Pizza')).toBeOnTheScreen();
    expect(screen.getByText('Picked over Pasta and Sushi')).toBeOnTheScreen();
  });

  it('offers the gut check only when there is one', async () => {
    setReduceMotion(true);
    const { rerender } = await render(<RevealScreen {...props} onUnsure={jest.fn()} />);
    expect(await screen.findByRole('button', { name: 'Hmm, not sure' })).toBeOnTheScreen();
    await rerender(<RevealScreen {...props} showKnewIt />);
    expect(screen.queryByRole('button', { name: 'Hmm, not sure' })).toBeNull();
    expect(screen.getByText('You knew it!')).toBeOnTheScreen();
  });
});
