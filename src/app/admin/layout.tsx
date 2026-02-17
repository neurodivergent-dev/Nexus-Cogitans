
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/AdminSidebar";
import { Navigation } from "@/components/Navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset className="bg-background">
        <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-white/5 sticky top-0 bg-background/50 backdrop-blur-md z-40">
          <SidebarTrigger className="-ml-1" />
          <div className="h-4 w-[1px] bg-white/10 mx-2" />
          <h2 className="text-sm font-headline font-semibold uppercase tracking-widest">Creator Portal</h2>
        </header>
        <div className="p-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

// git
