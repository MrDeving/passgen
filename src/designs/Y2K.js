import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { CheckIcon, CopyIcon, PaletteIcon, RefreshIcon } from '../components/Icons';
import { LEVEL_COLORS, MONO, TYPES } from './shared';

// Y2K: glossy desktop windows, an LCD readout, jelly candy buttons and a power meter.
function Win({ theme, title, children, style }) {
  const o = theme.offset;
  return (
    <View style={[{ paddingRight: o, paddingBottom: o }, style]}>
      <View
        style={{
          position: 'absolute',
          top: o,
          left: o,
          right: 0,
          bottom: 0,
          backgroundColor: theme.shadowColor,
          borderRadius: 22,
        }}
      />
      <View
        style={{
          backgroundColor: '#FFFFFF',
          borderWidth: 2,
          borderColor: theme.ink,
          borderRadius: 22,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            height: 36,
            backgroundColor: theme.blue,
            borderBottomWidth: 2,
            borderBottomColor: theme.ink,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 12,
          }}
        >
          <View
            pointerEvents="none"
            style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '50%', backgroundColor: theme.gloss }}
          />
          <Text style={[theme.t, { color: theme.ink, fontSize: 14 }]}>{title}</Text>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {[theme.yellow, theme.green, theme.pink].map((c, i) => (
              <View
                key={i}
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 7,
                  backgroundColor: c,
                  borderWidth: 1.5,
                  borderColor: theme.ink,
                }}
              />
            ))}
          </View>
        </View>
        <View style={{ padding: 14 }}>{children}</View>
      </View>
    </View>
  );
}

function Gloss({ theme, height }) {
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 3,
        left: height * 0.2,
        right: height * 0.2,
        height: height * 0.36,
        borderRadius: height * 0.2,
        backgroundColor: theme.gloss,
      }}
    />
  );
}

function Candy({ theme, color, height = 54, width, onPress, label, style, children }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={label}
      style={({ pressed }) => [
        {
          height,
          width,
          borderRadius: height / 2,
          backgroundColor: color,
          borderWidth: 2,
          borderColor: theme.ink,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          overflow: 'hidden',
          transform: [{ scale: pressed ? 0.95 : 1 }],
        },
        style,
      ]}
    >
      <Gloss theme={theme} height={height} />
      {children}
    </Pressable>
  );
}

function Jelly({ theme, title, color, on, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      style={({ pressed }) => [
        {
          height: 56,
          borderRadius: 28,
          borderWidth: 2,
          borderColor: theme.ink,
          backgroundColor: on ? color : '#FFFFFF',
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 12,
          gap: 8,
          overflow: 'hidden',
          transform: [{ scale: pressed ? 0.96 : 1 }],
        },
        style,
      ]}
    >
      {on ? <Gloss theme={theme} height={56} /> : null}
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: 11,
          borderWidth: 2,
          borderColor: theme.ink,
          backgroundColor: on ? '#FFFFFF' : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {on ? <CheckIcon size={14} color={theme.ink} strokeWidth={4} /> : null}
      </View>
      <Text style={[theme.t, { color: theme.ink, fontSize: 13, flexShrink: 1 }]} numberOfLines={1}>
        {title}
      </Text>
    </Pressable>
  );
}

export default function Y2K({ g, theme, openPicker }) {
  const { strength, opts, length } = g;
  const sColor = theme[LEVEL_COLORS[strength.level - 1]];

  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 48 }} showsVerticalScrollIndicator={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text
          style={{
            fontSize: 38,
            fontWeight: '900',
            fontStyle: 'italic',
            color: '#FFFFFF',
            textShadowColor: theme.ink,
            textShadowOffset: { width: 2, height: 3 },
            textShadowRadius: 0,
          }}
        >
          passgen
        </Text>
        <Candy theme={theme} color={theme.yellow} height={50} width={50} onPress={openPicker} label="Design settings">
          <PaletteIcon size={22} color={theme.ink} />
        </Candy>
      </View>

      <Win theme={theme} title="password.exe" style={{ marginTop: 20 }}>
        <View
          style={{
            backgroundColor: '#1B1038',
            borderWidth: 2,
            borderColor: theme.ink,
            borderRadius: 14,
            padding: 14,
            minHeight: 108,
            justifyContent: 'center',
          }}
        >
          <Text selectable style={{ fontFamily: MONO, fontSize: 21, lineHeight: 30, fontWeight: '700', letterSpacing: 1 }}>
            {[...g.password].map((c, i) => (
              <Text
                key={i}
                style={{
                  color: /[0-9]/.test(c) ? '#4DE3FF' : /[A-Za-z]/.test(c) ? '#D9FF7A' : '#FF8AE0',
                }}
              >
                {c}
              </Text>
            ))}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 12, marginTop: 14 }}>
          <Candy
            theme={theme}
            color={g.copied ? theme.green : theme.pink}
            height={56}
            onPress={g.onCopy}
            label="Copy password"
            style={{ flex: 1 }}
          >
            {g.copied ? <CheckIcon size={22} color={theme.ink} /> : <CopyIcon size={22} color={theme.ink} />}
            <Text style={[theme.t, { color: theme.ink, fontSize: 17 }]}>{g.copied ? 'Copied!' : 'Copy'}</Text>
          </Candy>
          <Candy
            theme={theme}
            color={theme.blue}
            height={56}
            width={56}
            onPress={g.onRegenerate}
            label="Generate new password"
          >
            <RefreshIcon size={24} color={theme.ink} />
          </Candy>
        </View>
      </Win>

      <Win theme={theme} title="power_meter.exe" style={{ marginTop: 18 }}>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {[1, 2, 3, 4].map((i) => (
            <View
              key={i}
              style={{
                flex: 1,
                height: 28,
                borderRadius: 14,
                borderWidth: 2,
                borderColor: theme.ink,
                backgroundColor: i <= strength.level ? sColor : '#F1E9FF',
                overflow: 'hidden',
              }}
            >
              {i <= strength.level ? (
                <View
                  pointerEvents="none"
                  style={{
                    position: 'absolute',
                    top: 2,
                    left: 6,
                    right: 6,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: theme.gloss,
                  }}
                />
              ) : null}
            </View>
          ))}
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
          <Text style={[theme.t, { color: theme.ink, fontSize: 22 }]}>{strength.label}</Text>
          <View
            style={{
              backgroundColor: theme.yellow,
              borderWidth: 2,
              borderColor: theme.ink,
              borderRadius: 12,
              paddingHorizontal: 10,
              paddingVertical: 2,
            }}
          >
            <Text style={[theme.t, { color: theme.ink, fontSize: 13 }]}>{strength.bits} bits</Text>
          </View>
        </View>
      </Win>

      <Win theme={theme} title="size.exe" style={{ marginTop: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View
            style={{
              width: 68,
              height: 68,
              borderRadius: 34,
              backgroundColor: theme.pink,
              borderWidth: 2,
              borderColor: theme.ink,
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <Gloss theme={theme} height={68} />
            <Text style={[theme.t, { color: theme.ink, fontSize: 28 }]}>{length}</Text>
          </View>
          <Slider
            style={{ flex: 1, height: 44 }}
            minimumValue={6}
            maximumValue={64}
            step={1}
            value={length}
            onValueChange={g.setLength}
            minimumTrackTintColor={theme.pink}
            maximumTrackTintColor="#D9C8FF"
            thumbTintColor={theme.ink}
            accessibilityLabel="Password length"
          />
        </View>
      </Win>

      <Win theme={theme} title="ingredients.exe" style={{ marginTop: 18 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 }}>
          {TYPES.map((t) => (
            <Jelly
              key={t.key}
              theme={theme}
              title={t.title}
              color={theme[t.color]}
              on={opts[t.key]}
              onPress={() => g.toggleType(t.key)}
              style={{ width: '48.5%' }}
            />
          ))}
          <Jelly
            theme={theme}
            title="Exclude look-alikes  (I l 1 O 0 o)"
            color={theme.orange}
            on={opts.excludeLookalikes}
            onPress={g.toggleLookalikes}
            style={{ width: '100%' }}
          />
        </View>
        <Text style={{ color: theme.muted, fontSize: 12, fontWeight: '700', marginTop: 12 }}>
          At least one type must stay on.
        </Text>
      </Win>
    </ScrollView>
  );
}