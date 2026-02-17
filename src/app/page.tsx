import Image from 'next/image';
import Link from 'next/link';
import { Navigation } from '@/components/Navigation';
import { MOCK_NOTES } from '@/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-abstract');

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden border-b border-border/40">
          <div className="absolute inset-0 z-0 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700">
            {heroImage?.imageUrl ? (
              <Image
                src={heroImage.imageUrl}
                alt="Nexus Hero"
                fill
                className="object-cover"
                priority
                data-ai-hint={heroImage.imageHint}
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
          
          <div className="relative z-10 text-center px-4 max-w-4xl">
            <Badge className="mb-6 bg-accent/20 text-accent border-accent/20 px-4 py-1 animate-pulse">
              Digital Philosophical Repository
            </Badge>
            <h1 className="text-5xl md:text-8xl font-headline font-bold mb-6 tracking-tighter leading-none">
              THOUGHT IS THE <br />
              <span className="text-gradient">FINAL FRONTIER</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed mb-8">
              Exploring the convergence of artificial intelligence, consciousness, and the existential structures of a disintegrating reality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/essays">
                <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-accent hover:text-accent-foreground transition-all flex items-center gap-2 group">
                  Read Essays <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/admin">
                <button className="px-8 py-3 glass-morphism rounded-full font-medium hover:bg-accent/10 transition-all">
                  Access Creator Portal
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Content Feed */}
        <section className="container mx-auto py-24 px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-headline font-bold flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-accent" />
                Latest Reflections
              </h2>
              <p className="text-muted-foreground">Digital transmissions from the edge of understanding.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_NOTES.map((note) => (
              <Link href={`/notes/${note.id}`} key={note.id}>
                <Card className="h-full bg-card hover:border-accent/40 transition-all duration-300 group overflow-hidden border-border/40">
                  <div className="h-48 relative overflow-hidden">
                    <Image 
                      src={`https://picsum.photos/seed/${note.id}/800/600`}
                      alt={note.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="glass-morphism border-none backdrop-blur-md capitalize">
                        {note.type}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl group-hover:text-accent transition-colors">
                      {note.title}
                    </CardTitle>
                    <div className="flex gap-2 mt-2">
                      {note.tags.map(tag => (
                        <span key={tag} className="text-[10px] uppercase tracking-widest text-muted-foreground">#{tag}</span>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
                      {note.excerpt}
                    </p>
                  </CardContent>
                  <CardFooter className="text-xs text-muted-foreground border-t border-border/40 pt-4">
                    {note.createdAt} — 5 min read
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-card border-t border-border/40 py-12 mt-24">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <span className="font-headline font-bold text-2xl tracking-tighter">NEXUS COGITANS</span>
            <p className="text-sm text-muted-foreground mt-2">Built for the digital flâneur.</p>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-accent">Twitter / X</Link>
            <Link href="#" className="hover:text-accent">Archive</Link>
            <Link href="#" className="hover:text-accent">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
// git
