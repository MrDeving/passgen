import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Slider from '@react-native-community/slider';
import { BrutalButton } from '../components/Brutal';
import { CheckIcon, CopyIcon, PaletteIcon, RefreshIcon } from '../components/Icons';
import { LEVEL_COLORS, PasswordChars, TYPES } from './shared';

// HANDCRAFTED / PAPER: taped sheets, a sticky note, a ruler, pencil dots
// and a ruled notebook page for the options.
const SHEET = '#D3C6AC';

function Tape({ color, style }) {
  return (
    <View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          width: 76,
          height: 24,
          backgroundColor: color,
          opacity: 0.85,
          borderWidth: 1,
          borderColor: 'rgba(0,0,0,0.08)',
        },
        style,
      ]}
    />
  );
}

function Sheet({ theme, rotate = 0, fill, stitch, pad = 18, style, tape, children }) {
  return (
    <View style={[{ transform: [{ rotate: `${rotate}deg` }], paddingRight: 4, paddingBottom: 4 }, style]}>
      <View
        style={{
          position: 'absolute',
          top: 4,
          left: 4,
          right: 0,
          bottom: 0,
          backgroundColor: SHEET,
          borderRadius: 10,
        }}
      />
      <View
        style={{
          backgroundColor: fill ?? theme.card,
          borderWidth: 1.5,
          borderColor: theme.line,
          borderRadius: 10,
          padding: pad,
        }}
      >
        {stitch ? (
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              top: 6,
              left: 6,
              right: 6,
              bottom: 6,
              borderWidth: 1.5,
              borderStyle: 'dashed',
              borderColor: 'rgba(107,93,80,0.45)',
              borderRadius: 6,
            }}
          />
        ) : null}
        {children}
      </View>
      {tape}
    </View>
  );
}

function NoteLine({ theme, title, hint, on, onPress, last }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      style={{
        height: 48,
        justifyContent: 'center',
        paddingLeft: 58,
        paddingRight: 16,
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: 'rgba(110,160,190,0.45)',
      }}
    >
      <View
        style={{
          position: 'absolute',
          left: 14,
          top: 12,
          width: 24,
          height: 24,
          borderWidth: 1.5,
          borderColor: theme.line,
          borderRadius: 4,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {on ? <CheckIcon size={18} color={theme.digit} strokeWidth={3} /> : null}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={[theme.t, { color: theme.text, fontSize: 18, opacity: on ? 1 : 0.6 }]}>{title}</Text>
        <Text style={[theme.t, { color: theme.muted, fontSize: 13 }]}>{hint}</Text>
      </View>
    </Pressable>
  );
}

export default function Paper({ g, theme, openPicker }) {
  const { strength, opts, length } = g;
  const sColor = theme[LEVEL_COLORS[strength.level - 1]];
  const hand = [theme.t, { color: theme.text }];

  return (
    <ScrollView contentContainerStyle={{ padding: 22, paddingBottom: 56 }} showsVerticalScrollIndicator={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View>
          <Text style={[...hand, { fontSize: 38 }]}>passgen</Text>
          <Svg width={150} height={12} viewBox="0 0 150 12">
            <Path
              d="M2 6 Q 14 0 26 6 T 50 6 T 74 6 T 98 6 T 122 6 T 146 6"
              stroke={theme.red}
              strokeWidth={2.5}
              fill="none"
              strokeLinecap="round"
            />
          </Svg>
        </View>
        <BrutalButton
          theme={theme}
          onPress={openPicker}
          label="Design settings"
          innerStyle={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}
        >
          <PaletteIcon size={22} color={theme.ink} strokeWidth={2} />
        </BrutalButton>
      </View>

      <Sheet
        theme={theme}
        fill={theme.yellow}
        rotate={-1.5}
        style={{ marginTop: 30 }}
        tape={<Tape color={theme.pink} style={{ top: -12, left: '50%', marginLeft: -38, transform: [{ rotate: '3deg' }] }} />}
      >
        <Text style={[...hand, { fontSize: 16, color: theme.muted }]}>your password:</Text>
        <View style={{ minHeight: 96, justifyContent: 'center', paddingVertical: 10 }}>
          <PasswordChars
            password={g.password}
            theme={theme}
            style={{ fontSize: 22, lineHeight: 32, fontWeight: '700', letterSpacing: 1 }}
          />
        </View>
      </Sheet>

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 20 }}>
        <BrutalButton
          theme={theme}
          color={g.copied ? theme.green : theme.card}
          onPress={g.onCopy}
          label="Copy password"
          style={{ flex: 1 }}
          innerStyle={{ height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 }}
        >
          {g.copied ? <CheckIcon size={20} color={theme.ink} /> : <CopyIcon size={20} color={theme.ink} strokeWidth={2} />}
          <Text style={[...hand, { fontSize: 20 }]}>{g.copied ? 'copied!' : 'copy'}</Text>
        </BrutalButton>
        <BrutalButton
          theme={theme}
          color={theme.blue}
          onPress={g.onRegenerate}
          label="Generate new password"
          innerStyle={{ width: 52, height: 52, alignItems: 'center', justifyContent: 'center' }}
        >
          <RefreshIcon size={22} color={theme.ink} strokeWidth={2} />
        </BrutalButton>
      </View>

      <Sheet theme={theme} rotate={0.8} stitch style={{ marginTop: 26 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={[...hand, { fontSize: 20 }]}>how strong?</Text>
          <Text style={[theme.t, { color: theme.muted, fontSize: 14 }]}>{strength.bits} bits</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12 }}>
          {[1, 2, 3, 4].map((i) => (
            <View
              key={i}
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                borderWidth: 2,
                borderColor: theme.line,
                backgroundColor: i <= strength.level ? sColor : 'transparent',
                transform: [{ rotate: `${i * 9}deg` }],
              }}
            />
          ))}
          <Text style={[...hand, { fontSize: 22, marginLeft: 4 }]}>{strength.label.toLowerCase()}</Text>
        </View>
      </Sheet>

      <Sheet
        theme={theme}
        rotate={-0.7}
        style={{ marginTop: 26 }}
        tape={<Tape color={theme.blue} style={{ top: -10, right: 24, transform: [{ rotate: '-5deg' }] }} />}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={[...hand, { fontSize: 20 }]}>how long?</Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              backgroundColor: theme.card,
              borderWidth: 1.5,
              borderColor: theme.line,
              borderRadius: 8,
              paddingVertical: 4,
              paddingHorizontal: 10,
              transform: [{ rotate: '2deg' }],
            }}
          >
            <View style={{ width: 8, height: 8, borderRadius: 4, borderWidth: 1.5, borderColor: theme.line }} />
            <Text style={[...hand, { fontSize: 22 }]}>{length}</Text>
          </View>
        </View>
        <View
          style={{
            height: 34,
            marginTop: 14,
            backgroundColor: '#EAD9A8',
            borderWidth: 1.5,
            borderColor: theme.line,
            borderRadius: 4,
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            paddingHorizontal: 10,
          }}
        >
          {Array.from({ length: 25 }, (_, i) => (
            <View
              key={i}
              style={{ width: 1.5, height: i % 4 === 0 ? 16 : 9, backgroundColor: theme.line, opacity: 0.8 }}
            />
          ))}
        </View>
        <Slider
          style={{ height: 40, marginTop: 4 }}
          minimumValue={6}
          maximumValue={64}
          step={1}
          value={length}
          onValueChange={g.setLength}
          minimumTrackTintColor={theme.red}
          maximumTrackTintColor="#D3C6AC"
          thumbTintColor={theme.ink}
          accessibilityLabel="Password length"
        />
      </Sheet>

      <Sheet theme={theme} rotate={0.5} pad={0} style={{ marginTop: 26 }}>
        <View style={{ height: 50, justifyContent: 'center', paddingLeft: 58 }}>
          <Text style={[...hand, { fontSize: 20 }]}>what goes in?</Text>
        </View>
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: 46,
            top: 0,
            bottom: 0,
            width: 1.5,
            backgroundColor: theme.red,
            opacity: 0.55,
          }}
        />
        <View style={{ borderTopWidth: 1, borderTopColor: 'rgba(110,160,190,0.45)' }}>
          {TYPES.map((t) => (
            <NoteLine
              key={t.key}
              theme={theme}
              title={t.title}
              hint={t.hint}
              on={opts[t.key]}
              onPress={() => g.toggleType(t.key)}
            />
          ))}
          <NoteLine
            theme={theme}
            title="skip look-alikes"
            hint="I l 1 O 0 o"
            on={opts.excludeLookalikes}
            onPress={g.toggleLookalikes}
            last
          />
        </View>
      </Sheet>

      <Text style={[theme.t, { color: theme.muted, fontSize: 14, textAlign: 'center', marginTop: 22 }]}>
        (keep at least one type ticked)
      </Text>
    </ScrollView>
  );
}