import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';

import { colors } from '@/theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];

type Props = {
  name: IconName;
  size?: number;
  color?: ColorValue;
};

export function Icon({ name, size = 22, color = colors.text }: Props) {
  // The color goes through `style`: navigators hand out React Native's
  // `ColorValue`, which is wider than the icon set's own `color` prop type.
  return <Ionicons name={name} size={size} style={{ color }} />;
}
