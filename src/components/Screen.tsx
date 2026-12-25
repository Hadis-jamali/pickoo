import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, MAX_CONTENT_WIDTH, SCREEN_PADDING } from '../theme';
import { IconButton } from './IconButton';

type Props = {
  children: ReactNode;
  footer?: ReactNode;
  onBack?: () => void;
  centered?: boolean;
  backgroundColor?: string;
};

export function Screen({
  children,
  footer,
  onBack,
  centered = false,
  backgroundColor = colors.background,
}: Props) {
  return (
    <SafeAreaView style={[styles.fill, { backgroundColor }]}>
      <KeyboardAvoidingView style={styles.fill} behavior="padding">
        <View style={styles.header}>
          {onBack && (
            <IconButton icon="back" size={26} color={colors.ink} label="Back" onPress={onBack} />
          )}
        </View>
        <ScrollView
          contentContainerStyle={[styles.column, styles.content, centered && styles.centered]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          {children}
        </ScrollView>
        {footer && <View style={[styles.column, styles.footer]}>{footer}</View>}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  // Lines the arrow up with the text below it.
  header: { height: 48, paddingLeft: SCREEN_PADDING - 13 },
  column: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: SCREEN_PADDING,
  },
  content: { flexGrow: 1, gap: 24, paddingTop: 12, paddingBottom: 24 },
  centered: { justifyContent: 'center' },
  footer: { gap: 6, paddingTop: 8, paddingBottom: 12 },
});
