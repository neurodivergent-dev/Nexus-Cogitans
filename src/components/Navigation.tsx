
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Brain, Feather, Ghost, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-lg bg-primary/20 group-hover:bg-accent/20 transition-colors">
            <Brain className="h-6 w-6 text-accent" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tighter">
            NEXUS <span className="text-accent">COGITANS</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/essays" className="hover:text-accent transition-colors">Essays</Link>
          <Link href="/poems" className="hover:text-accent transition-colors">Poems</Link>
          <Link href="/notes" className="hover:text-accent transition-colors">Notes</Link>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hover:text-accent">
            <Search className="h-5 w-5" />
          </Button>
          <Link href="/admin">
            <Button variant="secondary" className="gap-2 border-white/5 bg-white/5 hover:bg-accent hover:text-accent-foreground">
              <User className="h-4 w-4" />
              <span>{isAdmin ? 'Dashboard' : 'Portal'}</span>
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
