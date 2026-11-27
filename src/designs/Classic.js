import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { BrutalButton, BrutalCard } from '../components/Brutal';
import OptionTile from '../components/OptionTile';
import { CheckIcon, CopyIcon, LockIcon, PaletteIcon, RefreshIcon } from '../components/Icons';
import { ON_ACCENT } from '../theme';
import { LEVEL_COLORS, PasswordChars, TYPES } from './shared';

// NEOBRUTALISM: stacked boxes, thick borders, hard shadows, a tilted sticker logo.
export default function Classic({ g, theme, openPicker }) {
  const { strength, opts, length } = g;
  const sColor = theme[LEVEL_COLORS[strength.level - 1]];
  const cap = [theme.t, { color: theme.muted, fontSize: 12, letterSpacing: 1.5 }];

  return (
    <ScrollView contentContainerStyle={s.content}>
      <View style={s.header}>
        <View
          style={[
            s.logo,
            { backgroundColor: theme.yellow, borderColor: theme.ink, borderWidth: theme.border },
          ]}
        >
          <LockIcon size={22} color={ON_ACCENT} />
          <Text style={[theme.t, { color: ON_ACCENT, fontSize: 26 }]}>passgen</Text>
        </View>
        <BrutalButton theme={theme} onPress={openPicker} label="Design settings" innerStyle={s.iconBtn}>
          <PaletteIcon size={24} color={theme.text} />
        </BrutalButton>
      </View>

      <BrutalCard theme={theme} style={s.block}>
        <Text style={cap}>YOUR PASSWORD</Text>
        <View style={s.pwBox}>
          <PasswordChars
            password={g.password}
            theme={theme}
            style={{ fontSize: 22, lineHeight: 32, fontWeight: '700', letterSpacing: 1 }}
          />
        </View>
        <View style={s.actions}>
          <BrutalButton
            theme={theme}
            color={g.copied ? theme.green : theme.yellow}
            onPress={g.onCopy}
            label="Copy password"
            style={{ flex: 1 }}
            innerStyle={s.copyBtn}
          >
            {g.copied ? <CheckIcon size={22} color={ON_ACCENT} /> : <CopyIcon size={22} color={ON_ACCENT} />}
            <Text style={[theme.t, { fontSize: 18, color: ON_ACCENT, letterSpacing: 1 }]}>
              {g.copied ? 'COPIED' : 'COPY'}
            </Text>
          </BrutalButton>
          <BrutalButton
            theme={theme}
            color={theme.pink}
            onPress={g.onRegenerate}
            label="Generate new password"
            innerStyle={s.iconBtn}
          >
            <RefreshIcon size={24} color={ON_ACCENT} />
          </BrutalButton>
        </View>
      </BrutalCard>

      <BrutalCard theme={theme} style={s.block}>
        <View style={s.between}>
          <Text style={cap}>STRENGTH</Text>
          <Text style={[theme.t, { color: theme.text, fontSize: 14 }]}>{strength.bits} bits</Text>
        </View>
        <View style={s.segments}>
          {[1, 2, 3, 4].map((i) => (
            <View
              key={i}
              style={[
                s.segment,
                {
                  borderColor: theme.ink,
                  borderWidth: theme.border,
                  backgroundColor: i <= strength.level ? sColor : 'transparent',
                },
              ]}
            />
          ))}
        </View>
        <Text style={[theme.t, { color: theme.text, fontSize: 24, marginTop: 12, letterSpacing: 1 }]}>
          {strength.label.toUpperCase()}
        </Text>
      </BrutalCard>

      <BrutalCard theme={theme} style={s.block}>
        <View style={s.between}>
          <Text style={cap}>LENGTH</Text>
          <View
            style={[
              s.lengthBox,
              { backgroundColor: theme.blue, borderColor: theme.ink, borderWidth: theme.border },
            ]}
          >
            <Text style={[theme.t, { fontSize: 26, color: ON_ACCENT }]}>{length}</Text>
          </View>
        </View>
        <Slider
          style={{ height: 44, marginTop: 8 }}
          minimumValue={6}
          maximumValue={64}
          step={1}
          value={length}
          onValueChange={g.setLength}
          minimumTrackTintColor={theme.track ?? theme.pink}
          maximumTrackTintColor={theme.muted}
          thumbTintColor={theme.thumb ?? theme.ink}
          accessibilityLabel="Password length"
        />
        <View style={s.between}>
          <Text style={{ color: theme.muted, fontWeight: '800', fontSize: 12 }}>6</Text>
          <Text style={{ color: theme.muted, fontWeight: '800', fontSize: 12 }}>64</Text>
        </View>
      </BrutalCard>

      <BrutalCard theme={theme} style={s.block}>
        <Text style={cap}>CHARACTERS</Text>
        <View style={s.grid}>
          {TYPES.map((t) => (
            <OptionTile
              key={t.key}
              theme={theme}
              title={t.title}
              hint={t.hint}
              color={theme[t.color]}
              on={opts[t.key]}
              onPress={() => g.toggleType(t.key)}
              style={{ width: '48.5%' }}
            />
          ))}
        </View>
        <OptionTile
          theme={theme}
          title="Exclude look-alikes"
          hint="I  l  1  O  0  o"
          color={theme.orange}
          on={opts.excludeLookalikes}
          onPress={g.toggleLookalikes}
          style={{ marginTop: 12 }}
        />
        <Text style={{ color: theme.muted, fontWeight: '700', fontSize: 12, marginTop: 14 }}>
          At least one character type must stay on.
        </Text>
      </BrutalCard>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    transform: [{ rotate: '-2deg' }],
  },
  block: { marginBottom: 18 },
  pwBox: { minHeight: 100, justifyContent: 'center', paddingVertical: 10 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 6, alignItems: 'flex-start' },
  copyBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, height: 54 },
  iconBtn: { width: 54, height: 54, alignItems: 'center', justifyContent: 'center' },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  segments: { flexDirection: 'row', gap: 8, marginTop: 12 },
  segment: { flex: 1, height: 22, borderRadius: 6 },
  lengthBox: { minWidth: 64, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10, alignItems: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12, marginTop: 12 },
});