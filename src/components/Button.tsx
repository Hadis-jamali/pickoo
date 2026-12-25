import { StyleSheet, Text } from 'react-native';
import { colors, MAX_CONTROL_SCALE, textStyle } from '../theme';
import { Tappable } from './Tappable';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'plain';
  disabled?: boolean;
};

export function Button({ label, onPress, variant = 'primary', disabled = false }: Props) {
  const primary = variant === 'primary';
  return (
    <Tappable
      label={label}
      onPress={onPress}
      disabled={disabled}
      style={[styles.button, primary && styles.primary, disabled && styles.disabled]}
    >
      <Text
        style={[styles.label, primary && styles.primaryLabel]}
        maxFontSizeMultiplier={MAX_CONTROL_SCALE}
      >
        {label}
      </Text>
    </Tappable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 60,
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: colors.green },
  disabled: { opacity: 0.4 },
  label: { ...textStyle(19), textAlign: 'center' },
  primaryLabel: { color: colors.white },
});
