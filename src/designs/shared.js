import React from 'react';
import { Platform, Text } from 'react-native';

export const MONO = Platform.select({ ios: 'Menlo', default: 'monospace' });

export const TYPES = [
  { key: 'upper', title: 'Uppercase', hint: 'ABC', color: 'yellow' },
  { key: 'lower', title: 'Lowercase', hint: 'abc', color: 'pink' },
  { key: 'numbers', title: 'Numbers', hint: '123', color: 'blue' },
  { key: 'symbols', title: 'Symbols', hint: '#$%', color: 'green' },
];

export const LEVEL_COLORS = ['red', 'orange', 'blue', 'green'];

// The password with digits and symbols tinted.
export function PasswordChars({ password, theme, style }) {
  return (
    <Text selectable style={[{ fontFamily: MONO, color: theme.text }, style]}>
      {[...password].map((c, i) => (
        <Text
          key={i}
          style={{
            color: /[0-9]/.test(c) ? theme.digit : /[A-Za-z]/.test(c) ? theme.text : theme.symbol,
          }}
        >
          {c}
        </Text>
      ))}
    </Text>
  );
}