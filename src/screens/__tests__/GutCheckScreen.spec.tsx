import { fireEvent, render, screen } from '@testing-library/react-native';
import { GutCheckScreen } from '../GutCheckScreen';

describe('GutCheckScreen', () => {
  it('reports each answer', async () => {
    const onGood = jest.fn();
    const onDisappointed = jest.fn();
    await render(<GutCheckScreen onGood={onGood} onDisappointed={onDisappointed} />);

    await fireEvent.press(screen.getByRole('button', { name: "Nope, I'm good" }));
    expect(onGood).toHaveBeenCalledTimes(1);
    expect(onDisappointed).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByRole('button', { name: 'A little bit…' }));
    expect(onDisappointed).toHaveBeenCalledTimes(1);
  });
});
