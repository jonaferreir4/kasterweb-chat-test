import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ChatLayoutProps {
  sidebar: ReactNode;
  chatWindow: ReactNode;
  isChatOpen: boolean;
}

export function ChatLayout({ sidebar, chatWindow, isChatOpen }: ChatLayoutProps) {
  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">
      <aside className={cn(
        "flex-col border-r border-gray-200 bg-gray-50/50 w-full md:w-80 md:flex shrink-0 transition-all",
        isChatOpen ? "hidden md:flex" : "flex"
      )}>
        {sidebar}
      </aside>
      <main className={cn(
        "flex-col relative min-w-0 overflow-hidden flex-1",
        !isChatOpen ? "hidden md:flex" : "flex"
      )}>
        {chatWindow}
      </main>
    </div>
  );
}