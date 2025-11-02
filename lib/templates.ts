export type Template = {
  id: string;
  name: string;
  width: number;
  height: number;
  background: string;
  elements: Array<
    | { type: 'rect'; x: number; y: number; width: number; height: number; fill: string; cornerRadius?: number; opacity?: number }
    | { type: 'text'; x: number; y: number; text: string; fontSize: number; fill: string; fontStyle?: string; align?: 'left' | 'center' | 'right' }
  >;
};

export const TEMPLATES: Template[] = [
  {
    id: 'instagram-square',
    name: 'Instagram Square',
    width: 1080,
    height: 1080,
    background: '#0f172a',
    elements: [
      { type: 'rect', x: 80, y: 80, width: 920, height: 920, fill: '#1e293b', cornerRadius: 28 },
      { type: 'text', x: 120, y: 200, text: '??? ???????? 50%', fontSize: 96, fill: '#ffffff', fontStyle: 'bold' },
      { type: 'text', x: 120, y: 330, text: '????? ?????? ???', fontSize: 48, fill: '#93c5fd' },
    ],
  },
  {
    id: 'story-vertical',
    name: 'Story Vertical',
    width: 1080,
    height: 1920,
    background: '#111827',
    elements: [
      { type: 'rect', x: 60, y: 180, width: 960, height: 1080, fill: '#0ea5e9', cornerRadius: 40, opacity: 0.25 },
      { type: 'text', x: 100, y: 320, text: '????? ???? ????', fontSize: 88, fill: '#ffffff', fontStyle: 'bold' },
      { type: 'text', x: 100, y: 430, text: '????? ???? ????? ??? ????', fontSize: 48, fill: '#e5e7eb' },
    ],
  },
];

export function detectTemplates(query: string) {
  const q = query.toLowerCase();
  if (q.includes('instagram') || q.includes('????')) return TEMPLATES[0];
  if (q.includes('story') || q.includes('?????') || q.includes('?????')) return TEMPLATES[1];
  return TEMPLATES[0];
}
