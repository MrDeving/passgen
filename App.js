import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Slider from '@react-native-community/slider';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';

import { DEFAULT_THEME, THEMES, ON_ACCENT } from './src/theme';
import { generatePassword, getPoolSize, TYPE_KEYS } from './src/lib/generator';
import { getStrength } from './src/lib/strength';
import { BrutalButton, BrutalCard } from './src/components/Brutal';
import OptionTile from './src/components/OptionTile';
import Background from './src/components/Background';
import ThemePicker from './src/components/ThemePicker';
import {
  CheckIcon,
  CopyIcon,
  LockIcon,
  PaletteIcon,
  RefreshIcon,
} from './src/components/Icons';

const MONO = Platform.select({ ios: 'Menlo', default: 'monospace' });

const TYPE_INFO = {
  upper: { title: 'Uppercase', hint: 'ABC', color: 'yellow' },
  lower: { title: 'Lowercase', hint: 'abc', color: 'pink' },
  numbers: { title: 'Numbers', hint: '123', color: 'blue' },
  symbols: { title: 'Symbols', hint: '#$%', color: 'green' },
};

function PasswordText({ password, theme }) {
  return (
    <Text
      selectable
      style={{
        fontFamily: MONO,
        fontSize: 22,
        lineHeight: 32,
        fontWeight: '700',
        letterSpacing: 1,
        color: theme.text,
      }}
    >
      {[...password].map((c, i) => {
        const color = /[0-9]/.test(c)
          ? theme.digit
          : /[A-Za-z]/.test(c)
          ? theme.text
          : theme.symbol;
        return (
          <Text key={i} style={{ color }}>
            {c}
          </Text>
        );
      })}
    </Text>
  );
}

function Main() {
  const [themeId, setThemeId] = useState(DEFAULT_THEME);
  const [pickerOpen, setPickerOpen] = useState(false);
  const theme = THEMES[themeId];

  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState({
    upper: true,
    lower: true,
    numbers: true,
    symbols: true,
    excludeLookalikes: false,
  });
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  // New password whenever length or any option changes.
  const regenerate = useCallback(() => {
    setPassword(generatePassword(length, opts));
    setCopied(false);
  }, [length, opts]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const toggleType = (key) => {
    const enabledCount = TYPE_KEYS.filter((k) => opts[k]).length;
    if (opts[key] && enabledCount === 1) {
      // At least one type must stay on.
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    Haptics.selectionAsync();
    setOpts((o) => ({ ...o, [key]: !o[key] }));
  };

  const toggleLookalikes = () => {
    Haptics.selectionAsync();
    setOpts((o) => ({ ...o, excludeLookalikes: !o.excludeLookalikes }));
  };

  const onCopy = async () => {
    if (!password) return;
    await Clipboard.setStringAsync(password);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  };

  const onRegenerate = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    regenerate();
  };

  const strength = getStrength(length, getPoolSize(opts));
  const levelColors = [theme.red, theme.orange, theme.blue, theme.green];
  const strengthColor = levelColors[strength.level - 1];

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.bg }]}>
      <StatusBar style={theme.statusBar} />
      <Background theme={theme} />
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <View
              style={[
                styles.logo,
                { backgroundColor: theme.yellow, borderColor: theme.ink, borderWidth: theme.border },
              ]}
            >
              <LockIcon size={26} color={ON_ACCENT} />
            </View>
            <Text style={[styles.title, theme.t, { color: theme.text }]}>passgen</Text>
          </View>
          <BrutalButton
            theme={theme}
            color={theme.card}
            onPress={() => setPickerOpen(true)}
            label="Theme settings"
            innerStyle={styles.iconBtn}
          >
            <PaletteIcon size={24} color={theme.text} />
          </BrutalButton>
        </View>

        {/* Password */}
        <BrutalCard theme={theme} style={styles.block}>
          <Text style={[styles.label, theme.t, { color: theme.muted }]}>YOUR PASSWORD</Text>
          <View style={styles.passwordBox}>
            <PasswordText password={password} theme={theme} />
          </View>
          <View style={styles.actions}>
            <BrutalButton
              theme={theme}
              color={copied ? theme.green : theme.yellow}
              onPress={onCopy}
              label="Copy password"
              style={{ flex: 1 }}
              innerStyle={styles.copyBtn}
            >
              {copied ? (
                <CheckIcon size={22} color={ON_ACCENT} />
              ) : (
                <CopyIcon size={22} color={ON_ACCENT} />
              )}
              <Text style={[styles.copyText, theme.t]}>{copied ? 'COPIED' : 'COPY'}</Text>
            </BrutalButton>
            <BrutalButton
              theme={theme}
              color={theme.pink}
              onPress={onRegenerate}
              label="Generate new password"
              innerStyle={styles.iconBtn}
            >
              <RefreshIcon size={24} color={ON_ACCENT} />
            </BrutalButton>
          </View>
        </BrutalCard>

        {/* Strength */}
        <BrutalCard theme={theme} style={styles.block}>
          <View style={styles.rowBetween}>
            <Text style={[styles.label, theme.t, { color: theme.muted }]}>STRENGTH</Text>
            <Text style={[styles.bits, theme.t, { color: theme.text }]}>{strength.bits} bits</Text>
          </View>
          <View style={styles.segments}>
            {[1, 2, 3, 4].map((i) => (
              <View
                key={i}
                style={[
                  styles.segment,
                  {
                    borderColor: theme.ink,
                    backgroundColor: i <= strength.level ? strengthColor : 'transparent',
                    borderWidth: theme.border,
                  },
                ]}
              />
            ))}
          </View>
          <Text style={[styles.strengthLabel, theme.t, { color: theme.text }]}>
            {strength.label.toUpperCase()}
          </Text>
        </BrutalCard>

        {/* Length */}
        <BrutalCard theme={theme} style={styles.block}>
          <View style={styles.rowBetween}>
            <Text style={[styles.label, theme.t, { color: theme.muted }]}>LENGTH</Text>
            <View
              style={[
                styles.lengthBox,
                { backgroundColor: theme.blue, borderColor: theme.ink, borderWidth: theme.border },
              ]}
            >
              <Text style={[styles.lengthText, theme.t]}>{length}</Text>
            </View>
          </View>
          <Slider
            style={{ height: 44, marginTop: 8 }}
            minimumValue={6}
            maximumValue={64}
            step={1}
            value={length}
            onValueChange={(v) => setLength(Math.round(v))}
            minimumTrackTintColor={theme.track ?? theme.pink}
            maximumTrackTintColor={theme.muted}
            thumbTintColor={theme.thumb ?? theme.ink}
            accessibilityLabel="Password length"
          />
          <View style={styles.rowBetween}>
            <Text style={[styles.minMax, { fontFamily: theme.t.fontFamily, color: theme.muted }]}>6</Text>
            <Text style={[styles.minMax, { fontFamily: theme.t.fontFamily, color: theme.muted }]}>64</Text>
          </View>
        </BrutalCard>

        {/* Options */}
        <BrutalCard theme={theme} style={styles.block}>
          <Text style={[styles.label, theme.t, { color: theme.muted }]}>CHARACTERS</Text>
          <View style={styles.grid}>
            {TYPE_KEYS.map((key) => (
              <OptionTile
                key={key}
                theme={theme}
                title={TYPE_INFO[key].title}
                hint={TYPE_INFO[key].hint}
                color={theme[TYPE_INFO[key].color]}
                on={opts[key]}
                onPress={() => toggleType(key)}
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
            onPress={toggleLookalikes}
            style={{ marginTop: 12 }}
          />
          <Text style={[styles.note, { fontFamily: theme.t.fontFamily, color: theme.muted }]}>
            At least one character type must stay on.
          </Text>
        </BrutalCard>
      </ScrollView>

      <ThemePicker
        visible={pickerOpen}
        theme={theme}
        current={themeId}
        onSelect={(id) => {
          Haptics.selectionAsync();
          setThemeId(id);
        }}
        onClose={() => setPickerOpen(false)}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Main />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: {
    width: 48,
    height: 48,
    borderWidth: 3,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 28, fontWeight: '900', letterSpacing: 1 },
  block: { marginBottom: 18 },
  label: { fontSize: 12, fontWeight: '900', letterSpacing: 1.5 },
  passwordBox: { minHeight: 100, justifyContent: 'center', paddingVertical: 10 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 6, alignItems: 'flex-start' },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    height: 54,
  },
  copyText: { fontSize: 18, fontWeight: '900', color: ON_ACCENT, letterSpacing: 1 },
  iconBtn: {
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bits: { fontSize: 14, fontWeight: '900' },
  segments: { flexDirection: 'row', gap: 8, marginTop: 12 },
  segment: { flex: 1, height: 22, borderWidth: 3, borderRadius: 6 },
  strengthLabel: { marginTop: 12, fontSize: 24, fontWeight: '900', letterSpacing: 1 },
  lengthBox: {
    minWidth: 64,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 3,
    borderRadius: 10,
    alignItems: 'center',
  },
  lengthText: { fontSize: 26, fontWeight: '900', color: ON_ACCENT },
  minMax: { fontSize: 12, fontWeight: '800' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginTop: 12,
  },
  note: { marginTop: 14, fontSize: 12, fontWeight: '700' },
});