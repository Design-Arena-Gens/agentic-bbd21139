"use client";

import { Stage, Layer, Rect, Text, Group, Image as KonvaImage, Transformer } from 'react-konva';
import { useEffect, useRef, useState } from 'react';
import useImage from 'use-image';
import { TEMPLATES, type Template, detectTemplates } from '@/lib/templates';

function UrlImage({ src, ...props }: { src: string; [k: string]: any }) {
  const [image] = useImage(src);
  // @ts-ignore
  return <KonvaImage image={image} {...props} />;
}

type Element = Template['elements'][number] | { type: 'image'; x: number; y: number; width: number; height: number; url: string };

type Selected = { index: number } | null;

export function CanvasEditor() {
  const [template, setTemplate] = useState<Template>(TEMPLATES[0]);
  const [elements, setElements] = useState<Element[]>([...TEMPLATES[0].elements]);
  const [selected, setSelected] = useState<Selected>(null);
  const stageRef = useRef<any>(null);
  const trRef = useRef<any>(null);

  useEffect(() => {
    const onAction = (e: any) => {
      const d = e.detail as { intent: string; actions: any; };
      if (d.intent === 'design') {
        // Try detect template from command text in actions
        const maybe = detectTemplates(JSON.stringify(d));
        applyTemplate(maybe);
      }
    };
    window.addEventListener('agent-action', onAction as any);
    return () => window.removeEventListener('agent-action', onAction as any);
  }, []);

  const applyTemplate = (t: Template) => {
    setTemplate(t);
    setElements([...t.elements]);
    setSelected(null);
  };

  const addText = () => {
    setElements((els) => [...els, { type: 'text', x: 140, y: 140, text: '?? ????', fontSize: 64, fill: '#ffffff' } as any]);
  };

  const addRect = () => {
    setElements((els) => [...els, { type: 'rect', x: 200, y: 200, width: 300, height: 200, fill: '#22c55e', cornerRadius: 20 } as any]);
  };

  const onUpload = (file: File) => {
    const url = URL.createObjectURL(file);
    setElements((els) => [...els, { type: 'image', x: 100, y: 100, width: 400, height: 400, url } as any]);
  };

  const exportPNG = () => {
    const uri = stageRef.current.toDataURL({ pixelRatio: 2 });
    const a = document.createElement('a');
    a.href = uri;
    a.download = 'design.png';
    a.click();
  };

  const width = Math.min(800, template.width * 0.6);
  const scale = width / template.width;
  const height = template.height * scale;

  return (
    <div className="h-full flex gap-4">
      <div className="w-72 shrink-0 space-y-3 pr-2 border-l border-slate-200">
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900">?????</h3>
          <div className="grid grid-cols-1 gap-2">
            {TEMPLATES.map((t) => (
              <button key={t.id} className={`btn-secondary justify-start ${template.id===t.id ? 'ring-2 ring-brand-500' : ''}`} onClick={() => applyTemplate(t)}>
                {t.name}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2 pt-3">
          <h3 className="font-bold text-slate-900">?????</h3>
          <div className="flex gap-2">
            <button className="btn" onClick={addText}>??</button>
            <button className="btn" onClick={addRect}>???</button>
          </div>
          <label className="btn-secondary font-semibold cursor-pointer inline-flex mt-2">
            ??? ????
            <input type="file" accept="image/*" className="hidden" onChange={(e)=>{const f=e.target.files?.[0]; if(f) onUpload(f);}} />
          </label>
          <button className="btn w-full" onClick={exportPNG}>????? PNG</button>
        </div>
      </div>

      <div className="flex-1 grid place-items-center bg-slate-100 rounded-lg overflow-auto">
        <div className="shadow-xl border border-slate-200" style={{ background: template.background }}>
          <Stage ref={stageRef} width={width} height={height} scaleX={scale} scaleY={scale} onMouseDown={(e)=>{ if(e.target===e.target.getStage()) setSelected(null); }}>
            <Layer>
              {elements.map((el, i) => {
                const isSel = selected?.index === i;
                const onDragEnd = (pos: { x: number; y: number }) => {
                  setElements((cur) => cur.map((c, idx) => idx===i ? ({ ...c as any, ...pos }) as any : c));
                };
                if (el.type === 'rect') {
                  return (
                    <Group key={i} draggable onClick={()=>setSelected({index:i})} onDragEnd={(e)=>onDragEnd({x:e.target.x(), y:e.target.y()})}>
                      <Rect x={(el as any).x} y={(el as any).y} width={(el as any).width} height={(el as any).height} cornerRadius={(el as any).cornerRadius||0} fill={(el as any).fill} opacity={(el as any).opacity||1} />
                      {isSel && <Transformer ref={trRef} rotateEnabled={false} keepRatio={false} />}
                    </Group>
                  );
                }
                if (el.type === 'text') {
                  return (
                    <Group key={i} draggable onClick={()=>setSelected({index:i})} onDragEnd={(e)=>onDragEnd({x:e.target.x(), y:e.target.y()})}>
                      <Text x={(el as any).x} y={(el as any).y} text={(el as any).text} fontSize={(el as any).fontSize} fontStyle={(el as any).fontStyle||'normal'} fill={(el as any).fill} align={(el as any).align||'left'} />
                      {isSel && <Transformer ref={trRef} rotateEnabled={false} keepRatio={false} />}
                    </Group>
                  );
                }
                if ((el as any).type === 'image') {
                  const img = el as any;
                  return (
                    <Group key={i} draggable onClick={()=>setSelected({index:i})} onDragEnd={(e)=>onDragEnd({x:e.target.x(), y:e.target.y()})}>
                      <UrlImage src={img.url} x={img.x} y={img.y} width={img.width} height={img.height} />
                      {isSel && <Transformer ref={trRef} rotateEnabled={false} keepRatio={true} />}
                    </Group>
                  );
                }
                return null;
              })}
            </Layer>
          </Stage>
        </div>
      </div>
    </div>
  );
}

export default CanvasEditor;
