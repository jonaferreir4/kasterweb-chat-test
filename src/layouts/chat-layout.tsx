import type { ReactNode } from 'react';

interface ChatLayoutProps {
  sidebar: ReactNode;
  chatWindow: ReactNode;
}

export function ChatLayout({ sidebar, chatWindow }: ChatLayoutProps) {
  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <aside className="w-80 border-r border-gray-200 flex flex-col bg-gray-50/50">
        {sidebar}
      </aside>
      
      <main className="flex-1 flex flex-col relative">
        {chatWindow}
      </main>
    </div>
  );
}