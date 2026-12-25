import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Modal, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { hiddenFromScreenReaders } from '../accessibility';
import { Button } from '../components/Button';
import { Confetti } from '../components/Confetti';
import { Screen } from '../components/Screen';
import { ShareButton } from '../components/ShareButton';
import { joinOptions, knewIt, otherOptions, type Result } from '../decide';
import { resultFontSize } from '../rules';
import { colors, displayStyle, textStyle } from '../theme';
import { useContentWidth } from '../useContentWidth';
import { useShuffle } from '../useShuffle';
import { SharePreview } from './SharePreview';

type Props = {
  result: Result;
  onDone: () => void;
  onUnsure?: () => void;
};

export function RevealScreen({ result, onDone, onUnsure }: Props) {
  const { options, picked } = result;
  const verdict = knewIt(result) ? 'You knew it!' : "It's settled.";
  const { name, revealed, reduceMotion } = useShuffle(options, picked);
  const [pop] = useState(() => new Animated.Value(0));
  const contentWidth = useContentWidth();
  const [sharing, setSharing] = useState(false);
  const closeShare = () => setSharing(false);

  useEffect(() => {
    if (!revealed) return;
    AccessibilityInfo.announceForAccessibility(`${picked}. ${verdict}`);
    if (reduceMotion) {
      pop.setValue(1);
      return;
    }
    const animation = Animated.spring(pop, { toValue: 1, friction: 4, useNativeDriver: true });
    animation.start();
    return () => animation.stop();
  }, [revealed, reduceMotion, picked, pop, verdict]);

  const nameScale = revealed ? pop.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) : 1;
  // Kept in the layout until the reveal so nothing jumps when it appears.
  const untilRevealed = revealed
    ? undefined
    : { ...hiddenFromScreenReaders, pointerEvents: 'none' as const, style: styles.hidden };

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
          <Button label={onUnsure ? "Okay, let's do it" : 'Done'} onPress={onDone} />
          {onUnsure && <Button label="Hmm, not sure" variant="plain" onPress={onUnsure} />}
        </View>
      }
    >
      <View {...untilRevealed}>
        <Text style={styles.verdict}>{verdict}</Text>
      </View>
      <View style={styles.nameArea}>
        <Animated.Text
          style={[
            displayStyle(resultFontSize(name, contentWidth)),
            styles.name,
            { transform: [{ scale: nameScale }] },
          ]}
          // Already sized to fill the width; scaling it further would split words.
          allowFontScaling={false}
        >
          {name}
        </Animated.Text>
        {revealed && !reduceMotion && <Confetti />}
      </View>
      <View {...untilRevealed}>
        <Text style={styles.others}>Picked over {joinOptions(otherOptions(options, picked))}</Text>
      </View>
      <Modal visible={sharing} animationType="fade" onRequestClose={closeShare}>
        <SafeAreaProvider>
          <SharePreview result={result} onClose={closeShare} />
        </SafeAreaProvider>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  verdict: textStyle(21, '600', colors.green),
  nameArea: { minHeight: 124, justifyContent: 'center' },
  name: { transformOrigin: 'left center' },
  others: textStyle(18, '400', colors.muted),
  hidden: { opacity: 0 },
  // Pops out of the share icon.
  share: { transformOrigin: 'right center' },
});
