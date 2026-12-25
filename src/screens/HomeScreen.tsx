import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Button } from '../components/Button';
import { Screen } from '../components/Screen';
import { Wheel } from '../components/Wheel';
import { colors, displayStyle, MAX_DISPLAY_SCALE, textStyle } from '../theme';
import { useContentWidth } from '../useContentWidth';

// Room for everything except the wheel, so the whole screen fits on small phones.
const OTHER_CONTENT_HEIGHT = 440;
const TAIL_SIZE = 24;

function SpeechBubble({ children }: { children: string }) {
  return (
    <View style={styles.bubble}>
      <View style={styles.tail} />
      <Text style={styles.speech} maxFontSizeMultiplier={MAX_DISPLAY_SCALE}>
        {children}
      </Text>
    </View>
  );
}

export function HomeScreen({ onStart }: { onStart: () => void }) {
  const { height } = useWindowDimensions();
  const wheelSize = Math.min(useContentWidth(), height - OTHER_CONTENT_HEIGHT);

  return (
    <Screen
      centered
      backgroundColor={colors.tint}
      footer={<Button label="Pick for me" onPress={onStart} />}
    >
      <SpeechBubble>{"Can't decide?\nLeave it to me."}</SpeechBubble>
      <View style={styles.wheel}>
        <Wheel size={wheelSize} />
      </View>
      <View style={styles.intro}>
        <Text
          style={styles.logo}
          accessibilityRole="header"
          maxFontSizeMultiplier={MAX_DISPLAY_SCALE}
        >
          Pickoo
        </Text>
        <Text style={styles.tagline}>Make the tiny choice.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  bubble: { paddingVertical: 20, borderRadius: 30, backgroundColor: colors.white },
  tail: {
    position: 'absolute',
    bottom: -TAIL_SIZE / 3,
    alignSelf: 'center',
    width: TAIL_SIZE,
    height: TAIL_SIZE,
    borderRadius: 4,
    backgroundColor: colors.white,
    transform: [{ rotate: '45deg' }],
  },
  speech: { ...displayStyle(30), textAlign: 'center' },
  wheel: { alignSelf: 'center' },
  intro: { alignItems: 'center', gap: 6 },
  logo: displayStyle(60),
  tagline: textStyle(19, '400', colors.muted),
});
