import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

export const PalmIcon = ({ size = 32, color = 'white' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M12 22V10" />
    <Path d="M12 10C8 10 5 14 5 14C5 14 6 9 12 8C18 9 19 14 19 14C19 14 16 10 12 10Z" />
    <Path d="M12 8C10 5 6 4 6 4C6 4 9 2 12 5C15 2 18 4 18 4C18 4 14 5 12 8Z" />
    <Path d="M12 10C9 12 4 11 4 11C4 11 7 7 12 8" />
    <Path d="M12 10C15 12 20 11 20 11C20 11 17 7 12 8" />
  </Svg>
);

export const PineIcon = ({ size = 32, color = 'white' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M12 22v-4" />
    <Path d="M12 2L4 10h3l-4 8h18l-4-8h3L12 2z" />
  </Svg>
);

export const LeafIcon = ({ size = 32, color = 'white' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <Path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </Svg>
);

export const LeafIconSmall = ({ size = 20, color = '#15803d' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <Path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </Svg>
);

export const FlowerIcon = ({ size = 20, color = '#be185d' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Circle cx="12" cy="12" r="3" />
    <Path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5" />
  </Svg>
);

export const BackArrowIcon = ({ size = 24, color = 'white' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M19 12H5" />
    <Path d="M12 19l-7-7 7-7" />
  </Svg>
);

export const getIconForType = (iconType, size = 32, color = 'white') => {
  switch (iconType) {
    case 'palm': return <PalmIcon size={size} color={color} />;
    case 'pine': return <PineIcon size={size} color={color} />;
    case 'leaf': return <LeafIcon size={size} color={color} />;
    default:     return <LeafIcon size={size} color={color} />;
  }
};
