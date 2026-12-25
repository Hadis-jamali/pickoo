import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { shareAsync } from 'expo-sharing';
import { Alert } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import { SharePreview } from '../SharePreview';

jest.mock('expo-sharing', () => ({ shareAsync: jest.fn() }));
jest.mock('react-native-view-shot', () => ({ captureRef: jest.fn() }));

const result = { options: ['Pizza', 'Sushi'], picked: 'Sushi' };
const props = { result, onClose: jest.fn() };

const send = () => fireEvent.press(screen.getByRole('button', { name: 'Send to a friend' }));

describe('SharePreview', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(captureRef).mockResolvedValue('file:///pickoo.png');
    jest.mocked(shareAsync).mockResolvedValue();
  });

  it('sends the picture and can be closed', async () => {
    await render(<SharePreview {...props} />);
    await send();
    expect(shareAsync).toHaveBeenCalledWith(
      'file:///pickoo.png',
      expect.objectContaining({ mimeType: 'image/png' }),
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Close' }));
    expect(props.onClose).toHaveBeenCalledTimes(1);
  });

  it('invites the friend to get the app', async () => {
    await render(<SharePreview {...props} />);
    expect(screen.getByText("Can't decide? Try Pickoo")).toBeOnTheScreen();
    expect(screen.getByText('Free on the App Store')).toBeOnTheScreen();
  });

  it('tells the user when sharing fails and allows another try', async () => {
    jest.spyOn(console, 'warn').mockImplementation();
    const alert = jest.spyOn(Alert, 'alert').mockImplementation();
    jest.mocked(captureRef).mockRejectedValueOnce(new Error('no picture'));
    await render(<SharePreview {...props} />);
    await send();
    await waitFor(() => expect(alert).toHaveBeenCalledTimes(1));
    expect(shareAsync).not.toHaveBeenCalled();
    await send();
    expect(shareAsync).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['a good pick', result, ["Yes! That's what I wanted.", 'Told you. 😄']],
    [
      'a disappointing pick',
      { ...result, rejected: 'Pizza' },
      ['Hmm… I secretly wanted Sushi.', 'You knew it! 😄'],
    ],
    [
      'a disappointing pick from many options',
      { ...result, options: ['Pizza', 'Sushi', 'Tacos'], rejected: 'Pizza' },
      ['Hmm… I was secretly disappointed.', 'Okay, Sushi then! 😄'],
    ],
  ])('tells the story of %s', async (_, story, lines) => {
    await render(<SharePreview {...props} result={story} />);
    for (const line of lines) expect(screen.getByText(line)).toBeOnTheScreen();
  });
});
