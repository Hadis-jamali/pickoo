import type { ReactNode } from 'react';
import { Animated, StyleSheet } from 'react-native';
import Svg, { Circle, Ellipse, G, Path } from 'react-native-svg';
import { colors, wheelColors } from '../theme';

// Drawn on a 1024-point grid. The app icon in assets/ shows the same wheel and face.
const VIEW = { x: 40, y: 25, size: 944 };
const CENTER = { cx: 512, cy: 497 };
const SLICE = 'M512 497 407 243A275 275 0 0 1 617 243Z';
const POINTER = 'M512 154 468 497H556Z';
const ORBITS = 'M94 301C170 120 380-25 708 79M930 689C850 870 640 1010 320 907';
const RIPPLES =
  'M874 290A53 53 0 0 1 874 384M908 290A53 53 0 0 1 908 384M113 531A53 53 0 0 0 113 625M147 531A53 53 0 0 0 147 625';
const EYES = [418, 606];
const EYE_Y = 412;
const MOUTH = 'M412 594H612Q604 704 512 704 420 704 412 594Z';
const TONGUE = 'M456 684Q512 634 568 684 544 704 512 704 480 704 456 684Z';

// Where the pupils turn around: the middle of each eye, as a share of the drawing.
const eyeOrigin = (x: number) =>
  [x - VIEW.x, EYE_Y - VIEW.y].map((offset) => `${(offset / VIEW.size) * 100}%`).join(' ');

type Turn = Animated.AnimatedInterpolation<string>;

function Layer({ children, rotate, origin }: { children: ReactNode; rotate?: Turn; origin?: string }) {
  return (
    <Animated.View
      style={[
        StyleSheet.absoluteFill,
        rotate && { transform: [{ rotate }], transformOrigin: origin },
      ]}
      accessibilityElementsHidden
    >
      <Svg width="100%" height="100%" viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.size} ${VIEW.size}`}>
        {children}
      </Svg>
    </Animated.View>
  );
}

// Fills its parent, which must be square. The face stays upright while the rest turns.
export function Wheel({ turn }: { turn?: Animated.Value }) {
  // Whole turns, so everything ends where it started.
  const rotate = turn?.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '1080deg'] });

  return (
    <>
      <Layer rotate={rotate}>
        <G fill="none" stroke={wheelColors.clay}>
          <Path d={ORBITS} strokeWidth={11} />
          <Path d={RIPPLES} strokeWidth={10} />
        </G>
        <Circle cx={132} cy={230} r={38} fill={wheelColors.dot} />
        <Circle cx={888} cy={757} r={38} fill={wheelColors.dot} />
        <Circle {...CENTER} r={284} fill={wheelColors.lime} />
        {[0, 90, 180, 270].map((angle) => (
          <Path
            key={angle}
            d={SLICE}
            fill={wheelColors.clay}
            transform={`rotate(${angle} ${CENTER.cx} ${CENTER.cy})`}
          />
        ))}
        <Circle {...CENTER} r={284} fill="none" stroke={wheelColors.rim} strokeWidth={19} />
      </Layer>
      <Layer>
        <Path d={POINTER} fill={wheelColors.rim} />
        <Circle {...CENTER} r={42.5} fill={colors.white} stroke={wheelColors.rim} strokeWidth={25} />
        {EYES.map((x) => (
          <Ellipse
            key={x}
            cx={x}
            cy={EYE_Y}
            rx={44}
            ry={52}
            fill={colors.white}
            stroke={wheelColors.rim}
            strokeWidth={13}
          />
        ))}
        <Path d={MOUTH} fill={wheelColors.rim} />
        <Path d={TONGUE} fill={wheelColors.tongue} />
      </Layer>
      {EYES.map((x) => (
        <Layer key={x} rotate={rotate} origin={eyeOrigin(x)}>
          <Circle cx={x + 14} cy={EYE_Y - 16} r={22} fill={wheelColors.rim} />
        </Layer>
      ))}
    </>
  );
}
