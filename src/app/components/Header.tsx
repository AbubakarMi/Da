'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';

interface HeaderProps {
  onNewTask: () => void;
}

function getTitleFromPathname(pathname: string) {
  if (pathname === '/') return 'Dashboard';
  if (pathname === '/stats') return 'Stats';
  if (pathname === '/settings') return 'Settings';
  return 'FocusFlow';
}

export function Header({ onNewTask }: HeaderProps) {
  const pathname = usePathname();
  const title = getTitleFromPathname(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden"/>
        <h1 className="text-2xl font-headline font-semibold">{title}</h1>
      </div>
      {pathname === '/' && (
        <Button onClick={onNewTask}>
          <Plus className="mr-2 h-4 w-4" />
          New Task
        </Button>
      )}
    </header>
  );
}
