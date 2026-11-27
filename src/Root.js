import React, { useState } from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

import { DEFAULT_THEME, THEMES } from './theme';
import useGenerator from './useGenerator';
import Background from './components/Background';
import ThemePicker from './components/ThemePicker';

import Classic from './designs/Classic';
import Glass from './designs/Glass';
import Minimal from './designs/Minimal';
import Neumorphic from './designs/Neumorphic';
import Material from './designs/Material';
import Liquid from './designs/Liquid';
import Retro from './designs/Retro';
import Y2K from './designs/Y2K';
import Paper from './designs/Paper';

// To add a design: create a file in src/designs and register it here.
// Designs that are not built yet fall back to Classic with their own colors.
const DESIGNS = {
  neobrutalism: Classic,
  glassmorphism: Glass,
  minimalism: Minimal,
  neumorphism: Neumorphic,
  material: Material,
  liquid: Liquid,
  retro: Retro,
  y2k: Y2K,
  paper: Paper,
};

function Main() {
  const [themeId, setThemeId] = useState(DEFAULT_THEME);
  const [pickerOpen, setPickerOpen] = useState(false);
  const theme = THEMES[themeId];
  const g = useGenerator();
  const Design = DESIGNS[themeId] ?? Classic;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <StatusBar style={theme.statusBar} />
      <Background theme={theme} />
      <View style={{ flex: 1 }}>
        <Design g={g} theme={theme} openPicker={() => setPickerOpen(true)} />
      </View>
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

export default function Root() {
  return (
    <SafeAreaProvider>
      <Main />
    </SafeAreaProvider>
  );
}