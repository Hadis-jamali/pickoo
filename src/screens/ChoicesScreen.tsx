import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Heading } from '../components/Heading';
import { OptionRow } from '../components/OptionRow';
import { Screen } from '../components/Screen';
import { cleanOptions, findRepeats } from '../decide';
import { MAX_OPTIONS, MIN_OPTIONS } from '../rules';
import { colors, MAX_CONTROL_SCALE, pressedStyle, textStyle } from '../theme';

type Props = {
  options: string[];
  onChange: (options: string[]) => void;
  onBack: () => void;
  onDecide: (options: string[]) => void;
};

export function ChoicesScreen({ options, onChange, onBack, onDecide }: Props) {
  const ready = cleanOptions(options);
  const repeats = findRepeats(options);

  // Inputs are uncontrolled so React doesn't write text back while the user types.
  // Bumping this remounts them after one is cleared or removed.
  const [version, setVersion] = useState(0);

  const setOption = (index: number, text: string) =>
    onChange(options.map((option, i) => (i === index ? text : option)));

  const canRemove = options.length > MIN_OPTIONS;

  // Extra rows are removed; the minimum ones are only cleared.
  const clearOption = (index: number) => {
    if (canRemove) onChange(options.filter((_, i) => i !== index));
    else setOption(index, '');
    setVersion(version + 1);
  };

  return (
    <Screen
      onBack={onBack}
      footer={
        <Button
          label="Decide for me"
          disabled={ready.length < MIN_OPTIONS || repeats.length > 0}
          onPress={() => onDecide(ready)}
        />
      }
    >
      <Heading
        title="What are we overthinking?"
        subtitle={`Add ${MIN_OPTIONS} to ${MAX_OPTIONS} different options.`}
      />
      <View>
        {options.map((option, index) => (
          <OptionRow
            key={`${version}-${index}`}
            index={index}
            option={option}
            repeated={repeats.includes(index)}
            clearable={canRemove || option !== ''}
            onChange={(text) => setOption(index, text)}
            onClear={() => clearOption(index)}
          />
        ))}
        {options.length < MAX_OPTIONS && (
          <Pressable
            style={({ pressed }) => [styles.add, pressed && pressedStyle]}
            onPress={() => onChange([...options, ''])}
            accessibilityRole="button"
            accessibilityLabel="Add option"
          >
            <Text style={styles.addLabel} maxFontSizeMultiplier={MAX_CONTROL_SCALE}>
              + Add option
            </Text>
          </Pressable>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  add: { alignSelf: 'flex-start', minHeight: 60, justifyContent: 'center' },
  addLabel: textStyle(19, '700', colors.green),
});
