import { StyleSheet, Text, View } from 'react-native';
import { Heading } from '../components/Heading';
import { Screen } from '../components/Screen';
import { Tappable } from '../components/Tappable';
import { colors, displayStyle, MAX_DISPLAY_SCALE } from '../theme';

type Props = { options: string[]; onChoose: (option: string) => void };

export function WishScreen({ options, onChoose }: Props) {
  return (
    <Screen>
      <Heading title="Which one were you hoping for?" subtitle="You already know it." />
      <View style={styles.options}>
        {options.map((option) => (
          <Tappable
            key={option}
            label={option}
            onPress={() => onChoose(option)}
            style={styles.option}
          >
            <Text style={styles.label} maxFontSizeMultiplier={MAX_DISPLAY_SCALE}>
              {option}
            </Text>
          </Tappable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  options: { flex: 1, gap: 10 },
  option: {
    flexGrow: 1,
    minHeight: 56,
    maxHeight: 84,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 22,
    backgroundColor: colors.tint,
  },
  label: displayStyle(24),
});
