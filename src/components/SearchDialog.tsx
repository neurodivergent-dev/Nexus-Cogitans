"use client";

import { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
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
      <DialogContent className="sm:max-w-[600px] p-0 gap-0 overflow-hidden border-border/40 bg-background/95 backdrop-blur-xl outline-none">
        <div className="relative flex items-center gap-3 px-6 h-16 border-b border-border/40">
          <DialogTitle className="sr-only">Dijital Arşivde Ara</DialogTitle>
          <Search className="h-5 w-5 text-accent shrink-0" />
          <Input
            placeholder="Arşivde ara... (Deneme, kavram veya etiket)"
            className="flex-1 border-none bg-transparent focus-visible:ring-0 text-lg p-0 h-full placeholder:text-muted-foreground/40 pr-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
        
        <ScrollArea className="max-h-[400px]">
          {query.trim() === "" ? (
            <div className="p-12 text-center text-muted-foreground/60">
              <Search className="h-10 w-10 mx-auto mb-4 opacity-20" />
              <p className="text-sm">Bir kavram veya başlık yazarak keşfe başlayın.</p>
            </div>
          ) : results.length > 0 ? (
            <div className="p-2">
              <div className="px-4 py-3 text-[10px] uppercase tracking-widest text-muted-foreground/60 font-bold">
                Bulunan Sonuçlar ({results.length})
              </div>
              <div className="space-y-1">
                {results.map((result) => (
                  <Link
                    key={result.id}
                    href={`/notes/${result.id}`}
                    onClick={() => onOpenChange(false)}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-accent/5 transition-all group mx-1"
                  >
                    <div className="p-2.5 rounded-lg bg-accent/10 text-accent">
                      {result.type === 'essay' && <FileText className="h-4 w-4" />}
                      {result.type === 'poem' && <Feather className="h-4 w-4" />}
                      {result.type === 'note' && <StickyNote className="h-4 w-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h4 className="font-semibold text-sm truncate group-hover:text-accent transition-colors">
                          {result.title}
                        </h4>
                        <Badge variant="outline" className="text-[9px] uppercase h-4 px-1.5 opacity-70 font-bold">
                          {result.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate leading-relaxed">
                        {result.excerpt}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 text-accent shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-16 text-center text-muted-foreground/60">
              <p className="text-sm">"{query}" ile ilgili bir iz bulunamadı.</p>
            </div>
          )}
        </ScrollArea>
        
        <div className="p-3 border-t border-border/40 bg-muted/30 text-[10px] text-muted-foreground/50 flex justify-between px-6 font-medium">
          <span>Nexus Cogitans Digital Archive</span>
          <span>ESC ile kapat</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}