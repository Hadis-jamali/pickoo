import { StyleSheet, Text, View } from 'react-native';
import { bubbleTail, colors, MAX_CONTROL_SCALE, textStyle } from '../theme';
import { Icon } from './Icon';
import { Tappable } from './Tappable';

const TAIL_SIZE = 12;

export function ShareButton({ onPress }: { onPress: () => void }) {
  return (
    <Tappable label="Share with a friend" onPress={onPress} style={styles.button}>
      <View style={styles.bubble}>
        <View style={styles.tail} />
        <Text style={styles.label} maxFontSizeMultiplier={MAX_CONTROL_SCALE}>
          Share with a friend?
        </Text>
      </View>
      <Icon name="share" size={26} color={colors.green} />
    </Tappable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 14, paddingRight: 11 },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: colors.white,
  },
  // Points at the icon.
  tail: {
    ...bubbleTail(TAIL_SIZE),
    right: -TAIL_SIZE / 3,
    top: '50%',
    marginTop: -TAIL_SIZE / 2,
  },
  label: textStyle(15, '700', colors.green),
});
