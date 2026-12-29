import { Linking, StyleSheet, Text, View } from 'react-native';
import { APP_NAME, PRIVACY_URL } from '../brand';
import { Button } from '../components/Button';
import { FittedWheel } from '../components/FittedWheel';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { bubbleTail, colors, displayStyle, MAX_DISPLAY_SCALE } from '../theme';

const WHEEL_SIZE = 315;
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

type Props = { decided: boolean; onStart: () => void };

export function HomeScreen({ decided, onStart }: Props) {
  return (
    <Screen
      centered
      backgroundColor={colors.tint}
      headerRight={
        <IconButton
          icon="info"
          size={26}
          color={colors.muted}
          label="Privacy policy"
          onPress={() => Linking.openURL(PRIVACY_URL)}
        />
      }
      footer={
        <View style={styles.start}>
          <Button label="Pick for me" onPress={onStart} />
        </View>
      }
    >
      <SpeechBubble>
        {decided ? "What a ride!\nNow I'm dizzy." : "Can't decide?\nLeave it to me."}
      </SpeechBubble>
      <FittedWheel maxSize={WHEEL_SIZE} />
      <Text style={styles.logo} accessibilityRole="header" maxFontSizeMultiplier={MAX_DISPLAY_SCALE}>
        {APP_NAME}
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  bubble: { paddingVertical: 20, borderRadius: 30, backgroundColor: colors.white },
  tail: { ...bubbleTail(TAIL_SIZE), bottom: -TAIL_SIZE / 3, alignSelf: 'center' },
  speech: { ...displayStyle(30), textAlign: 'center' },
  // The margin keeps the wheel a little above the middle.
  logo: { ...displayStyle(60), textAlign: 'center', marginBottom: 26 },
  start: { paddingBottom: 24 },
});
