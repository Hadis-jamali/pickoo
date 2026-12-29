import type { ReactNode, Ref } from 'react';
import { StyleSheet, Text, View, type HostInstance } from 'react-native';
import { APP_NAME } from '../brand';
import { joinOptions, type Result } from '../decide';
import { resultFontSize } from '../rules';
import { colors, displayStyle, textStyle } from '../theme';
import { Wheel } from './Wheel';

const BUBBLE_WIDTH = 240;
const BUBBLE_PADDING = 15;
const MAX_PICK_SIZE = 30;

function Bubble({ mine = false, children }: { mine?: boolean; children: ReactNode }) {
  return (
    <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
      <Text style={mine ? styles.mineText : styles.theirsText} allowFontScaling={false}>
        {children}
      </Text>
    </View>
  );
}

const pickSize = (pick: string) =>
  Math.min(MAX_PICK_SIZE, resultFontSize(pick, BUBBLE_WIDTH - 2 * BUBBLE_PADDING));

// The picture people share: a chat with Pickoo. It grows taller when the options are long.
export function ShareCard({ ref, result }: { ref: Ref<HostInstance>; result: Result }) {
  const { options, picked, rejected } = result;
  const firstPick = rejected ?? picked;

  const reactions = rejected ? ['I changed my mind.', picked] : ["Let's do it!"];
  const reply = rejected ? 'You knew it! 😄' : "What a ride! Now I'm dizzy. 😄";

  return (
    <View ref={ref} style={styles.card} collapsable={false}>
      <View style={styles.header}>
        <View style={styles.wheel}>
          <Wheel />
        </View>
        <View>
          <Text style={styles.name} allowFontScaling={false}>
            {APP_NAME}
          </Text>
          <Text style={styles.small} allowFontScaling={false}>
            decides for me
          </Text>
        </View>
      </View>
      <Bubble mine>{joinOptions(options)}?</Bubble>
      <Bubble>
        <Text style={displayStyle(pickSize(firstPick))}>{firstPick}</Text>
      </Bubble>
      {reactions.map((reaction) => (
        <Bubble key={reaction} mine>
          {reaction}
        </Bubble>
      ))}
      <Bubble>{reply}</Bubble>
      <View style={styles.footer}>
        <Text style={styles.invite} allowFontScaling={false}>
          {`Can't decide? Try ${APP_NAME}`}
        </Text>
        <Text style={styles.small} allowFontScaling={false}>
          Free on the App Store
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wheel: { width: 56, height: 56 },
  card: {
    minHeight: 430,
    gap: 10,
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 16,
    backgroundColor: colors.tint,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 5 },
  name: displayStyle(21),
  small: textStyle(12, '400', colors.muted),
  bubble: {
    maxWidth: BUBBLE_WIDTH,
    paddingHorizontal: BUBBLE_PADDING,
    paddingVertical: 10,
    borderRadius: 19,
  },
  mine: { alignSelf: 'flex-end', borderBottomRightRadius: 4, backgroundColor: colors.green },
  theirs: { alignSelf: 'flex-start', borderBottomLeftRadius: 4, backgroundColor: colors.white },
  mineText: textStyle(17, '500', colors.white),
  theirsText: textStyle(17),
  footer: { alignItems: 'center', gap: 2, marginTop: 'auto', paddingTop: 10 },
  invite: textStyle(13, '700', colors.darkGray),
});
