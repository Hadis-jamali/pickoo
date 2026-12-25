import Svg, { Path } from 'react-native-svg';
import { hiddenFromScreenReaders } from '../accessibility';

const paths = {
  again: 'M5 4V9H10M5.6 9A8 8 0 1 1 4.6 15',
  back: 'M10 5 3 12 10 19M3 12H21',
  close: 'M6 6 18 18M18 6 6 18',
  happy: 'M7 6.5V9M17 6.5V9M5 15Q12 22 19 15',
  share: 'M12 15V3M7.5 7.5 12 3 16.5 7.5M8 11H5V21H19V11H16',
  sad: 'M7 6.5V9M17 6.5V9M6 18Q12 14 18 17',
};

export type IconName = keyof typeof paths;

type Props = { name: IconName; size: number; color: string };

export function Icon({ name, size, color }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...hiddenFromScreenReaders}>
      <Path
        d={paths[name]}
        fill="none"
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
