import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Heading } from '../components/Heading';
import { OptionRow } from '../components/OptionRow';
import { RecentDecisions } from '../components/RecentDecisions';
import { Screen } from '../components/Screen';
import { Tappable } from '../components/Tappable';
import { cleanOptions, findRepeats } from '../decide';
import { addRecent, loadRecent, saveRecent } from '../recent';
import { MAX_OPTIONS, MIN_OPTIONS } from '../rules';
import { colors, MAX_CONTROL_SCALE, textStyle } from '../theme';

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
  // Bumping this remounts them when their text changes in another way.
  const [version, setVersion] = useState(0);

  const [recent, setRecent] = useState(loadRecent);
  const untouched = options.every((option) => option === '');

  const setOption = (index: number, text: string) =>
    onChange(options.map((option, i) => (i === index ? text : option)));

  const canRemove = options.length > MIN_OPTIONS;

  // Extra rows are removed; the minimum ones are only cleared.
  const clearOption = (index: number) => {
    if (canRemove) onChange(options.filter((_, i) => i !== index));
    else setOption(index, '');
    setVersion(version + 1);
  };

  const reuse = (decision: string[]) => {
    onChange(decision);
    setVersion(version + 1);
  };

  const clearRecent = () => {
    saveRecent([]);
    setRecent([]);
  };

  const decide = () => {
    saveRecent(addRecent(recent, ready));
    onDecide(ready);
  };

  return (
    <Screen
      onBack={onBack}
      footer={
        <Button
          label="Decide for me"
          disabled={ready.length < MIN_OPTIONS || repeats.length > 0}
          onPress={decide}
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
          <Tappable
            label="Add option"
            onPress={() => onChange([...options, ''])}
            style={styles.add}
          >
            <Text style={styles.addLabel} maxFontSizeMultiplier={MAX_CONTROL_SCALE}>
              + Add option
            </Text>
          </Tappable>
        )}
      </View>
      {untouched && recent.length > 0 && (
        <RecentDecisions decisions={recent} onSelect={reuse} onClear={clearRecent} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  add: { alignSelf: 'flex-start', minHeight: 60, justifyContent: 'center' },
  addLabel: textStyle(19, '700', colors.green),
});
