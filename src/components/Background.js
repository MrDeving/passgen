import React from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Pattern,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

// x and y are fractions of the screen, the last number is the star size in px.
const STARS = [
  [0.12, 0.07, 13],
  [0.86, 0.13, 9],
  [0.92, 0.46, 15],
  [0.06, 0.58, 10],
  [0.8, 0.84, 12],
  [0.22, 0.94, 8],
];

// A four-point sparkle, drawn in a -1..1 box.
const STAR_PATH =
  'M0 -1 C0.14 -0.3 0.3 -0.14 1 0 C0.3 0.14 0.14 0.3 0 1 C-0.14 0.3 -0.3 0.14 -1 0 C-0.3 -0.14 -0.14 -0.3 0 -1 Z';

// Draws the theme's decoration behind the screen: gradient, glow blobs,
// dot pattern and sparkles. Themes without any of these draw nothing.
export default function Background({ theme }) {
  const { width, height } = useWindowDimensions();
  const gradient = theme.gradient;
  const blobs = theme.blobs || [];
  if (!gradient && !blobs.length && !theme.dots && !theme.stars) return null;

  return (
    <Svg style={StyleSheet.absoluteFill} width={width} height={height} pointerEvents="none">
      <Defs>
        {gradient ? (
          <LinearGradient id="bgGradient" x1="0" y1="0" x2="0.6" y2="1">
            {gradient.map((c, i) => (
              <Stop key={i} offset={i / (gradient.length - 1)} stopColor={c} />
            ))}
          </LinearGradient>
        ) : null}
        {blobs.map((b, i) => (
          <RadialGradient key={i} id={`blob${i}`} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={b.color} stopOpacity={b.opacity} />
            <Stop offset="1" stopColor={b.color} stopOpacity={0} />
          </RadialGradient>
        ))}
        {theme.dots ? (
          <Pattern id="bgDots" width="14" height="14" patternUnits="userSpaceOnUse">
            <Circle cx="3" cy="3" r="1.3" fill={theme.dots} />
          </Pattern>
        ) : null}
      </Defs>

      {gradient ? <Rect x="0" y="0" width={width} height={height} fill="url(#bgGradient)" /> : null}
      {theme.dots ? <Rect x="0" y="0" width={width} height={height} fill="url(#bgDots)" /> : null}

      {blobs.map((b, i) => (
        <Circle
          key={i}
          cx={b.x * width}
          cy={b.y * height}
          r={b.r * width}
          fill={`url(#blob${i})`}
        />
      ))}

      {theme.stars
        ? STARS.map(([x, y, s], i) => (
            <Path
              key={i}
              d={STAR_PATH}
              fill={theme.stars}
              stroke={theme.ink}
              strokeWidth={0.1}
              transform={`translate(${x * width} ${y * height}) scale(${s})`}
            />
          ))
        : null}
    </Svg>
  );
}