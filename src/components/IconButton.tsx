import { StyleSheet } from 'react-native';
import { hiddenFromScreenReaders } from '../accessibility';
import { Icon, type IconName } from './Icon';
import { Tappable } from './Tappable';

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
    <Tappable
      label={label}
      onPress={onPress}
      disabled={hidden}
      style={[styles.button, hidden && styles.hidden]}
      {...(hidden && hiddenFromScreenReaders)}
    >
      <Icon name={icon} size={size} color={color} />
    </Tappable>
  );
}

const styles = StyleSheet.create({
  button: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  hidden: { opacity: 0 },
});
