"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import { planAgentResponse, QuickAction } from '@/lib/agent';

export type ActiveTab = 'design' | 'logo' | 'brand' | 'video';

export function Chat({ activeTab }: { activeTab: ActiveTab }) {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string; actions?: QuickAction[] }[]>([
    {
      role: 'assistant',
      content: '??????! ??? ??????? ?????. ?????? ??? ?????: ?????? ??????? ????? ???? ?????? ?? ????? ?',
    },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content) return;
    setInput('');
    setMessages((m) => [...m, { role: 'user', content }]);
    const res = await planAgentResponse(content, activeTab);
    setMessages((m) => [...m, { role: 'assistant', content: res.reply, actions: res.actions }]);
    // Emit a DOM event for workspace to react to
    window.dispatchEvent(new CustomEvent('agent-action', { detail: res }));
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'assistant' ? 'text-slate-800' : 'text-slate-900'}>
            <div className={`rounded-lg p-3 text-sm whitespace-pre-wrap ${m.role === 'assistant' ? 'bg-slate-100' : 'bg-brand-50 border border-brand-100'}`}>
              {m.content}
            </div>
            {m.actions && m.actions.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {m.actions.map((a, idx) => (
                  <button key={idx} className="btn-secondary text-xs" onClick={() => handleSend(a.command)}>
                    {a.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="???? ???? ???... ????: ????? ???? ???????? ?? ??? ????"
          className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        <button type="submit" className="btn">?????</button>
      </form>
    </div>
  );
}
