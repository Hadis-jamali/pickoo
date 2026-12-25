import { shareAsync } from 'expo-sharing';
import { useRef, useState } from 'react';
import { Alert, StyleSheet, View, type HostInstance } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import { Button } from '../components/Button';
import { Heading } from '../components/Heading';
import { Screen } from '../components/Screen';
import { ShareCard } from '../components/ShareCard';
import type { Result } from '../decide';

export function SharePreview({ result, onClose }: { result: Result; onClose: () => void }) {
  const picture = useRef<HostInstance>(null);
  const [sending, setSending] = useState(false);

  const send = async () => {
    setSending(true);
    try {
      const uri = await captureRef(picture, { format: 'png', fileName: 'pickoo' });
      await shareAsync(uri, { mimeType: 'image/png', UTI: 'public.png' });
    } catch (error) {
      console.warn('Could not share the result.', error);
      Alert.alert("Couldn't share the picture", 'Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <Screen
      footer={
        <>
          <Button label="Send to a friend" onPress={send} disabled={sending} />
          <Button label="Close" variant="plain" onPress={onClose} />
        </>
      }
    >
      <Heading title="Share the fun" subtitle="Your friend gets this picture." />
      <View style={styles.frame}>
        <ShareCard ref={picture} result={result} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  // Rounds the preview only; the shared picture keeps its corners.
  frame: { width: '100%', maxWidth: 360, alignSelf: 'center', borderRadius: 24, overflow: 'hidden' },
});
