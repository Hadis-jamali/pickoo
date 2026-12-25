import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

type Props = Omit<PressableProps, 'style'> & { label: string; style: StyleProp<ViewStyle> };

// Every button in the app: read aloud as a button, and slightly smaller while pressed.
export function Tappable({ label, style, ...props }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [style, pressed && { transform: [{ scale: 0.97 }] }]}
      {...props}
    />
  );
}
