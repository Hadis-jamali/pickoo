import { StyleSheet, Text, View } from 'react-native';
import { joinOptions } from '../decide';
import { colors, MAX_CONTROL_SCALE, textStyle } from '../theme';
import { Icon } from './Icon';
import { Tappable } from './Tappable';

type Props = {
  decisions: string[][];
  onSelect: (options: string[]) => void;
  onClear: () => void;
};

export function RecentDecisions({ decisions, onSelect, onClear }: Props) {
  return (
    <View style={styles.list}>
      <View style={styles.header}>
        <Text
          style={styles.title}
          accessibilityRole="header"
          maxFontSizeMultiplier={MAX_CONTROL_SCALE}
        >
          Recent
        </Text>
        <Tappable label="Clear recent" onPress={onClear} style={styles.clear}>
          <Text style={styles.clearLabel} maxFontSizeMultiplier={MAX_CONTROL_SCALE}>
            Clear
          </Text>
        </Tappable>
      </View>
      {decisions.map((options) => {
        const label = joinOptions(options, 'or');
        return (
          <Tappable
            key={label}
            label={label}
            onPress={() => onSelect(options)}
            style={styles.decision}
          >
            <Text
              style={styles.decisionLabel}
              numberOfLines={2}
              maxFontSizeMultiplier={MAX_CONTROL_SCALE}
            >
              {label}
            </Text>
            <Icon name="again" size={20} color={colors.green} />
          </Tappable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 10 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: textStyle(16, '600', colors.muted),
  clear: { minHeight: 44, justifyContent: 'center', paddingLeft: 20 },
  clearLabel: textStyle(16, '600', colors.green),
  decision: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: colors.tint,
  },
  decisionLabel: { ...textStyle(18, '600'), flex: 1 },
});
