import {
  LayoutDashboard, BookOpen, Users, GraduationCap, BarChart3,
  User, Settings, LogOut, Brain, Route, StickyNote,
  Mic, Code2, Video, Eye, Gamepad2, Briefcase, UsersRound
} from 'lucide-react';
import { NavLink } from '@/components/NavLink';
import { useAuth } from '@/hooks/useAuth';
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarFooter, SidebarHeader, useSidebar,
} from '@/components/ui/sidebar';
import { useNavigate } from 'react-router-dom';

const studentNav = [
  { title: 'Dashboard', url: '/student-dashboard', icon: LayoutDashboard },
  { title: 'My Courses', url: '/courses', icon: BookOpen },
  { title: 'Video Library', url: '/video-library', icon: Video },
  { title: 'AI Tutor', url: '/ai-interview', icon: Brain },
  { title: 'Coding Lab', url: '/coding-lab', icon: Code2 },
  { title: 'Concept Visualizer', url: '/concept-visualizer', icon: Eye },
  { title: 'Games', url: '/games', icon: Gamepad2 },
  { title: 'Notes', url: '/notes', icon: StickyNote },
  { title: 'Teacher Batches', url: '/batches', icon: UsersRound },
  { title: 'Portfolio', url: '/portfolio', icon: Briefcase },
  { title: 'Learning Path', url: '/learning-path', icon: Route },
  { title: 'Analytics', url: '/analytics', icon: BarChart3 },
  { title: 'Profile', url: '/profile', icon: User },
];

const teacherNav = [
  { title: 'Dashboard', url: '/teacher-dashboard', icon: LayoutDashboard },
  { title: 'My Courses', url: '/courses', icon: BookOpen },
  { title: 'Students', url: '/students', icon: Users },
  { title: 'My Batches', url: '/batches', icon: UsersRound },
  { title: 'Video Library', url: '/video-library', icon: Video },
  { title: 'Analytics', url: '/analytics', icon: BarChart3 },
  { title: 'Profile', url: '/profile', icon: User },
];

const adminNav = [
  { title: 'Dashboard', url: '/admin-dashboard', icon: LayoutDashboard },
  { title: 'Students', url: '/students', icon: GraduationCap },
  { title: 'Teachers', url: '/teachers', icon: Users },
  { title: 'Courses', url: '/courses', icon: BookOpen },
  { title: 'Analytics', url: '/analytics', icon: BarChart3 },
  { title: 'Settings', url: '/profile', icon: Settings },
];

export function AppSidebar() {
  const { userRole, logout } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';
  const navigate = useNavigate();

  const navItems = userRole === 'admin' ? adminNav : userRole === 'teacher' ? teacherNav : studentNav;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0 glow">
            <Brain className="w-5 h-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div>
              <span className="font-display font-bold text-lg text-sidebar-foreground">VidhyaAI</span>
              <p className="text-[10px] text-sidebar-foreground/50 -mt-0.5">Learn Smarter</p>
            </div>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent className="py-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/40 text-[10px] uppercase tracking-widest">{!collapsed && 'Menu'}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end
                      className="hover:bg-sidebar-accent/50 transition-all duration-200 rounded-xl mx-1"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-semibold">
                      <item.icon className="mr-2.5 h-4 w-4 flex-shrink-0" />
                      {!collapsed && <span className="text-sm">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-3 border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={async () => { await logout(); navigate('/login'); }}
              className="hover:bg-destructive/10 text-sidebar-foreground/60 hover:text-destructive transition-all rounded-xl mx-1">
              <LogOut className="mr-2 h-4 w-4" />
              {!collapsed && <span className="text-sm">Logout</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
