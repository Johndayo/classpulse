import { ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { NavLink } from "@/components/NavLink";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ClipboardPlus,
  BarChart3,
  User,
  FileText,
  GraduationCap,
  PanelLeftClose,
  LogOut,
  CalendarCheck,
} from "lucide-react";
import logo from "@/assets/classpulse-logo.png";
import { schoolInfo } from "@/data/mockData";

const teacherNav = [
  { title: "Overview", url: "/teacher/dashboard", icon: LayoutDashboard },
  { title: "Students", url: "/teacher/students", icon: Users },
  { title: "New Assessment", url: "/teacher/add-assessment", icon: ClipboardPlus },
  { title: "Analytics", url: "/teacher/analytics", icon: BarChart3 },
  { title: "Interventions", url: "/teacher/interventions", icon: FileText },
  { title: "Attendance", url: "/teacher/attendance", icon: CalendarCheck },
];

const parentNav = [
  { title: "My Child", url: "/parent/dashboard", icon: GraduationCap },
];

function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const isTeacher = location.pathname.startsWith("/teacher");
  const isParent = location.pathname.startsWith("/parent");
  const navItems = isTeacher ? teacherNav : isParent ? parentNav : [];

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarHeader className="p-4 flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            {!collapsed && (
              <img src={logo} alt="ClassPulse" className="h-10 object-contain" />
            )}
            {collapsed && (
              <div className="w-8 h-8 rounded-md bg-sidebar-primary/20 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-sidebar-primary" />
              </div>
            )}
          </div>
          {!collapsed && (
            <SidebarTrigger className="text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 rounded-md p-1.5">
              <PanelLeftClose className="w-5 h-5" />
            </SidebarTrigger>
          )}
        </SidebarHeader>

        {!collapsed && (
          <div className="px-4 pb-4 border-b border-sidebar-border mb-2">
            <p className="text-[11px] font-medium text-sidebar-foreground/50 uppercase tracking-wider">School</p>
            <p className="text-xs text-sidebar-foreground/90 mt-0.5">{schoolInfo.name}</p>
            <p className="text-xs text-sidebar-primary font-semibold mt-1.5">
              {schoolInfo.session}
            </p>
            <p className="text-xs text-sidebar-foreground/70 mt-0.5">
              {schoolInfo.term} · {schoolInfo.className}
            </p>
          </div>
        )}

        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] uppercase tracking-widest">
            {isTeacher ? "Navigation" : "Menu"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="hover:bg-sidebar-accent/50"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

export default function AppLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center border-b bg-card px-4 gap-4 shrink-0">
            <SidebarTrigger />
            <div className="flex-1" />
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-4 h-4 text-primary" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-foreground leading-tight">{schoolInfo.classTeacher}</p>
                  <p className="text-[11px] text-muted-foreground leading-tight">Class Teacher</p>
                </div>
              </div>
              <button
                onClick={async () => { await supabase.auth.signOut(); navigate("/"); }}
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
