import React from 'react';
import { Platform, Pressable, ScrollView, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { CheckIcon, CopyIcon, PaletteIcon, RefreshIcon } from '../components/Icons';
import { LEVEL_COLORS, PasswordChars, TYPES } from './shared';

const WEB = Platform.OS === 'web';

// LIQUID GLASS: clear lenses with a bright rim and a sheen, plus a floating dock.
function Lens({ theme, radius = 34, tint, style, children }) {
  return (
    <View
      style={[
        {
          borderRadius: radius,
          backgroundColor: tint ?? theme.card,
          borderWidth: 1.5,
          ...theme.rim,
          shadowColor: '#000000',
          shadowOpacity: 0.28,
          shadowRadius: 26,
          shadowOffset: { width: 0, height: 14 },
        },
        WEB
          ? {
              backdropFilter: 'blur(30px) saturate(160%)',
              WebkitBackdropFilter: 'blur(30px) saturate(160%)',
            }
          : null,
        style,
      ]}
    >
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '45%',
          borderTopLeftRadius: radius,
          borderTopRightRadius: radius,
          backgroundColor: 'rgba(255,255,255,0.09)',
        }}
      />
      {children}
    </View>
  );
}

function Tile({ theme, title, hint, color, on, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      style={({ pressed }) => [
        { opacity: pressed ? 0.8 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] },
        style,
      ]}
    >
      <Lens
        theme={theme}
        radius={26}
        tint={on ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.08)'}
        style={{ padding: 16 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View
            style={{
              width: 16,
              height: 16,
              borderRadius: 8,
              backgroundColor: on ? color : 'transparent',
              borderWidth: 1.5,
              borderColor: on ? '#FFFFFF' : theme.muted,
              shadowColor: color,
              shadowOpacity: on ? 1 : 0,
              shadowRadius: 8,
              shadowOffset: { width: 0, height: 0 },
            }}
          />
          <Text style={{ color: theme.muted, fontSize: 12, fontWeight: '700' }}>{hint}</Text>
        </View>
        <Text style={{ color: theme.text, fontSize: 15, fontWeight: on ? '800' : '600', marginTop: 14 }}>
          {title}
        </Text>
      </Lens>
    </Pressable>
  );
}

export default function Liquid({ g, theme, openPicker }) {
  const { strength, opts, length } = g;
  const sColor = theme[LEVEL_COLORS[strength.level - 1]];
  const cap = { color: theme.muted, fontSize: 12, fontWeight: '700', letterSpacing: 1.4 };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 130 }} showsVerticalScrollIndicator={false}>
        <Text style={{ color: theme.text, fontSize: 30, fontWeight: '800', marginTop: 6 }}>passgen</Text>

        <Lens theme={theme} radius={40} style={{ marginTop: 20, padding: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: sColor,
                  shadowColor: sColor,
                  shadowOpacity: 1,
                  shadowRadius: 8,
                  shadowOffset: { width: 0, height: 0 },
                }}
              />
              <Text style={{ color: theme.text, fontWeight: '800', fontSize: 14 }}>{strength.label}</Text>
            </View>
            <Text style={cap}>{strength.bits} BITS</Text>
          </View>
          <View style={{ minHeight: 112, justifyContent: 'center', marginVertical: 14 }}>
            <PasswordChars
              password={g.password}
              theme={theme}
              style={{ fontSize: 24, lineHeight: 34, fontWeight: '700', textAlign: 'center', letterSpacing: 1 }}
            />
          </View>
          <View style={{ height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.18)' }}>
            <View
              style={{
                width: `${strength.level * 25}%`,
                height: 6,
                borderRadius: 3,
                backgroundColor: sColor,
                shadowColor: sColor,
                shadowOpacity: 0.9,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 0 },
              }}
            />
          </View>
        </Lens>

        <Lens theme={theme} radius={32} style={{ marginTop: 16, padding: 22 }}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <Text style={cap}>LENGTH</Text>
            <Text style={{ color: theme.text, fontSize: 38, fontWeight: '800' }}>{length}</Text>
          </View>
          <Slider
            style={{ height: 44, marginTop: 4 }}
            minimumValue={6}
            maximumValue={64}
            step={1}
            value={length}
            onValueChange={g.setLength}
            minimumTrackTintColor="#FFFFFF"
            maximumTrackTintColor="rgba(255,255,255,0.25)"
            thumbTintColor="#FFFFFF"
            accessibilityLabel="Password length"
          />
        </Lens>

        <Text style={{ ...cap, marginTop: 24, marginBottom: 12, marginLeft: 6 }}>INCLUDE</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 }}>
          {TYPES.map((t) => (
            <Tile
              key={t.key}
              theme={theme}
              title={t.title}
              hint={t.hint}
              color={theme[t.color]}
              on={opts[t.key]}
              onPress={() => g.toggleType(t.key)}
              style={{ width: '48%' }}
            />
          ))}
          <Tile
            theme={theme}
            title="Exclude look-alikes"
            hint="I l 1 O 0 o"
            color={theme.orange}
            on={opts.excludeLookalikes}
            onPress={g.toggleLookalikes}
            style={{ width: '100%' }}
          />
        </View>
      </ScrollView>

      <View style={{ position: 'absolute', left: 16, right: 16, bottom: 18 }}>
        <Lens theme={theme} radius={44} tint="rgba(255,255,255,0.18)" style={{ padding: 8 }}>
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            <Pressable
              onPress={g.onCopy}
              accessibilityLabel="Copy password"
              style={({ pressed }) => ({
                flex: 1,
                height: 58,
                borderRadius: 29,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                backgroundColor: g.copied ? theme.green : 'rgba(255,255,255,0.92)',
                opacity: pressed ? 0.85 : 1,
              })}
            >
              {g.copied ? <CheckIcon size={20} color="#0B1030" /> : <CopyIcon size={20} color="#0B1030" strokeWidth={2} />}
              <Text style={{ color: '#0B1030', fontWeight: '800', fontSize: 16 }}>{g.copied ? 'Copied' : 'Copy'}</Text>
            </Pressable>
            <Pressable
              onPress={g.onRegenerate}
              accessibilityLabel="Generate new password"
              style={({ pressed }) => ({
                width: 58,
                height: 58,
                borderRadius: 29,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(255,255,255,0.18)',
                opacity: pressed ? 0.7 : 1,
              })}
            >
              <RefreshIcon size={22} color="#FFFFFF" strokeWidth={2} />
            </Pressable>
            <Pressable
              onPress={openPicker}
              accessibilityLabel="Design settings"
              style={({ pressed }) => ({
                width: 58,
                height: 58,
                borderRadius: 29,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(255,255,255,0.18)',
                opacity: pressed ? 0.7 : 1,
              })}
            >
              <PaletteIcon size={22} color="#FFFFFF" strokeWidth={2} />
            </Pressable>
          </View>
        </Lens>
      </View>
    </View>
  );
}