
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Save, Send, Sparkles, Wand2, History, Type, Layout } from "lucide-react";
import { philosophicalConceptExpander } from "@/ai/flows/philosophical-concept-expander-flow";
import { poeticPromptGenerator } from "@/ai/flows/poetic-prompt-generator";
import { toast } from "@/hooks/use-toast";
import { MOCK_NOTES } from "@/lib/mock-data";

export default function EditorPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id ? (Array.isArray(params.id) ? params.id[0] : params.id) : null;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState<"essay" | "poem" | "note">("essay");
  
  // AI State
  const [aiInput, setAiInput] = useState("");
  const [aiResult, setAiResult] = useState<any>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    if (id && id !== "new") {
      const note = MOCK_NOTES.find(n => n.id === id);
      if (note) {
        setTitle(note.title);
        setContent(note.content);
        setType(note.type);
      }
    }
  }, [id]);

  const handleSave = () => {
    toast({
      title: "Draft Saved",
      description: `"${title || 'Untitled'}" has been updated in your repository.`,
    });
  };

  const handlePublish = () => {
    toast({
      title: "Published",
      description: `Your work is now public on Nexus Cogitans.`,
    });
    router.push("/admin");
  };

  const runAiExpansion = async () => {
    if (!aiInput) return;
    setIsAiLoading(true);
    try {
      if (type === 'poem') {
        const result = await poeticPromptGenerator({ themesOrKeywords: aiInput });
        setAiResult({ output: result.output });
      } else {
        const result = await philosophicalConceptExpander({ concept: aiInput });
        setAiResult(result);
      }
    } catch (error) {
      toast({ variant: "destructive", title: "AI Error", description: "Could not reach the neural oracle." });
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-10rem)] flex gap-6">
      {/* Editor Main */}
      <div className="flex-1 flex flex-col gap-4 bg-card rounded-xl border border-white/5 p-8 shadow-2xl">
        <div className="flex items-center justify-between gap-4">
          <Input 
            placeholder="Title of your thought..." 
            className="text-4xl font-headline font-bold bg-transparent border-none focus-visible:ring-0 p-0 h-auto placeholder:text-muted-foreground/30"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 border-white/10" onClick={handleSave}>
              <Save className="h-4 w-4" /> Save
            </Button>
            <Button className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90" onClick={handlePublish}>
              <Send className="h-4 w-4" /> Publish
            </Button>
          </div>
        </div>
        
        <div className="flex gap-2 mb-4">
          <Badge 
            variant={type === 'essay' ? 'default' : 'outline'} 
            className="cursor-pointer"
            onClick={() => setType('essay')}
          >Essay</Badge>
          <Badge 
            variant={type === 'poem' ? 'default' : 'outline'} 
            className="cursor-pointer"
            onClick={() => setType('poem')}
          >Poem</Badge>
          <Badge 
            variant={type === 'note' ? 'default' : 'outline'} 
            className="cursor-pointer"
            onClick={() => setType('note')}
          >Digital Note</Badge>
        </div>

        <Separator className="bg-white/5" />

        <Textarea 
          placeholder="Begin the exploration..." 
          className="flex-1 text-lg font-light leading-relaxed bg-transparent border-none focus-visible:ring-0 p-0 resize-none placeholder:text-muted-foreground/20"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      {/* AI Sidebar */}
      <div className="w-96 flex flex-col gap-4">
        <div className="bg-primary/10 rounded-xl border border-accent/20 p-6 flex flex-col gap-4 h-full overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded bg-accent text-accent-foreground">
              <Sparkles className="h-4 w-4" />
            </div>
            <h3 className="font-headline font-semibold text-accent">Neural Oracle</h3>
          </div>

          <div className="space-y-3">
            <label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Inspiration Source</label>
            <div className="relative">
              <Input 
                placeholder="Enter a concept..." 
                className="bg-white/5 border-white/10 pr-10"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && runAiExpansion()}
              />
              <button 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-accent hover:text-white transition-colors disabled:opacity-50"
                onClick={runAiExpansion}
                disabled={isAiLoading}
              >
                <Wand2 className={`h-4 w-4 ${isAiLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <ScrollArea className="flex-1 mt-4">
            {aiResult ? (
              <div className="space-y-6 animate-in fade-in duration-500">
                {aiResult.expandedText && (
                  <div>
                    <h4 className="text-xs font-bold text-accent mb-2 uppercase">Expansion</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed italic">{aiResult.expandedText}</p>
                  </div>
                )}
                {aiResult.output && (
                  <div>
                    <h4 className="text-xs font-bold text-accent mb-2 uppercase">Poetic Seed</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed italic">{aiResult.output}</p>
                  </div>
                )}
                {aiResult.alternativePerspectives && (
                  <div>
                    <h4 className="text-xs font-bold text-accent mb-2 uppercase">Alternative Frames</h4>
                    <ul className="space-y-2">
                      {aiResult.alternativePerspectives.map((p: string, i: number) => (
                        <li key={i} className="text-xs text-muted-foreground bg-white/5 p-2 rounded">{p}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {aiResult.creativePrompts && (
                  <div>
                    <h4 className="text-xs font-bold text-accent mb-2 uppercase">Writing Prompts</h4>
                    <ul className="space-y-2">
                      {aiResult.creativePrompts.map((p: string, i: number) => (
                        <li key={i} className="text-xs text-muted-foreground hover:text-white cursor-pointer transition-colors" onClick={() => setAiInput(p)}>{p}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full text-xs text-accent hover:bg-accent/10 mt-4"
                  onClick={() => {
                    const addition = aiResult.expandedText || aiResult.output || "";
                    setContent(prev => prev + "\n\n" + addition);
                  }}
                >
                  Append to Editor
                </Button>
              </div>
            ) : (
              <div className="h-48 flex flex-col items-center justify-center text-center opacity-30 grayscale">
                <History className="h-12 w-12 mb-4" />
                <p className="text-xs">Waiting for theoretical input...</p>
              </div>
            )}
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}

// git
