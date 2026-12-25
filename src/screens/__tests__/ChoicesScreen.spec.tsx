import { fireEvent, render, screen } from '@testing-library/react-native';
import { ChoicesScreen } from '../ChoicesScreen';

const onChange = jest.fn();
const onDecide = jest.fn();

const renderOptions = (options: string[]) =>
  render(
    <ChoicesScreen options={options} onChange={onChange} onBack={jest.fn()} onDecide={onDecide} />,
  );

const decideButton = () => screen.getByRole('button', { name: 'Decide for me' });

describe('ChoicesScreen', () => {
  beforeEach(() => jest.clearAllMocks());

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
});
