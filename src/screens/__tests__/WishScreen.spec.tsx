import { fireEvent, render, screen } from '@testing-library/react-native';
import { WishScreen } from '../WishScreen';

describe('WishScreen', () => {
  it('reports the chosen option', async () => {
    const onChoose = jest.fn();
    await render(<WishScreen options={['Cinema', 'Bowling']} onChoose={onChoose} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Bowling' }));
    expect(onChoose).toHaveBeenCalledWith('Bowling');
  });
});
