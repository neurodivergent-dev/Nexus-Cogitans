"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Brain, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SearchDialog } from '@/components/SearchDialog';

export function Navigation() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-accent/20 transition-colors border border-border/50">
              <Brain className="h-6 w-6 text-accent" />
            </div>
            <span className="font-headline text-xl font-bold tracking-tighter">
              NEXUS <span className="text-accent">COGITANS</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link 
              href="/essays" 
              className={cn("hover:text-accent transition-colors", pathname === '/essays' && "text-accent")}
            >
              Essays
            </Link>
            <Link 
              href="/poems" 
              className={cn("hover:text-accent transition-colors", pathname === '/poems' && "text-accent")}
            >
              Poems
            </Link>
            <Link 
              href="/notes" 
              className={cn("hover:text-accent transition-colors", pathname === '/notes' && "text-accent")}
            >
              Notes
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="hover:text-accent hidden sm:inline-flex"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <ThemeToggle />

            <Link href="/admin">
              <Button variant="secondary" className="gap-2 border border-border/50 bg-secondary/50 hover:bg-accent hover:text-accent-foreground">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">{isAdmin ? 'Dashboard' : 'Portal'}</span>
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <SearchDialog 
        isOpen={isSearchOpen} 
        onOpenChange={setIsSearchOpen} 
      />
    </>
  );
}

// git
