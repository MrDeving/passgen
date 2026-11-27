import * as Crypto from 'expo-crypto';

const SETS = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.<>?/',
};

export const TYPE_KEYS = ['upper', 'lower', 'numbers', 'symbols'];

const LOOKALIKES = new Set(['I', 'l', '1', 'O', '0', 'o']);

// Returns one array of characters per enabled type.
export function buildPools(options) {
  return TYPE_KEYS.filter((key) => options[key])
    .map((key) =>
      [...SETS[key]].filter(
        (c) => !(options.excludeLookalikes && LOOKALIKES.has(c))
      )
    )
    .filter((pool) => pool.length > 0);
}

export function getPoolSize(options) {
  return buildPools(options).reduce((sum, pool) => sum + pool.length, 0);
}

// Secure random integer in [0, max) with no modulo bias (rejection sampling).
function randomInt(max) {
  const RANGE = 4294967296; // 2^32
  const limit = RANGE - (RANGE % max);
  const buf = new Uint32Array(1);
  let x;
  do {
    Crypto.getRandomValues(buf);
    x = buf[0];
  } while (x >= limit);
  return x % max;
}

export function generatePassword(length, options) {
  const pools = buildPools(options);
  if (pools.length === 0) return '';

  const all = pools.flat();

  // 1. One guaranteed character from every selected type.
  const chars = pools.map((pool) => pool[randomInt(pool.length)]);

  // 2. Fill the rest from the combined pool.
  while (chars.length < length) {
    chars.push(all[randomInt(all.length)]);
  }

  // 3. Fisher-Yates shuffle with the secure generator.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join('');
}