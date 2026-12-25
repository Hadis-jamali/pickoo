import { fireEvent, render, screen } from '@testing-library/react-native';
import { IconButton } from '../IconButton';

const props = { icon: 'back', size: 24, color: 'black', label: 'Back' } as const;

describe('IconButton', () => {
  it('has a label for screen readers and can be pressed', async () => {
    const onPress = jest.fn();
    await render(<IconButton {...props} onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Back' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('is left out for screen readers and cannot be pressed when hidden', async () => {
    const onPress = jest.fn();
    await render(<IconButton {...props} onPress={onPress} hidden />);
    expect(screen.queryByLabelText('Back', { includeHiddenElements: false })).toBeNull();
    await fireEvent.press(screen.getByLabelText('Back', { includeHiddenElements: true }));
    expect(onPress).not.toHaveBeenCalled();
  });
});
