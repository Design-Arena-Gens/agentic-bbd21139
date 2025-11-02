"use client";

import { useEffect, useMemo, useState } from 'react';
import { generateLogoSVG } from '@/lib/svgLogo';

const PRESETS: { label: string; style: 'modern' | 'classic' | 'playful' }[] = [
  { label: '????', style: 'modern' },
  { label: '???????', style: 'classic' },
  { label: '???', style: 'playful' },
];

export function LogoEditor() {
  const [brand, setBrand] = useState('Nova');
  const [style, setStyle] = useState<'modern' | 'classic' | 'playful'>('modern');
  const [colors, setColors] = useState<string[]>(['#2a7bff', '#9fc9ff', '#0f172a']);

  useEffect(() => {
    const onAction = (e: any) => {
      const detail: any = e.detail;
      if (detail.intent === 'logo') {
        const text: string = JSON.stringify(detail);
        if (text.includes('????')) setStyle('modern');
        if (text.includes('???????')) setStyle('classic');
        if (text.includes('???')) setStyle('playful');
      }
      const cmd = String(JSON.stringify(detail));
      const key = '?????:';
      const i = cmd.indexOf(key);
      if (i >= 0) {
        const raw = cmd.slice(i + key.length);
        const palette = raw.split(',').map(s=>s.replace(/[\"}]/g,'').trim()).filter(Boolean);
        if (palette.length >= 2) setColors(palette as string[]);
      }
    };
    window.addEventListener('agent-action', onAction as any);
    return () => window.removeEventListener('agent-action', onAction as any);
  }, []);

  const svg = useMemo(() => generateLogoSVG({ brandName: brand, style, colors }), [brand, style, colors]);

  const downloadSVG = () => {
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'logo.svg';
    a.click();
  };

  return (
    <div className="h-full flex gap-4">
      <div className="w-72 shrink-0 space-y-3 pr-2 border-l border-slate-200">
        <div>
          <h3 className="font-bold mb-2">???????</h3>
          <input value={brand} onChange={(e)=>setBrand(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <h3 className="font-bold mb-2">?????</h3>
          <div className="grid gap-2">
            {PRESETS.map(p => (
              <button key={p.style} onClick={()=>setStyle(p.style)} className={`btn-secondary justify-start ${style===p.style ? 'ring-2 ring-brand-500' : ''}`}>{p.label}</button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold mb-1">???????</h3>
          <div className="flex gap-2">
            {colors.map((c, i) => (
              <input key={i} type="color" value={c} onChange={(e)=>{
                const v = e.target.value; setColors(cs => cs.map((x,idx)=> idx===i? v : x));
              }} className="h-9 w-9 rounded overflow-hidden" />
            ))}
            <button className="btn-secondary" onClick={()=>setColors([...colors, '#111827'])}>+</button>
          </div>
        </div>
        <button className="btn w-full" onClick={downloadSVG}>????? SVG</button>
      </div>

      <div className="flex-1 grid place-items-center bg-slate-100 rounded-lg">
        <div className="bg-white rounded-xl shadow-xl border p-4">
          <div dangerouslySetInnerHTML={{ __html: svg }} />
        </div>
      </div>
    </div>
  );
}
