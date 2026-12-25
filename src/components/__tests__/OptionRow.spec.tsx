import { fireEvent, render, screen } from '@testing-library/react-native';
import { OptionRow } from '../OptionRow';

const props = {
  index: 0,
  option: 'Pizza',
  repeated: false,
  clearable: true,
  onChange: jest.fn(),
  onClear: jest.fn(),
};

describe('OptionRow', () => {
  beforeEach(() => jest.clearAllMocks());

  it('reports typing and clearing', async () => {
    await render(<OptionRow {...props} />);
    await fireEvent.changeText(screen.getByLabelText('Option 1'), 'Sushi');
    expect(props.onChange).toHaveBeenCalledWith('Sushi');
    await fireEvent.press(screen.getByRole('button', { name: 'Clear option 1' }));
    expect(props.onClear).toHaveBeenCalledTimes(1);
  });

  it('does not write text back into the input while typing', async () => {
    const { rerender } = await render(<OptionRow {...props} option="" />);
    await rerender(<OptionRow {...props} option="P" />);
    expect(screen.getByLabelText('Option 1')).toHaveProp('defaultValue', '');
  });

  it('warns only when the option is repeated', async () => {
    const { rerender } = await render(<OptionRow {...props} />);
    expect(screen.queryByText('You already added this one.')).toBeNull();
    await rerender(<OptionRow {...props} repeated />);
    expect(screen.getByText('You already added this one.')).toBeOnTheScreen();
  });
});
