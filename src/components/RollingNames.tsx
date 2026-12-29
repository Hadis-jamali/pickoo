import { Animated, StyleSheet, Text, View } from 'react-native';
import { rollingFontSize } from '../rules';
import { colors, displayStyle } from '../theme';

const ROW_HEIGHT = 60;
// Not divisible by any number of options, so the names never start on the pick.
const STEPS = 13;
// Where a name appears, passes the middle and is gone, in rows from the middle.
// It is gone before it reaches the wheel or the edge of a small screen.
const STOPS = [-1.4, -1, 0, 1, 1.4];

type Props = { options: string[]; picked: string; turn: Animated.Value; width: number };

// Rolls through the options like a slot machine and stops on the pick.
export function RollingNames({ options, picked, turn, width }: Props) {
  const pickedIndex = options.indexOf(picked);
  // One extra row, so there is a name below the pick too.
  const rows = Array.from(
    { length: STEPS + 2 },
    (_, row) => options.at((pickedIndex + row - STEPS) % options.length)!,
  );

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none" accessibilityElementsHidden>
      {rows.map((name, row) => {
        const whilePassing = (outputRange: number[]) =>
          turn.interpolate({
            inputRange: STOPS.map((stop) => (row + stop) / STEPS),
            outputRange,
            extrapolate: 'clamp',
          });

        return (
          <Animated.View
            key={row}
            style={[
              styles.row,
              {
                opacity: whilePassing([0, 0.4, 1, 0.4, 0]),
                transform: [
                  { translateY: whilePassing(STOPS.map((stop) => -stop * ROW_HEIGHT)) },
                  { scale: whilePassing([0.7, 0.7, 1, 0.7, 0.7]) },
                ],
              },
            ]}
          >
            <Text
              style={[displayStyle(rollingFontSize(name, width)), styles.name]}
              numberOfLines={1}
              allowFontScaling={false}
            >
              {name}
            </Text>
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { ...StyleSheet.absoluteFill, justifyContent: 'center' },
  // Gray, so a passing name doesn't look like the result.
  name: { color: colors.muted, textAlign: 'center' },
});
