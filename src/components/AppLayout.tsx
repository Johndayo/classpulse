import { ReactNode } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ClipboardPlus,
  BarChart3,
  User,
  FileText,
  GraduationCap,
} from "lucide-react";
import logo from "@/assets/classpulse-logo.png";
import { schoolInfo } from "@/data/mockData";

const teacherNav = [
  { title: "Class Dashboard", url: "/teacher/dashboard", icon: LayoutDashboard },
  { title: "Student List", url: "/teacher/students", icon: Users },
  { title: "Add Assessment", url: "/teacher/add-assessment", icon: ClipboardPlus },
  { title: "Analytics", url: "/teacher/analytics", icon: BarChart3 },
  { title: "Interventions", url: "/teacher/interventions", icon: FileText },
];

const parentNav = [
  { title: "My Child's Dashboard", url: "/parent/dashboard", icon: GraduationCap },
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
        <div className="p-4 flex items-center gap-3">
          {!collapsed && (
            <img src={logo} alt="ClassPulse" className="h-12 object-contain" />
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-md bg-sidebar-primary/20 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-sidebar-primary" />
            </div>
          )}
        </div>

        {!collapsed && (
          <div className="px-4 pb-4 border-b border-sidebar-border mb-2">
            <p className="text-xs text-sidebar-foreground/60">{schoolInfo.name}</p>
            <p className="text-xs text-sidebar-primary font-medium mt-0.5">
              {schoolInfo.session}
            </p>
            <p className="text-xs text-sidebar-foreground/80 mt-0.5">
              {schoolInfo.term} · {schoolInfo.className}
            </p>
          </div>
        )}

        <SidebarGroup>
          <SidebarGroupLabel>{isTeacher ? "Teacher Menu" : "Parent Menu"}</SidebarGroupLabel>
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
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center border-b bg-card px-4 gap-4 shrink-0">
            <SidebarTrigger />
            <div className="flex-1" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground hidden sm:block">{schoolInfo.classTeacher}</span>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
