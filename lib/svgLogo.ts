export type LogoOptions = {
  brandName: string;
  style: 'modern' | 'classic' | 'playful';
  colors: string[];
};

function pick<T>(arr: T[], i: number) { return arr[i % arr.length]; }

export function generateLogoSVG({ brandName, style, colors }: LogoOptions): string {
  const primary = pick(colors, 0) || '#2a7bff';
  const secondary = pick(colors, 1) || '#9fc9ff';
  const accent = pick(colors, 2) || '#111827';

  if (style === 'classic') {
    return `
<svg xmlns='http://www.w3.org/2000/svg' width='1024' height='512' viewBox='0 0 1024 512'>
  <defs>
    <linearGradient id='g' x1='0' x2='1'>
      <stop offset='0%' stop-color='${primary}'/>
      <stop offset='100%' stop-color='${secondary}'/>
    </linearGradient>
  </defs>
  <rect width='100%' height='100%' fill='white'/>
  <circle cx='120' cy='256' r='80' fill='url(#g)'/>
  <rect x='200' y='210' width='120' height='92' rx='12' fill='${accent}' opacity='0.08'/>
  <text x='350' y='290' font-size='96' font-family='Cairo, system-ui' fill='${accent}' font-weight='700'>${brandName}</text>
</svg>`;
  }

  if (style === 'playful') {
    return `
<svg xmlns='http://www.w3.org/2000/svg' width='1024' height='512' viewBox='0 0 1024 512'>
  <rect width='100%' height='100%' fill='white'/>
  <g>
    <circle cx='120' cy='180' r='60' fill='${primary}'/>
    <rect x='80' y='240' width='80' height='80' rx='20' fill='${secondary}'/>
    <polygon points='120,340 160,420 80,420' fill='${accent}'/>
  </g>
  <text x='240' y='280' font-size='100' font-family='Cairo, system-ui' fill='${primary}' font-weight='800' letter-spacing='1'>${brandName}</text>
</svg>`;
  }

  // modern
  return `
<svg xmlns='http://www.w3.org/2000/svg' width='1024' height='512' viewBox='0 0 1024 512'>
  <defs>
    <linearGradient id='g' x1='0' x2='1'>
      <stop offset='0%' stop-color='${primary}'/>
      <stop offset='100%' stop-color='${secondary}'/>
    </linearGradient>
    <filter id='s' x='-20%' y='-20%' width='140%' height='140%'>
      <feDropShadow dx='0' dy='10' stdDeviation='10' flood-color='${secondary}' flood-opacity='0.25'/>
    </filter>
  </defs>
  <rect width='100%' height='100%' fill='white'/>
  <g filter='url(#s)'>
    <path d='M120 180 L200 260 L120 340 L40 260 Z' fill='url(#g)'/>
  </g>
  <text x='260' y='290' font-size='96' font-family='Cairo, system-ui' fill='${accent}' font-weight='800'>${brandName}</text>
</svg>`;
}
