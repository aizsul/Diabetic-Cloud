import { ReactNode } from "react";
import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/use-auth";
import { Home, Settings, History, Activity, LogOut, Loader2, Droplet } from "lucide-react";
import { Link, useLocation } from "wouter";

export function AppLayout({ children }: { children: ReactNode }) {
  const { user, logout, isLoggingOut } = useAuth();
  const [location] = useLocation();

  const navItems = [
    { title: "Dashboard", url: "/", icon: Home },
    { title: "History Logs", url: "/history", icon: History },
    { title: "Calculations", url: "/settings", icon: Settings },
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background selection:bg-primary/20">
        <Sidebar className="border-r border-border/50 bg-card/50 backdrop-blur-xl">
          <SidebarContent>
            <SidebarGroup>
              <div className="flex items-center gap-3 px-4 py-6 mb-2">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(0,255,255,0.15)]">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold font-display text-foreground tracking-tight">Gluco<span className="text-primary">Sync</span></h1>
                  <p className="text-xs text-muted-foreground">Management Portal</p>
                </div>
              </div>
              
              <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Menu</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        isActive={location === item.url}
                        className="rounded-xl mx-2 my-0.5 transition-all duration-200 hover:bg-white/5 active:scale-[0.98] data-[active=true]:bg-primary/10 data-[active=true]:text-primary data-[active=true]:font-medium"
                      >
                        <Link href={item.url} className="flex items-center gap-3">
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <div className="mt-auto p-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  {user?.profileImageUrl ? (
                    <img src={user.profileImageUrl} alt="Profile" className="w-10 h-10 rounded-full border border-white/10" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                      {user?.firstName?.[0] || user?.email?.[0] || "?"}
                    </div>
                  )}
                  <div className="overflow-hidden">
                    <p className="text-sm font-medium truncate">{user?.firstName} {user?.lastName}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => logout()}
                  disabled={isLoggingOut}
                  className="flex items-center justify-center gap-2 w-full py-2 px-3 mt-2 text-sm text-destructive hover:bg-destructive/10 rounded-lg transition-colors border border-transparent hover:border-destructive/20"
                >
                  {isLoggingOut ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogOut className="w-4 h-4" />}
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </SidebarContent>
        </Sidebar>
        
        <main className="flex-1 flex flex-col min-w-0 overflow-auto">
          <div className="flex-1 p-4 md:p-8 lg:p-10 max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
