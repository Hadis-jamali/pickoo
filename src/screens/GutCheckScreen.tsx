import { StyleSheet, Text, View } from 'react-native';
import { Heading } from '../components/Heading';
import { Icon, type IconName } from '../components/Icon';
import { Screen } from '../components/Screen';
import { Tappable } from '../components/Tappable';
import { colors, displayStyle, MAX_DISPLAY_SCALE } from '../theme';

type AnswerProps = {
  label: string;
  icon: IconName;
  iconColor: string;
  backgroundColor: string;
  onPress: () => void;
};

function Answer({ label, icon, iconColor, backgroundColor, onPress }: AnswerProps) {
  return (
    <Tappable label={label} onPress={onPress} style={[styles.answer, { backgroundColor }]}>
      <Icon name={icon} size={64} color={iconColor} />
      <Text style={styles.label} maxFontSizeMultiplier={MAX_DISPLAY_SCALE}>
        {label}
      </Text>
    </Tappable>
  );
}

type Props = {
  onGood: () => void;
  onDisappointed: () => void;
};

export function GutCheckScreen({ onGood, onDisappointed }: Props) {
  return (
    <Screen>
      <Heading title="Are you secretly disappointed?" subtitle="Go with your first feeling." />
      <View style={styles.answers}>
        <Answer
          label="Nope, I'm good"
          icon="happy"
          iconColor={colors.green}
          backgroundColor={colors.tint}
          onPress={onGood}
        />
        <Answer
          label="A little bit…"
          icon="sad"
          iconColor={colors.ink}
          backgroundColor={colors.surface}
          onPress={onDisappointed}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  answers: { flex: 1, justifyContent: 'flex-end', gap: 16 },
  answer: {
    flexGrow: 1,
    minHeight: 150,
    maxHeight: 220,
    justifyContent: 'space-between',
    padding: 22,
    borderRadius: 28,
  },
  label: displayStyle(32),
});
