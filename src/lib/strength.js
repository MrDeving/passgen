export function getStrength(length, poolSize) {
  const bits = poolSize > 1 ? length * Math.log2(poolSize) : 0;

  let level = 1;
  let label = 'Weak';
  if (bits >= 100) {
    level = 4;
    label = 'Excellent';
  } else if (bits >= 75) {
    level = 3;
    label = 'Strong';
  } else if (bits >= 50) {
    level = 2;
    label = 'Fair';
  }

  return { bits: Math.round(bits), level, label };
}