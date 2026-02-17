
import { Navigation } from "@/components/Navigation";
import { MOCK_NOTES } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Feather } from "lucide-react";

export default function PoemsPage() {
  const poems = MOCK_NOTES.filter(n => n.type === 'poem');

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto py-24 px-4">
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <div className="inline-flex p-3 rounded-full bg-accent/10 text-accent mb-6">
            <Feather className="h-8 w-8" />
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6">Poetic Fragments</h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Metrical inquiries into the digital ghost and the biological machine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {poems.map((poem) => (
            <Link href={`/notes/${poem.id}`} key={poem.id}>
              <Card className="h-full bg-card hover:bg-white/5 transition-all duration-300 group border-white/5">
                <CardHeader>
                  <CardTitle className="font-headline text-xl group-hover:text-accent transition-colors">
                    {poem.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-muted-foreground italic text-sm line-clamp-4 whitespace-pre-line font-serif">
                    {poem.content}
                  </div>
                </CardContent>
                <div className="px-6 pb-6 text-[10px] uppercase tracking-widest text-muted-foreground/50">
                  Transmitted on {poem.createdAt}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

// git
