import React from 'react';
import { Platform, Pressable, ScrollView, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { CheckIcon, CopyIcon, PaletteIcon, RefreshIcon } from '../components/Icons';
import { LEVEL_COLORS, PasswordChars, TYPES } from './shared';

const WEB = Platform.OS === 'web';

// GLASSMORPHISM: frosted floating panels, one big hero panel, pill chips, glowing meter.
function Panel({ theme, style, children }) {
  return (
    <View
      style={[
        {
          backgroundColor: theme.card,
          borderWidth: 1.5,
          borderColor: theme.line,
          borderRadius: 30,
          padding: 20,
          shadowColor: '#3A2A8F',
          shadowOpacity: 0.18,
          shadowRadius: 24,
          shadowOffset: { width: 0, height: 10 },
        },
        WEB ? { backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' } : null,
        style,
      ]}
    >
      {children}
    </View>
  );
}

function Chip({ theme, label, hint, on, color, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 16,
        height: 44,
        borderRadius: 22,
        borderWidth: 1.5,
        borderColor: on ? '#FFFFFF' : theme.line,
        backgroundColor: on ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.2)',
      }}
    >
      <View
        style={{
          width: 12,
          height: 12,
          borderRadius: 6,
          backgroundColor: on ? color : 'transparent',
          borderWidth: 1.5,
          borderColor: on ? color : theme.muted,
        }}
      />
      <Text style={{ color: theme.text, fontWeight: on ? '800' : '600', fontSize: 14 }}>{label}</Text>
      {hint ? <Text style={{ color: theme.muted, fontSize: 12 }}>{hint}</Text> : null}
    </Pressable>
  );
}

export default function Glass({ g, theme, openPicker }) {
  const { strength, opts, length } = g;
  const sColor = theme[LEVEL_COLORS[strength.level - 1]];
  const small = { color: theme.muted, fontSize: 12, fontWeight: '700', letterSpacing: 1.2 };

  return (
    <ScrollView contentContainerStyle={{ padding: 22, paddingBottom: 48 }} showsVerticalScrollIndicator={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View>
          <Text style={{ color: theme.text, fontSize: 30, fontWeight: '800' }}>passgen</Text>
          <Text style={{ color: theme.muted, fontSize: 13, fontWeight: '600' }}>secure passwords, offline</Text>
        </View>
        <Pressable
          onPress={openPicker}
          accessibilityLabel="Design settings"
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(255,255,255,0.55)',
            borderWidth: 1.5,
            borderColor: '#FFFFFF',
          }}
        >
          <PaletteIcon size={22} color={theme.text} strokeWidth={2} />
        </Pressable>
      </View>

      <Panel theme={theme} style={{ marginTop: 22, alignItems: 'center', paddingVertical: 28 }}>
        <Text style={small}>YOUR PASSWORD</Text>
        <View style={{ minHeight: 96, justifyContent: 'center', marginVertical: 12 }}>
          <PasswordChars
            password={g.password}
            theme={theme}
            style={{ fontSize: 24, lineHeight: 34, fontWeight: '700', textAlign: 'center', letterSpacing: 1 }}
          />
        </View>

        <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={{ flex: 1, height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.45)' }}>
            <View
              style={{
                width: `${strength.level * 25}%`,
                height: 10,
                borderRadius: 5,
                backgroundColor: sColor,
                shadowColor: sColor,
                shadowOpacity: 0.9,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 0 },
              }}
            />
          </View>
          <Text style={{ color: theme.text, fontWeight: '800', fontSize: 13 }}>{strength.label}</Text>
        </View>
        <Text style={{ ...small, marginTop: 8 }}>{strength.bits} BITS OF ENTROPY</Text>

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 22, width: '100%' }}>
          <Pressable
            onPress={g.onCopy}
            accessibilityLabel="Copy password"
            style={{
              flex: 1,
              height: 56,
              borderRadius: 28,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              backgroundColor: g.copied ? theme.green : 'rgba(255,255,255,0.88)',
              borderWidth: 1.5,
              borderColor: '#FFFFFF',
            }}
          >
            {g.copied ? <CheckIcon size={20} color={theme.ink} /> : <CopyIcon size={20} color={theme.ink} strokeWidth={2} />}
            <Text style={{ color: theme.ink, fontWeight: '800', fontSize: 16 }}>{g.copied ? 'Copied' : 'Copy'}</Text>
          </Pressable>
          <Pressable
            onPress={g.onRegenerate}
            accessibilityLabel="Generate new password"
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(255,255,255,0.3)',
              borderWidth: 1.5,
              borderColor: '#FFFFFF',
            }}
          >
            <RefreshIcon size={22} color={theme.ink} strokeWidth={2} />
          </Pressable>
        </View>
      </Panel>

      <Panel theme={theme} style={{ marginTop: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <Text style={small}>LENGTH</Text>
          <Text style={{ color: theme.text, fontSize: 40, fontWeight: '800' }}>{length}</Text>
        </View>
        <Slider
          style={{ height: 44 }}
          minimumValue={6}
          maximumValue={64}
          step={1}
          value={length}
          onValueChange={g.setLength}
          minimumTrackTintColor={theme.ink}
          maximumTrackTintColor="rgba(255,255,255,0.7)"
          thumbTintColor="#FFFFFF"
          accessibilityLabel="Password length"
        />
      </Panel>

      <Panel theme={theme} style={{ marginTop: 18 }}>
        <Text style={small}>INCLUDE</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
          {TYPES.map((t) => (
            <Chip
              key={t.key}
              theme={theme}
              label={t.title}
              hint={t.hint}
              color={theme[t.color]}
              on={opts[t.key]}
              onPress={() => g.toggleType(t.key)}
            />
          ))}
          <Chip
            theme={theme}
            label="No look-alikes"
            hint="I l 1 O 0 o"
            color={theme.orange}
            on={opts.excludeLookalikes}
            onPress={g.toggleLookalikes}
          />
        </View>
        <Text style={{ color: theme.muted, fontSize: 12, fontWeight: '600', marginTop: 14 }}>
          At least one type must stay on.
        </Text>
      </Panel>
    </ScrollView>
  );
}