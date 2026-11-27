import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { BrutalButton, BrutalCard } from './Brutal';
import { CheckIcon, CloseIcon } from './Icons';
import { ON_ACCENT, THEME_LIST } from '../theme';

// Little preview of a theme: its background and two accent colors.
function Swatch({ preview }) {
  const [bg, a, b, edge] = preview;
  return (
    <View style={[styles.swatch, { backgroundColor: bg, borderColor: edge }]}>
      <View style={[styles.dot, { backgroundColor: a, borderColor: edge }]} />
      <View style={[styles.dot, { backgroundColor: b, borderColor: edge, marginLeft: -6 }]} />
    </View>
  );
}

function ThemeRow({ theme, item, on, onPress }) {
  const fg = on ? ON_ACCENT : theme.text;
  return (
    <BrutalButton
      theme={theme}
      color={on ? theme.yellow : theme.card}
      sunken={on}
      onPress={onPress}
      label={`${item.name} theme`}
      role="radio"
      state={{ selected: on }}
      style={{ marginTop: 12 }}
      innerStyle={styles.row}
    >
      <Swatch preview={item.preview} />
      <View style={{ flex: 1 }}>
        <Text style={[theme.t, { color: fg, fontSize: 16 }]}>{item.name}</Text>
        <Text
          style={{
            color: fg,
            fontFamily: theme.t.fontFamily,
            fontWeight: '600',
            fontSize: 12,
            opacity: 0.8,
          }}
        >
          {item.blurb}
        </Text>
      </View>
      {on ? <CheckIcon size={22} color={fg} /> : null}
    </BrutalButton>
  );
}

export default function ThemePicker({ visible, theme, current, onSelect, onClose }) {
  const { height } = useWindowDimensions();
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel="Close theme settings"
        />
        <BrutalCard theme={theme} color={theme.sheet} style={styles.sheet}>
          <View style={styles.header}>
            <Text style={[theme.t, { color: theme.text, fontSize: 22 }]}>Design</Text>
            <BrutalButton
              theme={theme}
              color={theme.card}
              onPress={onClose}
              label="Close theme settings"
              innerStyle={styles.closeBtn}
            >
              <CloseIcon size={20} color={theme.text} />
            </BrutalButton>
          </View>
          <ScrollView style={{ maxHeight: height * 0.6 }} showsVerticalScrollIndicator={false}>
            {THEME_LIST.map((item) => (
              <ThemeRow
                key={item.id}
                theme={theme}
                item={item}
                on={item.id === current}
                onPress={() => onSelect(item.id)}
              />
            ))}
          </ScrollView>
        </BrutalCard>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 14,
    paddingBottom: 24,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheet: { width: '100%', maxWidth: 520, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  closeBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  swatch: {
    width: 56,
    height: 44,
    borderWidth: 2,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: { width: 18, height: 18, borderRadius: 9, borderWidth: 1.5 },
});