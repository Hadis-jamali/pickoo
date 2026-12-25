import { Pressable, StyleSheet } from 'react-native';
import { hiddenFromScreenReaders } from '../accessibility';
import { pressedStyle } from '../theme';
import { Icon, type IconName } from './Icon';

type Props = {
  icon: IconName;
  size: number;
  color: string;
  label: string;
  onPress: () => void;
  // Keeps its space in the layout but can't be seen, pressed or read aloud.
  hidden?: boolean;
};

export function IconButton({ icon, size, color, label, onPress, hidden = false }: Props) {
  return (
    <Pressable
      style={({ pressed }) => [styles.button, pressed && pressedStyle, hidden && styles.hidden]}
      disabled={hidden}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      {...(hidden && hiddenFromScreenReaders)}
    >
      <Icon name={icon} size={size} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  hidden: { opacity: 0 },
});
