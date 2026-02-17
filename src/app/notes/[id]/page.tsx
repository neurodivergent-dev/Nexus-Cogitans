
import { MOCK_NOTES } from "@/lib/mock-data";
import { Navigation } from "@/components/Navigation";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, Share2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default async function NoteViewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const note = MOCK_NOTES.find(n => n.id === id);

  if (!note) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-headline font-bold">Thought not found in this reality.</h2>
            <Link href="/">
              <button className="text-accent hover:underline">Return to the Nexus</button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto max-w-4xl px-4 py-24">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors mb-12">
          <ArrowLeft className="h-4 w-4" /> Back to Nexus
        </Link>

        <header className="space-y-6 mb-12">
          <div className="flex gap-2">
            {note.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="bg-primary/20 text-accent-foreground border-none px-3">
                {tag}
              </Badge>
            ))}
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-bold leading-tight tracking-tighter">
            {note.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{note.createdAt}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>5 min read</span>
            </div>
            <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2 cursor-pointer hover:text-accent transition-colors">
              <Share2 className="h-4 w-4" />
              <span>Share Reflection</span>
            </div>
          </div>
        </header>

        <div className="relative aspect-[21/9] w-full mb-16 rounded-2xl overflow-hidden border border-white/5">
          <Image 
            src={`https://picsum.photos/seed/${note.id}/1200/600`}
            alt={note.title}
            fill
            className="object-cover"
          />
        </div>

        <article className="prose prose-invert prose-lg max-w-none">
          <div className="space-y-8 text-foreground/90 font-light leading-relaxed text-xl">
            {note.content.split('\n').map((para, i) => (
              para.trim() ? <p key={i}>{para}</p> : <br key={i} />
            ))}
          </div>
        </article>

        <Separator className="my-24 bg-white/5" />

        <section className="bg-card rounded-2xl p-8 border border-white/5 text-center">
          <h3 className="font-headline font-bold text-2xl mb-4">Continue the Exploration</h3>
          <p className="text-muted-foreground mb-8">This repository contains further inquiries into similar frameworks.</p>
          <div className="flex justify-center gap-4">
            <Link href="/essays">
              <button className="px-6 py-2 rounded-full border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all">More Essays</button>
            </Link>
            <Link href="/poems">
              <button className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all">Poetry Archive</button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

// git
