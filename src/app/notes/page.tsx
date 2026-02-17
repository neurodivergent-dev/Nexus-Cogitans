
import { Navigation } from "@/components/Navigation";
import { MOCK_NOTES } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function NotesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto py-24 px-4">
        <div className="max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6">Digital Notes</h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Unstructured thoughts and transient reflections from the repository.
          </p>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {MOCK_NOTES.map((note) => (
            <Link href={`/notes/${note.id}`} key={note.id}>
              <Card className="bg-card hover:bg-white/5 transition-all duration-300 border-white/5 group">
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <CardTitle className="font-headline text-lg group-hover:text-accent transition-colors">
                    {note.title}
                  </CardTitle>
                  <Badge variant="secondary" className="capitalize text-[10px]">{note.type}</Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {note.excerpt}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

// git
