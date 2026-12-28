import { Linking, StyleSheet, Text, View } from 'react-native';
import { APP_NAME, PRIVACY_URL } from '../brand';
import { Button } from '../components/Button';
import { FittedWheel } from '../components/FittedWheel';
import { Screen } from '../components/Screen';
import { Tappable } from '../components/Tappable';
import { bubbleTail, colors, displayStyle, MAX_CONTROL_SCALE, MAX_DISPLAY_SCALE, textStyle } from '../theme';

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
      footer={
        <>
          <Button label="Pick for me" onPress={onStart} />
          <Tappable
            label="Privacy policy"
            accessibilityRole="link"
            onPress={() => Linking.openURL(PRIVACY_URL)}
            style={styles.privacy}
          >
            <Text style={styles.privacyLabel} maxFontSizeMultiplier={MAX_CONTROL_SCALE}>
              Privacy
            </Text>
          </Tappable>
        </>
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
  logo: { ...displayStyle(60), textAlign: 'center' },
  privacy: { minHeight: 44, paddingHorizontal: 20, alignSelf: 'center', justifyContent: 'center' },
  privacyLabel: textStyle(15, '600', colors.muted),
});
