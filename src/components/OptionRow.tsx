import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { MAX_OPTION_LENGTH } from '../rules';
import { colors, MAX_CONTROL_SCALE, MAX_DISPLAY_SCALE, textStyle } from '../theme';
import { IconButton } from './IconButton';

const ORDINALS = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth'];

type Props = {
  index: number;
  option: string;
  repeated: boolean;
  clearable: boolean;
  onChange: (text: string) => void;
  onClear: () => void;
};

export function OptionRow({ index, option, repeated, clearable, onChange, onClear }: Props) {
  const [focused, setFocused] = useState(false);
  // React Native writes a changed defaultValue into the input, which drops letters while typing.
  const [initialOption] = useState(option);

  return (
    <View>
      <View style={[styles.row, focused && styles.rowFocused, repeated && styles.rowError]}>
        <TextInput
          style={styles.input}
          defaultValue={initialOption}
          onChangeText={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={`${ORDINALS[index]} option`}
          placeholderTextColor={colors.muted}
          selectionColor={colors.green}
          maxLength={MAX_OPTION_LENGTH}
          autoCorrect={false}
          maxFontSizeMultiplier={MAX_CONTROL_SCALE}
          returnKeyType="done"
          accessibilityLabel={`Option ${index + 1}`}
        />
        {/* Always mounted so the input doesn't resize while the first letter is typed. */}
        <IconButton
          icon="close"
          size={22}
          color={colors.muted}
          label={`Clear option ${index + 1}`}
          onPress={onClear}
          hidden={!clearable}
        />
      </View>
      {repeated && (
        <Text style={styles.error} maxFontSizeMultiplier={MAX_DISPLAY_SCALE}>
          Already added
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    // Room for the error of the row above, so rows don't move when it appears.
    paddingTop: 12,
    borderBottomWidth: 2,
    borderBottomColor: colors.line,
  },
  rowFocused: { borderBottomColor: colors.green },
  rowError: { borderBottomColor: colors.error },
  // No custom font or weight: on iOS it can make typing drop letters (facebook/react-native#58904).
  input: { flex: 1, minHeight: 54, paddingVertical: 12, fontSize: 26, color: colors.ink },
  error: { ...textStyle(12, '600', colors.error), position: 'absolute', top: '100%', marginTop: 2 },
});
