"use client";

import { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { MOCK_NOTES } from "@/lib/mock-data";
import { Search, FileText, Feather, StickyNote, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SearchDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ isOpen, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const lowerQuery = query.toLowerCase();
    return MOCK_NOTES.filter(
      (note) =>
        note.title.toLowerCase().includes(lowerQuery) ||
        note.excerpt.toLowerCase().includes(lowerQuery) ||
        note.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
    );
  }, [query]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] p-0 gap-0 overflow-hidden border-border/40 bg-background/95 backdrop-blur-xl">
        <DialogHeader className="p-4 border-b border-border/40">
          <DialogTitle className="sr-only">Dijital Arşivde Ara</DialogTitle>
          <div className="flex items-center gap-3 px-2">
            <Search className="h-5 w-5 text-accent" />
            <Input
              placeholder="Arşivde ara... (Deneme, kavram veya etiket)"
              className="border-none bg-transparent focus-visible:ring-0 text-lg p-0 h-auto placeholder:text-muted-foreground/50"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>
        </DialogHeader>
        <ScrollArea className="max-h-[400px]">
          {query.trim() === "" ? (
            <div className="p-8 text-center text-muted-foreground">
              <Search className="h-10 w-10 mx-auto mb-4 opacity-20" />
              <p className="text-sm">Bir kavram veya başlık yazarak keşfe başlayın.</p>
            </div>
          ) : results.length > 0 ? (
            <div className="p-2">
              <div className="px-4 py-2 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                Bulunan Sonuçlar ({results.length})
              </div>
              <div className="space-y-1">
                {results.map((result) => (
                  <Link
                    key={result.id}
                    href={`/notes/${result.id}`}
                    onClick={() => onOpenChange(false)}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent/5 transition-colors group"
                  >
                    <div className="p-2 rounded bg-accent/10 text-accent">
                      {result.type === 'essay' && <FileText className="h-4 w-4" />}
                      {result.type === 'poem' && <Feather className="h-4 w-4" />}
                      {result.type === 'note' && <StickyNote className="h-4 w-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-sm truncate group-hover:text-accent transition-colors">
                          {result.title}
                        </h4>
                        <Badge variant="outline" className="text-[9px] uppercase h-4 px-1 opacity-70">
                          {result.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        {result.excerpt}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 text-accent" />
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-muted-foreground">
              <p className="text-sm">"{query}" ile ilgili bir iz bulunamadı.</p>
            </div>
          )}
        </ScrollArea>
        <div className="p-3 border-t border-border/40 bg-muted/30 text-[10px] text-muted-foreground flex justify-between px-6">
          <span>Nexus Cogitans Digital Archive</span>
          <span>ESC ile kapat</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
