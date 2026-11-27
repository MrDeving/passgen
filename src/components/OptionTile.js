import React from 'react';
import { Text, View } from 'react-native';
import { BrutalButton } from './Brutal';
import { CheckIcon } from './Icons';
import { ON_ACCENT } from '../theme';

export default function OptionTile({
  theme,
  title,
  hint,
  on,
  color,
  onPress,
  style,
}) {
  const fg = on ? ON_ACCENT : theme.text;
  return (
    <BrutalButton
      theme={theme}
      onPress={onPress}
      color={on ? color : theme.card}
      sunken={on}
      style={style}
      label={title}
      role="checkbox"
      state={{ checked: on }}
      innerStyle={{
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        gap: 10,
      }}
    >
      <View
        style={{
          width: 26,
          height: 26,
          borderWidth: Math.max(theme.border, 2),
          borderRadius: theme.checkRadius,
          borderColor: fg,
          backgroundColor: on ? ON_ACCENT : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {on && <CheckIcon size={18} color="#FFFFFF" strokeWidth={3.5} />}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[theme.t, { color: fg, fontSize: 15 }]}>{title}</Text>
        {hint ? (
          <Text style={{ color: fg, fontFamily: theme.t.fontFamily, fontWeight: '700', fontSize: 12, opacity: 0.85 }}>
            {hint}
          </Text>
        ) : null}
      </View>
    </BrutalButton>
  );
}