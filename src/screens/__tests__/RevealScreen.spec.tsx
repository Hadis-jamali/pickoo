import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { colors } from '../../theme';
import { SHUFFLE_DURATION } from '../../useShuffle';
import { RevealScreen } from '../RevealScreen';

const result = { options: ['Pasta', 'Pizza', 'Sushi'], picked: 'Pizza' };
const disappointed = { options: ['Pasta', 'Pizza'], picked: 'Pizza', rejected: 'Pasta' };
const props = { result, onDone: jest.fn() };

const setReduceMotion = (enabled: boolean) =>
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(enabled);

describe('RevealScreen', () => {
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it.each([
    ['the pick', result],
    ["the user's own choice", { ...result, rejected: 'Sushi' }],
  ])('rolls through the options before it reveals %s', async (_, shown) => {
    jest.useFakeTimers();
    setReduceMotion(false);
    await render(<RevealScreen {...props} result={shown} />);
    const [rolling] = screen.getAllByText('Pasta', { includeHiddenElements: true });
    expect(rolling).toHaveStyle({ color: colors.muted });
    expect(screen.queryByText('Pizza')).toBeNull();

    await act(() => jest.advanceTimersByTime(SHUFFLE_DURATION - 1));
    expect(screen.queryByRole('button', { name: 'Done' })).toBeNull();

    await act(() => jest.advanceTimersByTime(1));
    expect(screen.getByText('Pizza')).toHaveStyle({ color: colors.ink });
    expect(screen.queryByText('Pasta', { includeHiddenElements: true })).toBeNull();
    expect(screen.getByRole('button', { name: 'Done' })).toBeOnTheScreen();
  });

  it('reveals the pick at once when motion is reduced', async () => {
    setReduceMotion(true);
    await render(<RevealScreen {...props} />);
    expect(await screen.findByText('Pizza')).toBeOnTheScreen();
    expect(screen.queryByText('You knew it!')).toBeNull();
  });

  it('offers the gut check only when there is one', async () => {
    setReduceMotion(true);
    const { rerender } = await render(<RevealScreen {...props} onUnsure={jest.fn()} />);
    expect(await screen.findByRole('button', { name: 'Am I happy with the result?' })).toBeOnTheScreen();
    await rerender(<RevealScreen {...props} result={disappointed} />);
    expect(screen.queryByRole('button', { name: 'Am I happy with the result?' })).toBeNull();
    expect(screen.getByText('You knew it!')).toBeOnTheScreen();
  });

  it('opens and closes the share preview', async () => {
    setReduceMotion(true);
    await render(<RevealScreen {...props} />);
    await fireEvent.press(await screen.findByRole('button', { name: 'Share with a friend' }));
    expect(screen.getByRole('button', { name: 'Send to a friend' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('button', { name: 'Send to a friend' })).toBeNull();
  });
});
