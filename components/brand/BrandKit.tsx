"use client";

import { useEffect, useMemo, useState } from 'react';
import { generatePaletteFromPrompt } from '@/lib/palette';
import { generateLogoSVG } from '@/lib/svgLogo';

export function BrandKit() {
  const [industry, setIndustry] = useState('?????');
  const [mood, setMood] = useState('????? ?????');
  const [brand, setBrand] = useState('Brandly');
  const [palette, setPalette] = useState<string[]>(['#2a7bff', '#9fc9ff', '#0f172a', '#e5e7eb']);

  useEffect(() => {
    const onAction = (e: any) => {
      const d: any = e.detail;
      if (d.intent === 'brand') {
        const joined = JSON.stringify(d);
        const pal = generatePaletteFromPrompt(joined);
        if (pal) setPalette(pal);
      }
    };
    window.addEventListener('agent-action', onAction as any);
    return () => window.removeEventListener('agent-action', onAction as any);
  }, []);

  const logoSvg = useMemo(() => generateLogoSVG({ brandName: brand, style: 'modern', colors: palette }), [brand, palette]);

  return (
    <div className="h-full flex gap-4">
      <div className="w-72 shrink-0 space-y-3 pr-2 border-l border-slate-200">
        <div>
          <h3 className="font-bold mb-2">??? ???????</h3>
          <input value={brand} onChange={(e)=>setBrand(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <h3 className="font-bold mb-2">??????</h3>
          <input value={industry} onChange={(e)=>setIndustry(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <h3 className="font-bold mb-2">???????</h3>
          <input value={mood} onChange={(e)=>setMood(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <h3 className="font-bold mb-1">???? ???????</h3>
          <div className="flex gap-2 flex-wrap">
            {palette.map((c, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="h-6 w-6 rounded" style={{ background: c }} />
                <input type="color" value={c} onChange={(e)=>{
                  const v = e.target.value; setPalette(p => p.map((x,idx)=> idx===i? v : x));
                }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card p-4">
            <h3 className="font-bold mb-2">??????</h3>
            <div className="bg-white border rounded-xl p-4" dangerouslySetInnerHTML={{ __html: logoSvg }} />
          </div>
          <div className="card p-4">
            <h3 className="font-bold mb-2">???? ???????</h3>
            <div className="grid grid-cols-4 gap-3">
              {palette.map((c, i) => (
                <div key={i} className="rounded-xl border p-3 text-center">
                  <div className="h-16 rounded-lg mb-2" style={{ background: c }} />
                  <div className="text-xs font-mono">{c}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-4">
            <h3 className="font-bold mb-2">???????</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border p-4" style={{ background: palette[3] }}>
                <div className="text-slate-900 font-bold">????? ???</div>
                <div className="mt-3" dangerouslySetInnerHTML={{ __html: logoSvg }} />
              </div>
              <div className="rounded-xl border p-4" style={{ background: palette[0], color: '#fff' }}>
                <div className="font-bold">???? ??????</div>
                <div className="opacity-90 mt-3" dangerouslySetInnerHTML={{ __html: logoSvg }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
