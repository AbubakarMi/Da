'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { LayoutDashboard, Settings, LogIn, PieChart } from 'lucide-react';

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-8 w-8 text-primary">
            <rect width="256" height="256" fill="none"></rect>
            <path d="M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Z" fill="currentColor"></path>
          </svg>
          <div className="flex flex-col">
            <h2 className="text-xl font-headline font-semibold text-primary">FocusFlow</h2>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-1 p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="/" asChild isActive={pathname === '/'}>
              <Link href="/">
                <LayoutDashboard />
                Dashboard
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton href="/stats" asChild isActive={pathname === '/stats'}>
              <Link href="/stats">
                <PieChart />
                Stats
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
             <SidebarMenuButton href="/settings" asChild isActive={pathname === '/settings'}>
              <Link href="/settings">
                <Settings />
                Settings
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <Separator className="my-2" />
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="https://placehold.co/40x40.png" alt="User" data-ai-hint="user avatar" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold font-headline text-sm">User Name</p>
            <p className="text-xs text-muted-foreground">user@example.com</p>
          </div>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/login">
              <LogIn />
            </Link>
          </Button>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-4">
          Powered By{' '}
          <a
            href="https://www.nubentagroup.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary/80 hover:text-primary transition-colors"
          >
            Nubenta Technology
          </a>
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
