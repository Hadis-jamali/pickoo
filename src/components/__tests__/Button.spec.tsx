import { fireEvent, render, screen } from '@testing-library/react-native';
import { Button } from '../Button';

describe('Button', () => {
  it('calls onPress when pressed', async () => {
    const onPress = jest.fn();
    await render(<Button label="Go" onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Go' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does nothing when disabled', async () => {
    const onPress = jest.fn();
    await render(<Button label="Go" onPress={onPress} disabled />);
    const button = screen.getByRole('button', { name: 'Go' });
    await fireEvent.press(button);
    expect(button).toBeDisabled();
    expect(onPress).not.toHaveBeenCalled();
  });
});
