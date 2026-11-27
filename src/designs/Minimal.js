import React from 'react';
import { Pressable, ScrollView, Switch, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { PaletteIcon } from '../components/Icons';
import { PasswordChars, TYPES } from './shared';

// MINIMALISM: no cards, no shadows. Big light password, hairlines, text-only actions.
function Row({ theme, title, hint, value, onValueChange }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: theme.line,
      }}
    >
      <View>
        <Text style={{ color: theme.text, fontSize: 16, fontWeight: '500' }}>{title}</Text>
        {hint ? <Text style={{ color: theme.muted, fontSize: 12, marginTop: 2 }}>{hint}</Text> : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#DCDCD8', true: theme.ink }}
        thumbColor="#FFFFFF"
        ios_backgroundColor="#DCDCD8"
      />
    </View>
  );
}

export default function Minimal({ g, theme, openPicker }) {
  const { strength, opts, length } = g;
  const faint = { color: theme.muted, fontSize: 12, letterSpacing: 2.5, fontWeight: '500' };

  return (
    <ScrollView contentContainerStyle={{ padding: 28, paddingBottom: 56 }} showsVerticalScrollIndicator={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={faint}>PASSGEN</Text>
        <Pressable onPress={openPicker} accessibilityLabel="Design settings" hitSlop={12}>
          <PaletteIcon size={22} color={theme.muted} strokeWidth={1.5} />
        </Pressable>
      </View>

      <View style={{ marginTop: 56, minHeight: 130, justifyContent: 'center' }}>
        <PasswordChars
          password={g.password}
          theme={theme}
          style={{ fontSize: 30, lineHeight: 44, fontWeight: '300', letterSpacing: 0.5 }}
        />
      </View>

      <View style={{ flexDirection: 'row', gap: 28, marginTop: 20 }}>
        <Pressable onPress={g.onCopy} accessibilityLabel="Copy password" hitSlop={10}>
          <Text
            style={{
              color: theme.text,
              fontSize: 16,
              fontWeight: '600',
              borderBottomWidth: 1.5,
              borderBottomColor: theme.text,
              paddingBottom: 2,
            }}
          >
            {g.copied ? 'Copied' : 'Copy'}
          </Text>
        </Pressable>
        <Pressable onPress={g.onRegenerate} accessibilityLabel="Generate new password" hitSlop={10}>
          <Text style={{ color: theme.muted, fontSize: 16, fontWeight: '500' }}>New</Text>
        </Pressable>
      </View>

      <View style={{ marginTop: 44 }}>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {[1, 2, 3, 4].map((i) => (
            <View
              key={i}
              style={{ flex: 1, height: 2, backgroundColor: i <= strength.level ? theme.ink : theme.line }}
            />
          ))}
        </View>
        <Text style={{ color: theme.muted, fontSize: 13, marginTop: 10 }}>
          {strength.label} · {strength.bits} bits
        </Text>
      </View>

      <View style={{ marginTop: 40, borderTopWidth: 1, borderTopColor: theme.line, paddingTop: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '500' }}>Length</Text>
          <Text style={{ color: theme.text, fontSize: 22, fontWeight: '300' }}>{length}</Text>
        </View>
        <Slider
          style={{ height: 40, marginHorizontal: -6 }}
          minimumValue={6}
          maximumValue={64}
          step={1}
          value={length}
          onValueChange={g.setLength}
          minimumTrackTintColor={theme.ink}
          maximumTrackTintColor={theme.line}
          thumbTintColor={theme.ink}
          accessibilityLabel="Password length"
        />
      </View>

      <View style={{ marginTop: 18, borderTopWidth: 1, borderTopColor: theme.line }}>
        {TYPES.map((t) => (
          <Row
            key={t.key}
            theme={theme}
            title={t.title}
            hint={t.hint}
            value={opts[t.key]}
            onValueChange={() => g.toggleType(t.key)}
          />
        ))}
        <Row
          theme={theme}
          title="Exclude look-alikes"
          hint="I  l  1  O  0  o"
          value={opts.excludeLookalikes}
          onValueChange={g.toggleLookalikes}
        />
      </View>
    </ScrollView>
  );
}