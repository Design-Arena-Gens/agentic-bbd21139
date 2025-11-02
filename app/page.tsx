"use client";

import { useState } from 'react';
import { Chat } from '@/components/Chat';
import { DesignWorkspace } from '@/components/DesignWorkspace';

export default function Page() {
  const [activeTab, setActiveTab] = useState<'design' | 'logo' | 'brand' | 'video'>('design');

  return (
    <main className="container-snap py-6 space-y-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-brand-600 text-white grid place-items-center font-extrabold">AI</div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">??????? ?????</h1>
            <p className="text-slate-600 text-sm">???? ???????? ??????? ???? ?????? ????????? ??? ?????? ?????</p>
          </div>
        </div>
        <nav className="flex gap-2">
          <button className={`btn-secondary ${activeTab==='design' ? 'ring-2 ring-brand-500' : ''}`} onClick={() => setActiveTab('design')}>???????</button>
          <button className={`btn-secondary ${activeTab==='logo' ? 'ring-2 ring-brand-500' : ''}`} onClick={() => setActiveTab('logo')}>??????</button>
          <button className={`btn-secondary ${activeTab==='brand' ? 'ring-2 ring-brand-500' : ''}`} onClick={() => setActiveTab('brand')}>???? ?????</button>
          <button className={`btn-secondary ${activeTab==='video' ? 'ring-2 ring-brand-500' : ''}`} onClick={() => setActiveTab('video')}>?????</button>
        </nav>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 card p-4 h-[70vh] overflow-hidden flex flex-col">
          <Chat activeTab={activeTab} />
        </div>
        <div className="lg:col-span-2 card p-4 h-[70vh] overflow-hidden">
          <DesignWorkspace activeTab={activeTab} />
        </div>
      </section>
    </main>
  );
}
