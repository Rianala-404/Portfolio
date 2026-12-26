const TONES = {
  f: 'ascii-frame',
  i: 'ascii-ink',
  m: 'ascii-mint',
  l: 'ascii-lilac',
  p: 'ascii-peach',
} as const;

// Remplace les jetons {f}, {i}, {m}, {l}, {p} par des <span> colorés.
export function renderAscii(source: string): string {
  const escaped = source.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

  return escaped.replace(
    /\{([fimlp])\}(.*?)\{\/\}/g,
    (_match, key: keyof typeof TONES, text: string) => `<span class="${TONES[key]}">${text}</span>`,
  );
}
