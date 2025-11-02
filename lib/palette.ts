export function generatePaletteFromPrompt(prompt: string): string[] | null {
  const t = prompt.toLowerCase();
  const has = (keys: string[]) => keys.some((k) => t.includes(k));

  if (has(['????', '?????', 'corporate'])) {
    return ['#0ea5e9', '#0369a1', '#111827', '#e5e7eb'];
  }
  if (has(['????', '???', '????', '????', 'food'])) {
    return ['#ef4444', '#f59e0b', '#22c55e', '#111827'];
  }
  if (has(['????', '????', '?????', 'beauty', 'lux'])) {
    return ['#bf953f', '#fcf6ba', '#2c2c2c', '#ffffff'];
  }
  if (has(['????', '????', 'dark'])) {
    return ['#0f172a', '#1f2937', '#e5e7eb', '#38bdf8'];
  }
  if (has(['????', '????', 'pastel'])) {
    return ['#fecaca', '#fde68a', '#bbf7d0', '#bfdbfe'];
  }
  return null;
}
