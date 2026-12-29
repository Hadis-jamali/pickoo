import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Modal, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { Confetti } from '../components/Confetti';
import { FittedWheel } from '../components/FittedWheel';
import { RollingNames } from '../components/RollingNames';
import { Screen } from '../components/Screen';
import { ShareButton } from '../components/ShareButton';
import type { Result } from '../decide';
import { resultFontSize, rollingFontSize } from '../rules';
import { colors, displayStyle, textStyle } from '../theme';
import { useContentWidth } from '../useContentWidth';
import { useShuffle } from '../useShuffle';
import { SharePreview } from './SharePreview';

const WHEEL_SIZE = 240;

type Props = {
  result: Result;
  onDone: () => void;
  onUnsure?: () => void;
};

export function RevealScreen({ result, onDone, onUnsure }: Props) {
  const { options, picked, rejected } = result;
  const verdict = rejected && 'You knew it!';
  const { turn, shuffling, revealed, reduceMotion } = useShuffle();
  const [pop] = useState(() => new Animated.Value(0));
  const contentWidth = useContentWidth();
  const [sharing, setSharing] = useState(false);

  useEffect(() => {
    if (!revealed) return;
    AccessibilityInfo.announceForAccessibility(verdict ? `${picked}. ${verdict}` : picked);
    if (reduceMotion) {
      pop.setValue(1);
      return;
    }
    const animation = Animated.spring(pop, { toValue: 1, friction: 6, useNativeDriver: true });
    animation.start();
    return () => animation.stop();
  }, [revealed, reduceMotion, picked, pop, verdict]);

  const fontSize = resultFontSize(picked, contentWidth);
  // Grows from the size it had while rolling.
  const nameScale = pop.interpolate({
    inputRange: [0, 1],
    outputRange: [rollingFontSize(picked, contentWidth) / fontSize, 1],
  });
  // Kept in the layout until the reveal so nothing jumps when it appears.
  const untilRevealed = revealed
    ? undefined
    : { accessibilityElementsHidden: true, pointerEvents: 'none' as const, style: styles.hidden };

  return (
    <Screen
      centered
      backgroundColor={colors.tint}
      headerRight={
        revealed && (
          <Animated.View style={[styles.share, { transform: [{ scale: pop }] }]}>
            <ShareButton onPress={() => setSharing(true)} />
          </Animated.View>
        )
      }
      footer={
        <View {...untilRevealed}>
          <Button label={onUnsure ? "Let's do it!" : 'Done'} onPress={onDone} />
          {onUnsure && <Button label="Am I happy with the result?" variant="plain" onPress={onUnsure} />}
        </View>
      }
    >
      <FittedWheel maxSize={WHEEL_SIZE} turn={turn} />
      {verdict && (
        <View {...untilRevealed}>
          <Text style={styles.verdict}>{verdict}</Text>
        </View>
      )}
      <View style={styles.nameArea}>
        {shuffling && (
          <RollingNames options={options} picked={picked} turn={turn} width={contentWidth} />
        )}
        <Animated.Text
          accessibilityElementsHidden={!revealed}
          style={[
            displayStyle(fontSize),
            styles.name,
            { transform: [{ scale: nameScale }] },
            !revealed && styles.hidden,
          ]}
          // Already sized to fill the width; scaling it further would split words.
          allowFontScaling={false}
        >
          {picked}
        </Animated.Text>
        {revealed && !reduceMotion && <Confetti />}
      </View>
      <Modal visible={sharing} animationType="fade">
        <SafeAreaProvider>
          <SharePreview result={result} onClose={() => setSharing(false)} />
        </SafeAreaProvider>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  verdict: { ...textStyle(21, '600', colors.green), textAlign: 'center' },
  // Room for three rolling names.
  nameArea: { minHeight: 160, justifyContent: 'center' },
  name: { textAlign: 'center' },
  hidden: { opacity: 0 },
  // Pops out of the share icon.
  share: { transformOrigin: 'right center' },
});
