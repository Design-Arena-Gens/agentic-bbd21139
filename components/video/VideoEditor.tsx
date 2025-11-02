"use client";

import { useEffect, useRef, useState } from 'react';
import { exportCanvasToMp4 } from '@/lib/video';

export function VideoEditor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [title, setTitle] = useState('????? ??? 50%');
  const [seconds, setSeconds] = useState(5);
  const [bg, setBg] = useState('#0f172a');
  const [fg, setFg] = useState('#ffffff');
  const [progress, setProgress] = useState<number>(0);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx || !canvasRef.current) return;
    const { width, height } = canvasRef.current;
    // background
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    // banner
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(60, 60, width - 120, height - 120);
    // text
    ctx.fillStyle = fg;
    ctx.font = 'bold 90px Cairo';
    ctx.textAlign = 'center';
    ctx.fillText(title, width / 2, height / 2);
  }, [title, bg, fg]);

  useEffect(() => {
    const onAction = (e: any) => {
      const d = e.detail;
      if (d.intent === 'video') {
        // We could parse duration etc. For now keep simple.
      }
    };
    window.addEventListener('agent-action', onAction as any);
    return () => window.removeEventListener('agent-action', onAction as any);
  }, []);

  const onExport = async () => {
    if (!canvasRef.current) return;
    setBusy(true);
    setProgress(0);
    try {
      const blob = await exportCanvasToMp4(canvasRef.current, seconds, 30, (p)=>setProgress(p));
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'video.mp4';
      a.click();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="h-full flex gap-4">
      <div className="w-72 shrink-0 space-y-3 pr-2 border-l border-slate-200">
        <div>
          <h3 className="font-bold mb-2">???????</h3>
          <input value={title} onChange={(e)=>setTitle(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <h4 className="font-semibold text-sm mb-1">???????</h4>
            <input type="color" value={bg} onChange={(e)=>setBg(e.target.value)} />
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-1">????</h4>
            <input type="color" value={fg} onChange={(e)=>setFg(e.target.value)} />
          </div>
        </div>
        <div>
          <h3 className="font-bold mb-2">????? (?????)</h3>
          <input type="number" min={1} max={12} value={seconds} onChange={(e)=>setSeconds(Number(e.target.value))} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <button className="btn w-full" onClick={onExport} disabled={busy}>{busy ? `???? ??????? ${Math.round(progress*100)}%` : '????? ????? MP4'}</button>
      </div>

      <div className="flex-1 grid place-items-center bg-slate-100 rounded-lg">
        <canvas ref={canvasRef} width={1080} height={1080} className="bg-white rounded-xl shadow-xl border" />
      </div>
    </div>
  );
}
