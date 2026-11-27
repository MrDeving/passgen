import { useCallback, useEffect, useRef, useState } from 'react';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { generatePassword, getPoolSize, TYPE_KEYS } from './lib/generator';
import { getStrength } from './lib/strength';

// All the app logic lives here, so every design only has to draw it.
export default function useGenerator() {
  const [length, setLengthRaw] = useState(16);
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

  const regenerate = useCallback(() => {
    setPassword(generatePassword(length, opts));
    setCopied(false);
  }, [length, opts]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const toggleType = (key) => {
    const enabled = TYPE_KEYS.filter((k) => opts[k]).length;
    if (opts[key] && enabled === 1) {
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

  return {
    length,
    setLength: (v) => setLengthRaw(Math.round(v)),
    opts,
    password,
    copied,
    strength: getStrength(length, getPoolSize(opts)),
    toggleType,
    toggleLookalikes,
    onCopy,
    onRegenerate,
  };
}