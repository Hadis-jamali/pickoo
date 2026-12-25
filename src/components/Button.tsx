import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, MAX_CONTROL_SCALE, pressedStyle, textStyle } from '../theme';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'plain';
  disabled?: boolean;
};

export function Button({ label, onPress, variant = 'primary', disabled = false }: Props) {
  const primary = variant === 'primary';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.button,
        primary && styles.primary,
        pressed && pressedStyle,
        disabled && styles.disabled,
      ]}
    >
      <Text
        style={[styles.label, primary && styles.primaryLabel]}
        maxFontSizeMultiplier={MAX_CONTROL_SCALE}
      >
        {label}
      </Text>
    </Pressable>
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
