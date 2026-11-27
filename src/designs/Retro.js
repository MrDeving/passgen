import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { BrutalButton, BrutalCard } from '../components/Brutal';
import { CheckIcon, CopyIcon, PaletteIcon, RefreshIcon } from '../components/Icons';
import { LEVEL_COLORS, PasswordChars, TYPES } from './shared';

// RETRO / VINTAGE: a printed masthead, an admit-one ticket, a rubber stamp,
// a ruler dial and an order form with dotted leaders.
function DoubleRule({ theme }) {
  return (
    <View>
      <View style={{ height: 3, backgroundColor: theme.ink }} />
      <View style={{ height: 1, backgroundColor: theme.ink, marginTop: 3 }} />
    </View>
  );
}

function Line({ theme, title, hint, on, onPress, last }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: 'rgba(59,42,26,0.2)',
      }}
    >
      <Text style={[theme.t, { color: theme.text, fontSize: 16 }]}>{title}</Text>
      <Text
        numberOfLines={1}
        style={{ flex: 1, color: theme.muted, marginHorizontal: 6, fontSize: 16, letterSpacing: 2 }}
      >
        {'.'.repeat(80)}
      </Text>
      <Text
        style={{
          color: theme.muted,
          fontFamily: theme.t.fontFamily,
          fontWeight: '700',
          marginRight: 12,
          fontSize: 13,
        }}
      >
        {hint}
      </Text>
      <View
        style={{
          width: 24,
          height: 24,
          borderWidth: 2,
          borderColor: theme.ink,
          backgroundColor: on ? theme.yellow : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {on ? <CheckIcon size={16} color={theme.ink} strokeWidth={3.5} /> : null}
      </View>
    </Pressable>
  );
}

export default function Retro({ g, theme, openPicker }) {
  const { strength, opts, length } = g;
  const sColor = theme[LEVEL_COLORS[strength.level - 1]];
  const o = theme.offset;
  const serif = theme.t.fontFamily;
  const cap = [theme.t, { color: theme.muted, fontSize: 12, letterSpacing: 2 }];

  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 48 }} showsVerticalScrollIndicator={false}>
      <View>
        <DoubleRule theme={theme} />
        <View style={{ alignItems: 'center', paddingVertical: 14 }}>
          <Text style={{ color: theme.muted, fontFamily: serif, fontWeight: '700', fontSize: 11, letterSpacing: 3 }}>
            * EST. 1974 *
          </Text>
          <Text style={[theme.t, { color: theme.text, fontSize: 36, letterSpacing: 5, marginTop: 2 }]}>
            PASSGEN
          </Text>
          <Text style={{ color: theme.muted, fontFamily: serif, fontWeight: '700', fontSize: 10, letterSpacing: 2.5 }}>
            FINE SECURE PASSWORDS, MADE AT HOME
          </Text>
          <BrutalButton
            theme={theme}
            onPress={openPicker}
            label="Design settings"
            style={{ position: 'absolute', right: 0, top: 8 }}
            innerStyle={{ width: 46, height: 46, alignItems: 'center', justifyContent: 'center' }}
          >
            <PaletteIcon size={22} color={theme.ink} />
          </BrutalButton>
        </View>
        <DoubleRule theme={theme} />
      </View>

      <View style={{ marginTop: 24, paddingRight: o, paddingBottom: o }}>
        <View
          style={{
            position: 'absolute',
            top: o,
            left: o,
            right: 0,
            bottom: 0,
            backgroundColor: theme.shadowColor,
            borderRadius: theme.radius,
          }}
        />
        <View
          style={{
            backgroundColor: theme.card,
            borderWidth: theme.border,
            borderColor: theme.ink,
            borderRadius: theme.radius,
            overflow: 'visible',
          }}
        >
          <View
            style={{
              backgroundColor: theme.ink,
              paddingVertical: 8,
              paddingHorizontal: 14,
              flexDirection: 'row',
              justifyContent: 'space-between',
              borderTopLeftRadius: theme.radius - 2,
              borderTopRightRadius: theme.radius - 2,
            }}
          >
            <Text style={{ color: theme.card, fontFamily: serif, fontWeight: '700', fontSize: 12, letterSpacing: 3 }}>
              ADMIT ONE
            </Text>
            <Text style={{ color: theme.card, fontFamily: serif, fontWeight: '700', fontSize: 12, letterSpacing: 2 }}>
              No. 0042
            </Text>
          </View>

          <View style={{ padding: 18 }}>
            <Text style={cap}>YOUR PASSWORD</Text>
            <View style={{ minHeight: 100, justifyContent: 'center', paddingVertical: 10 }}>
              <PasswordChars
                password={g.password}
                theme={theme}
                style={{ fontSize: 22, lineHeight: 32, fontWeight: '700', letterSpacing: 1 }}
              />
            </View>
          </View>

          <View style={{ height: 24, justifyContent: 'center' }}>
            <View
              style={{
                position: 'absolute',
                left: -12,
                top: 0,
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: theme.bg,
              }}
            />
            <View
              style={{
                position: 'absolute',
                right: -12,
                top: 0,
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: theme.bg,
              }}
            />
            <Text numberOfLines={1} style={{ color: theme.muted, marginHorizontal: 18, letterSpacing: 3 }}>
              {'- '.repeat(60)}
            </Text>
          </View>

          <View style={{ padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <View
                style={{
                  alignSelf: 'flex-start',
                  borderWidth: 3,
                  borderColor: sColor,
                  borderRadius: 6,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  transform: [{ rotate: '-7deg' }],
                }}
              >
                <Text style={[theme.t, { color: sColor, fontSize: 17, letterSpacing: 2 }]}>
                  {strength.label.toUpperCase()}
                </Text>
                <Text
                  style={{
                    color: sColor,
                    fontFamily: serif,
                    fontWeight: '700',
                    fontSize: 11,
                    textAlign: 'center',
                  }}
                >
                  {strength.bits} BITS
                </Text>
              </View>
            </View>
            <BrutalButton
              theme={theme}
              color={g.copied ? theme.green : theme.yellow}
              onPress={g.onCopy}
              label="Copy password"
              innerStyle={{
                height: 50,
                paddingHorizontal: 16,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {g.copied ? <CheckIcon size={20} color={theme.ink} /> : <CopyIcon size={20} color={theme.ink} />}
              <Text style={[theme.t, { color: theme.ink, fontSize: 15, letterSpacing: 1 }]}>
                {g.copied ? 'COPIED' : 'COPY'}
              </Text>
            </BrutalButton>
            <BrutalButton
              theme={theme}
              color={theme.blue}
              onPress={g.onRegenerate}
              label="Generate new password"
              innerStyle={{ width: 50, height: 50, alignItems: 'center', justifyContent: 'center' }}
            >
              <RefreshIcon size={22} color={theme.ink} />
            </BrutalButton>
          </View>
        </View>
      </View>

      <BrutalCard theme={theme} style={{ marginTop: 24 }}>
        <Text style={cap}>SET THE DIAL</Text>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
          <Text style={[theme.t, { color: theme.text, fontSize: 46 }]}>{length}</Text>
          <Text style={{ color: theme.muted, fontFamily: serif, fontWeight: '700', fontSize: 14 }}>characters</Text>
        </View>
        <Slider
          style={{ height: 40, marginTop: 4 }}
          minimumValue={6}
          maximumValue={64}
          step={1}
          value={length}
          onValueChange={g.setLength}
          minimumTrackTintColor={theme.red}
          maximumTrackTintColor={theme.muted}
          thumbTintColor={theme.ink}
          accessibilityLabel="Password length"
        />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 12 }}>
          {Array.from({ length: 12 }, (_, i) => (
            <View
              key={i}
              style={{ width: 2, height: i % 5 === 0 ? 14 : 7, backgroundColor: theme.ink, opacity: 0.7 }}
            />
          ))}
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
          <Text style={{ color: theme.muted, fontFamily: serif, fontWeight: '700', fontSize: 12 }}>6</Text>
          <Text style={{ color: theme.muted, fontFamily: serif, fontWeight: '700', fontSize: 12 }}>64</Text>
        </View>
      </BrutalCard>

      <BrutalCard theme={theme} style={{ marginTop: 24 }}>
        <Text style={cap}>ORDER FORM</Text>
        <View style={{ marginTop: 8, marginBottom: 4 }}>
          <DoubleRule theme={theme} />
        </View>
        {TYPES.map((t) => (
          <Line
            key={t.key}
            theme={theme}
            title={t.title}
            hint={t.hint}
            on={opts[t.key]}
            onPress={() => g.toggleType(t.key)}
          />
        ))}
        <Line
          theme={theme}
          title="No look-alikes"
          hint="I l 1 O 0 o"
          on={opts.excludeLookalikes}
          onPress={g.toggleLookalikes}
          last
        />
        <Text
          style={{
            color: theme.muted,
            fontFamily: serif,
            fontWeight: '700',
            fontSize: 10,
            letterSpacing: 2,
            textAlign: 'center',
            marginTop: 10,
          }}
        >
          * AT LEAST ONE ITEM MUST BE ORDERED *
        </Text>
      </BrutalCard>
    </ScrollView>
  );
}