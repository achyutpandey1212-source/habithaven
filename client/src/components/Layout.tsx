import { Link, useLocation } from "wouter";
import { LayoutDashboard, Calendar, Settings, User, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { StickyNotes } from "./StickyNotes";
import cloudChar from "@assets/generated_images/a_cute_kawaii_cloud_character.png";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: TrendingUp, label: "Growth", href: "/growth" },
    { icon: User, label: "Profile", href: "/profile" },
    { icon: Settings, label: "Settings", href: "/settings" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 w-full border-b border-white/50 bg-white/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={cloudChar} alt="Logo" className="w-10 h-10 object-contain hover:rotate-12 transition-transform duration-300" />
            <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Habit Haven
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-1 bg-white/60 p-1.5 rounded-full border border-white/60 shadow-sm">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <div className={cn(
                    "px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer",
                    isActive 
                      ? "bg-primary text-primary-foreground shadow-sm" 
                      : "text-muted-foreground hover:bg-white/80 hover:text-foreground"
                  )}>
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </nav>

          <div className="w-10">
            {/* Avatar placeholder */}
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-secondary to-primary p-0.5 cursor-pointer hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white rounded-full overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 pb-24">
        {children}
      </main>

      <StickyNotes />
    </div>
  );
}
