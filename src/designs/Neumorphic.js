import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { CheckIcon, CopyIcon, PaletteIcon, RefreshIcon } from '../components/Icons';
import { LEVEL_COLORS, PasswordChars, TYPES } from './shared';

// NEUMORPHISM: everything is the same soft plastic as the background.
// Raised things have a light and a dark shadow, sunken things have them inside.
function shadow(theme, inset, d = 8, b = 16) {
  const n = theme.neu;
  const i = inset ? 'inset ' : '';
  return `${i}${d}px ${d}px ${b}px ${n.dark}, ${i}-${d}px -${d}px ${b}px ${n.light}`;
}

function Raised({ theme, style, children, inset = false, d, b }) {
  return (
    <View style={[{ backgroundColor: theme.bg, boxShadow: shadow(theme, inset, d, b) }, style]}>
      {children}
    </View>
  );
}

function RoundButton({ theme, size, onPress, label, children }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={label}
      style={({ pressed }) => ({
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.bg,
        boxShadow: shadow(theme, pressed, 7, 14),
      })}
    >
      {children}
    </Pressable>
  );
}

function Toggle({ theme, title, hint, on, color, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      style={({ pressed }) => [
        {
          backgroundColor: theme.bg,
          borderRadius: 20,
          padding: 14,
          boxShadow: shadow(theme, on || pressed, 6, 12),
        },
        style,
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: on ? color : theme.bg,
            boxShadow: shadow(theme, !on, 2, 4),
          }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ color: theme.text, fontWeight: on ? '800' : '600', fontSize: 14 }}>{title}</Text>
          {hint ? <Text style={{ color: theme.muted, fontSize: 12, marginTop: 1 }}>{hint}</Text> : null}
        </View>
      </View>
    </Pressable>
  );
}

export default function Neumorphic({ g, theme, openPicker }) {
  const { strength, opts, length } = g;
  const sColor = theme[LEVEL_COLORS[strength.level - 1]];
  const cap = { color: theme.muted, fontSize: 12, fontWeight: '800', letterSpacing: 1.5 };

  return (
    <ScrollView contentContainerStyle={{ padding: 28, paddingBottom: 56 }} showsVerticalScrollIndicator={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ color: theme.text, fontSize: 28, fontWeight: '800' }}>passgen</Text>
        <RoundButton theme={theme} size={50} onPress={openPicker} label="Design settings">
          <PaletteIcon size={22} color={theme.text} strokeWidth={2} />
        </RoundButton>
      </View>

      <Raised theme={theme} style={{ marginTop: 26, borderRadius: 32, padding: 22 }}>
        <Text style={cap}>YOUR PASSWORD</Text>
        <Raised
          theme={theme}
          inset
          d={5}
          b={10}
          style={{ marginTop: 14, borderRadius: 22, padding: 18, minHeight: 110, justifyContent: 'center' }}
        >
          <PasswordChars
            password={g.password}
            theme={theme}
            style={{ fontSize: 21, lineHeight: 30, fontWeight: '700', textAlign: 'center', letterSpacing: 1 }}
          />
        </Raised>
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 28, marginTop: 26, marginBottom: 6 }}>
          <RoundButton theme={theme} size={72} onPress={g.onCopy} label="Copy password">
            {g.copied ? (
              <CheckIcon size={28} color="#2F9E5B" />
            ) : (
              <CopyIcon size={28} color={theme.text} strokeWidth={2} />
            )}
          </RoundButton>
          <RoundButton theme={theme} size={72} onPress={g.onRegenerate} label="Generate new password">
            <RefreshIcon size={28} color={theme.text} strokeWidth={2} />
          </RoundButton>
        </View>
        <Text style={{ textAlign: 'center', color: theme.muted, fontWeight: '700', fontSize: 12 }}>
          {g.copied ? 'COPIED' : 'TAP TO COPY'}
        </Text>
      </Raised>

      <Raised theme={theme} style={{ marginTop: 26, borderRadius: 28, padding: 22 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={cap}>STRENGTH</Text>
          <Text style={{ color: theme.text, fontWeight: '800', fontSize: 13 }}>
            {strength.label} · {strength.bits} bits
          </Text>
        </View>
        <Raised theme={theme} inset d={3} b={6} style={{ marginTop: 14, height: 18, borderRadius: 9, padding: 3 }}>
          <View style={{ width: `${strength.level * 25}%`, flex: 1, borderRadius: 6, backgroundColor: sColor }} />
        </Raised>
      </Raised>

      <Raised theme={theme} style={{ marginTop: 26, borderRadius: 28, padding: 22 }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <Text style={cap}>LENGTH</Text>
          <Text style={{ color: theme.text, fontSize: 36, fontWeight: '800' }}>{length}</Text>
        </View>
        <Slider
          style={{ height: 44, marginTop: 6 }}
          minimumValue={6}
          maximumValue={64}
          step={1}
          value={length}
          onValueChange={g.setLength}
          minimumTrackTintColor={theme.track}
          maximumTrackTintColor="rgba(0,0,0,0.1)"
          thumbTintColor={theme.thumb}
          accessibilityLabel="Password length"
        />
      </Raised>

      <Text style={{ ...cap, marginTop: 30, marginBottom: 16 }}>CHARACTERS</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 18 }}>
        {TYPES.map((t) => (
          <Toggle
            key={t.key}
            theme={theme}
            title={t.title}
            hint={t.hint}
            color={theme[t.color]}
            on={opts[t.key]}
            onPress={() => g.toggleType(t.key)}
            style={{ width: '47%' }}
          />
        ))}
      </View>
      <Toggle
        theme={theme}
        title="Exclude look-alikes"
        hint="I  l  1  O  0  o"
        color={theme.orange}
        on={opts.excludeLookalikes}
        onPress={g.toggleLookalikes}
        style={{ marginTop: 18 }}
      />
    </ScrollView>
  );
}