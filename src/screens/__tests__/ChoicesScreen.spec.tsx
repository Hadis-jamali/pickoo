import { fireEvent, render, screen } from '@testing-library/react-native';
import { loadRecent, saveRecent } from '../../recent';
import { ChoicesScreen } from '../ChoicesScreen';

const onChange = jest.fn();
const onDecide = jest.fn();

const renderOptions = (options: string[]) =>
  render(
    <ChoicesScreen options={options} onChange={onChange} onBack={jest.fn()} onDecide={onDecide} />,
  );

const decideButton = () => screen.getByRole('button', { name: 'Decide for me' });

describe('ChoicesScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    saveRecent([]);
  });

  it.each([
    ['there are too few options', ['Pizza', ' ']],
    ['an option is repeated', ['Pizza', 'Sushi', 'pizza']],
  ])('cannot decide when %s', async (_, options) => {
    await renderOptions(options);
    expect(decideButton()).toBeDisabled();
  });

  it('decides between the filled-in options', async () => {
    await renderOptions([' Pizza ', '', 'Sushi']);
    await fireEvent.press(decideButton());
    expect(onDecide).toHaveBeenCalledWith(['Pizza', 'Sushi']);
  });

  it('adds options up to the maximum', async () => {
    await renderOptions(['a', 'b']);
    await fireEvent.press(screen.getByRole('button', { name: 'Add option' }));
    expect(onChange).toHaveBeenCalledWith(['a', 'b', '']);
    await screen.unmount();

    await renderOptions(['a', 'b', 'c', 'd', 'e', 'f']);
    expect(screen.queryByRole('button', { name: 'Add option' })).toBeNull();
  });

  it('removes an extra option but only clears a required one', async () => {
    await renderOptions(['a', 'b', 'c']);
    await fireEvent.press(screen.getByRole('button', { name: 'Clear option 2' }));
    expect(onChange).toHaveBeenLastCalledWith(['a', 'c']);
    await screen.unmount();

    await renderOptions(['a', 'b']);
    await fireEvent.press(screen.getByRole('button', { name: 'Clear option 2' }));
    expect(onChange).toHaveBeenLastCalledWith(['a', '']);
  });

  describe('recent decisions', () => {
    const renderWithRecent = (options: string[]) => {
      saveRecent([['Pizza', 'Sushi']]);
      return renderOptions(options);
    };
    const recentButton = () => screen.queryByRole('button', { name: 'Pizza or Sushi' });

    it('remembers a decision', async () => {
      await renderOptions(['Pizza', 'Sushi']);
      await fireEvent.press(decideButton());
      expect(loadRecent()).toEqual([['Pizza', 'Sushi']]);
    });

    it('fills in a recent decision', async () => {
      await renderWithRecent(['', '']);
      await fireEvent.press(screen.getByRole('button', { name: 'Pizza or Sushi' }));
      expect(onChange).toHaveBeenCalledWith(['Pizza', 'Sushi']);
    });

    it('is only shown while every option is empty', async () => {
      await renderWithRecent(['', '']);
      expect(recentButton()).toBeOnTheScreen();
      await screen.unmount();

      await renderOptions(['P', '']);
      expect(recentButton()).toBeNull();
    });

    it('is hidden from new users', async () => {
      await renderOptions(['', '']);
      expect(screen.queryByText('Recent')).toBeNull();
    });

    it('can be cleared', async () => {
      await renderWithRecent(['', '']);
      await fireEvent.press(screen.getByRole('button', { name: 'Clear recent' }));
      expect(recentButton()).toBeNull();
      expect(loadRecent()).toEqual([]);
    });
  });
});
