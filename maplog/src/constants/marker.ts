import {colors} from './colors';

type LightColorKey = keyof typeof colors.light;

export type MarkerColor = 'red' | 'yellow' | 'blue' | 'green' | 'purple';

export const MARKER_CONFIG: Record<
  MarkerColor,
  {label: string; colorKey: LightColorKey; defaultName: string}
> = {
  red: {
    label: 'RED',
    colorKey: 'PINK_400' as LightColorKey,
    defaultName: 'RED',
  },
  blue: {
    label: 'BLUE',
    colorKey: 'BLUE_400' as LightColorKey,
    defaultName: 'BLUE',
  },
  yellow: {
    label: 'YELLOW',
    colorKey: 'YELLOW_400' as LightColorKey,
    defaultName: 'YELLOW',
  },
  green: {
    label: 'GREEN',
    colorKey: 'GREEN_400' as LightColorKey,
    defaultName: 'GREEN',
  },
  purple: {
    label: 'PURPLE',
    colorKey: 'PURPLE_400' as LightColorKey,
    defaultName: 'PURPLE',
  },
};
