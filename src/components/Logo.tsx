import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';
import { useSettings } from '../context/SettingsContext';

// Logo: espadas cruzadas (marca do PF2e Guide no protótipo).
export default function Logo({ size = 40 }: { size?: number }) {
  const { colors } = useSettings();
  const s = { stroke: colors.gold, strokeWidth: 2.2, fill: 'none' as const };
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      accessibilityLabel="Logotipo de espadas cruzadas do PF2e Guide"
    >
      {/* lâmina 1 */}
      <Path d="M10 38 L34 12" {...s} strokeLinecap="round" />
      <Path d="M32 8 L38 14 L34 12 Z" fill={colors.gold} />
      {/* lâmina 2 */}
      <Path d="M38 38 L14 12" {...s} strokeLinecap="round" />
      <Path d="M16 8 L10 14 L14 12 Z" fill={colors.gold} />
      {/* guardas */}
      <Path d="M13 33 L19 39" {...s} strokeLinecap="round" />
      <Path d="M35 33 L29 39" {...s} strokeLinecap="round" />
      <Circle cx="24" cy="24" r="1.8" fill={colors.gold} />
    </Svg>
  );
}
