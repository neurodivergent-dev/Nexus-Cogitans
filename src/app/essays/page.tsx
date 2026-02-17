
import { Navigation } from "@/components/Navigation";
import { MOCK_NOTES } from "@/lib/mock-data";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";

export default function EssaysPage() {
  const essays = MOCK_NOTES.filter(n => n.type === 'essay');

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto py-24 px-4">
        <div className="max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6">Philosophical Essays</h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Deep dives into the intersection of consciousness, technology, and existentialism.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {essays.map((essay) => (
            <Link href={`/notes/${essay.id}`} key={essay.id}>
              <Card className="h-full bg-card hover:border-accent/40 transition-all duration-300 group overflow-hidden border-white/5">
                <div className="h-64 relative overflow-hidden">
                  <Image 
                    src={`https://picsum.photos/seed/${essay.id}/800/600`}
                    alt={essay.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl group-hover:text-accent transition-colors">
                    {essay.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {essay.excerpt}
                  </p>
                  <div className="flex gap-2">
                    {essay.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="text-[10px] uppercase">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="text-xs text-muted-foreground border-t border-white/5 pt-4">
                  {essay.createdAt} — 8 min read
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

// git
