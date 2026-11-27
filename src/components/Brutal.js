import React, { useState } from 'react';
import { Platform, Pressable, View } from 'react-native';

const WEB = Platform.OS === 'web';

// Fill, border and (optionally) shadow of a box, read from the active theme.
function boxLook(theme, fill, radius, withShadow = true) {
  const look = {
    backgroundColor: fill,
    borderWidth: theme.border,
    borderColor: theme.line,
    borderRadius: radius,
    ...(theme.rim || {}),
  };
  if (withShadow && theme.shadow === 'soft') {
    const s = theme.soft;
    look.shadowColor = s.color;
    look.shadowOpacity = s.opacity;
    look.shadowRadius = s.radius;
    look.shadowOffset = { width: 0, height: s.y };
    look.elevation = s.elevation;
  }
  if (theme.blur && WEB) {
    look.backdropFilter = `blur(${theme.blur}px)`;
    look.WebkitBackdropFilter = `blur(${theme.blur}px)`;
  }
  return look;
}

// Shiny highlight over the top half of a button (glossy themes only).
function Gloss({ theme }) {
  if (!theme.gloss) return null;
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '48%',
        backgroundColor: theme.gloss,
      }}
    />
  );
}

// A card. Hard-shadow themes get an offset block, soft themes a blurred shadow.
export function BrutalCard({ theme, color, style, children }) {
  const fill = color ?? theme.card;
  if (theme.shadow === 'hard') {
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
            borderRadius: theme.radius,
          }}
        />
        <View style={[boxLook(theme, fill, theme.radius), { padding: 16 }]}>
          {children}
        </View>
      </View>
    );
  }
  return (
    <View style={[boxLook(theme, fill, theme.radius), { padding: 16 }, style]}>
      {children}
    </View>
  );
}

// A pressable box. Hard themes sink into their shadow, soft themes fade and shrink.
export function BrutalButton({
  theme,
  onPress,
  color,
  style,
  innerStyle,
  label,
  role = 'button',
  state,
  children,
}) {
  const [down, setDown] = useState(false);
  const hard = theme.shadow === 'hard';
  const o = hard ? theme.btnOffset : 0;
  const radius = theme.btnRadius;
  const press = hard
    ? { transform: [{ translateX: down ? o : 0 }, { translateY: down ? o : 0 }] }
    : { opacity: down ? 0.75 : 1, transform: [{ scale: down ? 0.97 : 1 }] };
  return (
    <View style={[{ paddingRight: o, paddingBottom: o }, style]}>
      {hard ? (
        <View
          style={{
            position: 'absolute',
            top: o,
            left: o,
            right: 0,
            bottom: 0,
            backgroundColor: theme.shadowColor,
            borderRadius: radius,
          }}
        />
      ) : null}
      <Pressable
        onPress={onPress}
        onPressIn={() => setDown(true)}
        onPressOut={() => setDown(false)}
        accessibilityRole={role}
        accessibilityLabel={label}
        accessibilityState={state}
        style={[
          boxLook(theme, color ?? theme.card, radius, false),
          press,
          { overflow: 'hidden' },
          innerStyle,
        ]}
      >
        <Gloss theme={theme} />
        {children}
      </Pressable>
    </View>
  );
}