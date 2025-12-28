import {
  Users,
  LayoutDashboard,
  Phone,
  CalendarDays,
  FileText,
  CloudLightning,
  Star,
  Settings,
  Menu,
  X
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Phone, label: "AI Receptionist", href: "/receptionist" },
  { icon: Users, label: "Leads Pipeline", href: "/leads" },
  { icon: CalendarDays, label: "Schedule", href: "/schedule" },
  { icon: FileText, label: "Quotes", href: "/quotes" },
  { icon: CloudLightning, label: "Storm Intel", href: "/storm" },
  { icon: Star, label: "Reputation", href: "/reviews" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const NavContent = () => (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-2xl font-display font-bold flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center text-primary-foreground">
            R
          </div>
          ROOFER<span className="text-primary">OS</span>
        </h1>
        <p className="text-xs text-sidebar-foreground/60 mt-1 uppercase tracking-wider font-semibold">
          AI Operating System
        </p>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all cursor-pointer font-medium text-sm",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
                onClick={() => setIsMobileOpen(false)}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-primary-foreground" : "text-sidebar-foreground/60")} />
                {item.label}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 p-3 bg-sidebar-accent/50 rounded-lg">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center text-white font-bold font-display">
            AP
          </div>
          <div>
            <p className="text-sm font-semibold">Apex Roofing</p>
            <p className="text-xs text-sidebar-foreground/60">Pro Plan</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 fixed h-full z-30">
        <NavContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetContent side="left" className="p-0 w-64 border-r-0 bg-sidebar">
          <NavContent />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <header className="md:hidden h-16 border-b bg-sidebar flex items-center justify-between px-4 sticky top-0 z-20">
          <h1 className="text-xl font-display font-bold text-sidebar-foreground flex items-center gap-2">
            <span className="text-primary">R</span> ROOFER OS
          </h1>
          <Button variant="ghost" size="icon" onClick={() => setIsMobileOpen(true)} className="text-sidebar-foreground">
            <Menu className="w-6 h-6" />
          </Button>
        </header>
        
        <div className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
