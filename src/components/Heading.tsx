import { StyleSheet, Text, View } from 'react-native';
import { colors, displayStyle, MAX_DISPLAY_SCALE, textStyle } from '../theme';

export function Heading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.heading}>
      <Text
        style={styles.title}
        accessibilityRole="header"
        maxFontSizeMultiplier={MAX_DISPLAY_SCALE}
      >
        {title}
      </Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { gap: 10 },
  title: displayStyle(36),
  subtitle: textStyle(17, '400', colors.muted),
});
