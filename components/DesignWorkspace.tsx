"use client";

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import type { ActiveTab } from './Chat';
import { LogoEditor } from '@/components/logo/LogoEditor';
import { BrandKit } from '@/components/brand/BrandKit';
import { VideoEditor } from '@/components/video/VideoEditor';

const CanvasEditor = dynamic(() => import('@/components/design/CanvasEditor').then(m => m.CanvasEditor), { ssr: false });

export function DesignWorkspace({ activeTab }: { activeTab: ActiveTab }) {
  const [tab, setTab] = useState<ActiveTab>(activeTab);
  useEffect(() => setTab(activeTab), [activeTab]);

  return (
    <div className="h-full flex flex-col">
      {tab === 'design' && <CanvasEditor />}
      {tab === 'logo' && <LogoEditor />}
      {tab === 'brand' && <BrandKit />}
      {tab === 'video' && <VideoEditor />}
    </div>
  );
}
