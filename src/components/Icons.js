import React from 'react';
import Svg, { Path, Rect, Circle, Line } from 'react-native-svg';

const base = (size, color, strokeWidth) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: color,
  strokeWidth,
  strokeLinecap: 'square',
  strokeLinejoin: 'miter',
});

export function LockIcon({ size = 24, color = '#000', strokeWidth = 2.5 }) {
  return (
    <Svg {...base(size, color, strokeWidth)}>
      <Rect x="5" y="11" width="14" height="10" />
      <Path d="M8 11V8a4 4 0 0 1 8 0v3" />
      <Line x1="12" y1="15" x2="12" y2="17.5" />
    </Svg>
  );
}

export function CopyIcon({ size = 24, color = '#000', strokeWidth = 2.5 }) {
  return (
    <Svg {...base(size, color, strokeWidth)}>
      <Rect x="9" y="9" width="12" height="12" />
      <Path d="M5 15H3V3h12v2" />
    </Svg>
  );
}

export function RefreshIcon({ size = 24, color = '#000', strokeWidth = 2.5 }) {
  return (
    <Svg {...base(size, color, strokeWidth)}>
      <Path d="M19 12a7 7 0 1 1-2.05-4.95" />
      <Path d="M17.5 3.5V8H13" />
    </Svg>
  );
}

export function CheckIcon({ size = 24, color = '#000', strokeWidth = 3 }) {
  return (
    <Svg {...base(size, color, strokeWidth)}>
      <Path d="M4 12.5l5 5L20 6.5" />
    </Svg>
  );
}

export function SunIcon({ size = 24, color = '#000', strokeWidth = 2.5 }) {
  return (
    <Svg {...base(size, color, strokeWidth)}>
      <Circle cx="12" cy="12" r="4" />
      <Line x1="12" y1="2" x2="12" y2="4" />
      <Line x1="12" y1="20" x2="12" y2="22" />
      <Line x1="2" y1="12" x2="4" y2="12" />
      <Line x1="20" y1="12" x2="22" y2="12" />
      <Line x1="4.9" y1="4.9" x2="6.3" y2="6.3" />
      <Line x1="17.7" y1="17.7" x2="19.1" y2="19.1" />
      <Line x1="4.9" y1="19.1" x2="6.3" y2="17.7" />
      <Line x1="17.7" y1="6.3" x2="19.1" y2="4.9" />
    </Svg>
  );
}

export function PaletteIcon({ size = 24, color = '#000', strokeWidth = 2.5 }) {
  return (
    <Svg {...base(size, color, strokeWidth)}>
      <Path d="M12 3a9 9 0 0 0 0 18c1.5 0 2.2-1 2.2-2 0-1.4-1.2-1.7-1.2-2.8 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4-4-7.5-9-7.5z" />
      <Circle cx="8" cy="10" r="1.2" fill={color} stroke="none" />
      <Circle cx="12" cy="7" r="1.2" fill={color} stroke="none" />
      <Circle cx="16" cy="10" r="1.2" fill={color} stroke="none" />
    </Svg>
  );
}

export function CloseIcon({ size = 24, color = '#000', strokeWidth = 3 }) {
  return (
    <Svg {...base(size, color, strokeWidth)}>
      <Line x1="5" y1="5" x2="19" y2="19" />
      <Line x1="19" y1="5" x2="5" y2="19" />
    </Svg>
  );
}

export function MoonIcon({ size = 24, color = '#000', strokeWidth = 2.5 }) {
  return (
    <Svg {...base(size, color, strokeWidth)}>
      <Path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z" />
    </Svg>
  );
}