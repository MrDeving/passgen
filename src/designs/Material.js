import React from 'react';
import { Pressable, ScrollView, Switch, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { CheckIcon, CopyIcon, PaletteIcon, RefreshIcon } from '../components/Icons';
import { PasswordChars, TYPES } from './shared';

// MATERIAL 3: top app bar, tonal card, filled + tonal buttons, filter chips,
// linear progress, list item with a switch and a snackbar.
const PRIMARY = '#6750A4';
const TONAL = '#E8DEF8';
const OUTLINE = '#79747E';
const LEVEL = ['#B3261E', '#E8710A', '#6750A4', '#1E8E3E'];

function Chip({ theme, label, on, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      android_ripple={{ color: theme.ripple }}
      style={{
        height: 34,
        borderRadius: 8,
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: on ? TONAL : 'transparent',
        borderWidth: on ? 0 : 1,
        borderColor: OUTLINE,
        overflow: 'hidden',
      }}
    >
      {on ? <CheckIcon size={16} color="#1D192B" strokeWidth={2.5} /> : null}
      <Text style={{ color: on ? '#1D192B' : theme.text, fontSize: 14, fontWeight: '500' }}>{label}</Text>
    </Pressable>
  );
}

export default function Material({ g, theme, openPicker }) {
  const { strength, opts, length } = g;

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 110 }} showsVerticalScrollIndicator={false}>
        <View
          style={{
            height: 64,
            paddingLeft: 24,
            paddingRight: 8,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text style={{ color: theme.text, fontSize: 28, fontWeight: '400' }}>passgen</Text>
          <Pressable
            onPress={openPicker}
            accessibilityLabel="Design settings"
            android_ripple={{ color: theme.ripple, radius: 24 }}
            style={{ width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' }}
          >
            <PaletteIcon size={24} color={theme.muted} strokeWidth={2} />
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          <View style={{ backgroundColor: theme.card, borderRadius: 28, padding: 24 }}>
            <Text style={{ color: theme.muted, fontSize: 12, fontWeight: '500', letterSpacing: 0.5 }}>Password</Text>
            <View style={{ minHeight: 96, justifyContent: 'center', marginVertical: 8 }}>
              <PasswordChars
                password={g.password}
                theme={theme}
                style={{ fontSize: 24, lineHeight: 34, fontWeight: '500', letterSpacing: 0.5 }}
              />
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 }}>
              <Pressable
                onPress={g.onCopy}
                accessibilityLabel="Copy password"
                android_ripple={{ color: 'rgba(255,255,255,0.35)' }}
                style={{
                  height: 40,
                  borderRadius: 20,
                  paddingHorizontal: 24,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  backgroundColor: PRIMARY,
                  overflow: 'hidden',
                }}
              >
                {g.copied ? <CheckIcon size={18} color="#FFFFFF" /> : <CopyIcon size={18} color="#FFFFFF" strokeWidth={2} />}
                <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600', letterSpacing: 0.1 }}>Copy</Text>
              </Pressable>
              <Pressable
                onPress={g.onRegenerate}
                accessibilityLabel="Generate new password"
                android_ripple={{ color: theme.ripple }}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: TONAL,
                  overflow: 'hidden',
                }}
              >
                <RefreshIcon size={20} color="#1D192B" strokeWidth={2} />
              </Pressable>
            </View>
          </View>

          <View style={{ marginTop: 28, paddingHorizontal: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: theme.text, fontSize: 16, fontWeight: '500' }}>Strength</Text>
              <Text style={{ color: theme.muted, fontSize: 14 }}>
                {strength.label} · {strength.bits} bits
              </Text>
            </View>
            <View style={{ height: 4, borderRadius: 2, backgroundColor: '#E7E0EC', marginTop: 12 }}>
              <View
                style={{
                  width: `${strength.level * 25}%`,
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: LEVEL[strength.level - 1],
                }}
              />
            </View>
          </View>

          <View style={{ marginTop: 28, paddingHorizontal: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ color: theme.text, fontSize: 16, fontWeight: '500' }}>Length</Text>
              <View style={{ backgroundColor: TONAL, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 4 }}>
                <Text style={{ color: '#1D192B', fontSize: 16, fontWeight: '600' }}>{length}</Text>
              </View>
            </View>
            <Slider
              style={{ height: 44, marginTop: 6, marginHorizontal: -8 }}
              minimumValue={6}
              maximumValue={64}
              step={1}
              value={length}
              onValueChange={g.setLength}
              minimumTrackTintColor={PRIMARY}
              maximumTrackTintColor="#E7E0EC"
              thumbTintColor={PRIMARY}
              accessibilityLabel="Password length"
            />
          </View>

          <View style={{ marginTop: 20, paddingHorizontal: 8 }}>
            <Text style={{ color: theme.text, fontSize: 16, fontWeight: '500' }}>Characters</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
              {TYPES.map((t) => (
                <Chip
                  key={t.key}
                  theme={theme}
                  label={`${t.title}  ${t.hint}`}
                  on={opts[t.key]}
                  onPress={() => g.toggleType(t.key)}
                />
              ))}
            </View>
          </View>

          <View
            style={{
              marginTop: 24,
              paddingHorizontal: 8,
              paddingVertical: 8,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={{ color: theme.text, fontSize: 16 }}>Exclude look-alikes</Text>
              <Text style={{ color: theme.muted, fontSize: 14, marginTop: 2 }}>I  l  1  O  0  o</Text>
            </View>
            <Switch
              value={opts.excludeLookalikes}
              onValueChange={g.toggleLookalikes}
              trackColor={{ false: '#E6E0E9', true: PRIMARY }}
              thumbColor="#FFFFFF"
              ios_backgroundColor="#E6E0E9"
            />
          </View>
        </View>
      </ScrollView>

      {g.copied ? (
        <View
          style={{
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: 24,
            backgroundColor: '#322F35',
            borderRadius: 6,
            paddingHorizontal: 16,
            paddingVertical: 14,
            elevation: 6,
          }}
        >
          <Text style={{ color: '#F5EFF7', fontSize: 14 }}>Password copied to clipboard</Text>
        </View>
      ) : null}
    </View>
  );
}