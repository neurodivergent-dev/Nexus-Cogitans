
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_NOTES } from "@/lib/mock-data";
import { FileText, Feather, Eye, MessageSquare, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  const essaysCount = MOCK_NOTES.filter(n => n.type === 'essay').length;
  const poemsCount = MOCK_NOTES.filter(n => n.type === 'poem').length;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline font-bold">Workspace</h1>
          <p className="text-muted-foreground">Manage your philosophical digital output.</p>
        </div>
        <Link href="/admin/editor/new">
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
            <Plus className="h-4 w-4" />
            Create New
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-white/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Essays</CardTitle>
            <FileText className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{essaysCount}</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-white/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Poems</CardTitle>
            <Feather className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{poemsCount}</div>
            <p className="text-xs text-muted-foreground">Stable output</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-white/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Reads</CardTitle>
            <Eye className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12.4k</div>
            <p className="text-xs text-muted-foreground">+18% growth</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-white/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Engagement</CardTitle>
            <MessageSquare className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">482</div>
            <p className="text-xs text-muted-foreground">New discussions</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-white/5">
        <CardHeader>
          <CardTitle className="font-headline">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {MOCK_NOTES.map((note) => (
              <div key={note.id} className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded bg-primary/20">
                    {note.type === 'essay' ? <FileText className="h-5 w-5 text-accent" /> : <Feather className="h-5 w-5 text-accent" />}
                  </div>
                  <div>
                    <h4 className="font-medium group-hover:text-accent transition-colors">{note.title}</h4>
                    <p className="text-xs text-muted-foreground">{note.createdAt} — <span className="capitalize">{note.status}</span></p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link href={`/admin/editor/${note.id}`}>
                    <Button variant="ghost" size="sm" className="hover:bg-accent/20">Edit</Button>
                  </Link>
                  <Link href={`/notes/${note.id}`}>
                    <Button variant="ghost" size="sm" className="hover:bg-accent/20">View</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// git
