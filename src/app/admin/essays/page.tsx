
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MOCK_NOTES } from "@/lib/mock-data";
import { FileText, Plus, Edit3 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminEssays() {
  const essays = MOCK_NOTES.filter(n => n.type === 'essay');

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline font-bold">Essays</h1>
          <p className="text-muted-foreground">Manage your long-form philosophical explorations.</p>
        </div>
        <Link href="/admin/editor/new?type=essay">
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
            <Plus className="h-4 w-4" /> New Essay
          </Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {essays.map((essay) => (
          <Card key={essay.id} className="bg-card border-white/5 hover:bg-white/5 transition-all">
            <CardContent className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-primary/20">
                  <FileText className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-headline font-bold text-lg">{essay.title}</h3>
                  <p className="text-sm text-muted-foreground">{essay.createdAt} • {essay.status}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/admin/editor/${essay.id}`}>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Edit3 className="h-4 w-4" /> Edit
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// git
