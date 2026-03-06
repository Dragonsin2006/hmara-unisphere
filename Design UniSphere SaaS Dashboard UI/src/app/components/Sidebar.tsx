import {
  BookOpen,
  MessageCircle,
  ClipboardList,
  Users,
  Building,
  BarChart3,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { Link, useLocation } from 'react-router';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const MAIN_NAV = [
  { icon: BookOpen, label: 'Courses', path: '/app/courses' },
  { icon: MessageCircle, label: 'Chat', path: '/app/chat' },
  { icon: ClipboardList, label: 'Assignments', path: '/app/assignments' },
  { icon: Users, label: 'Groups', path: '/app/groups' },
  { icon: Building, label: 'Portal', path: '/app/portal' },
  { icon: BarChart3, label: 'Analytics', path: '/app/analytics' },
];

const BOTTOM_NAV = [
  { icon: User, label: 'Profile', path: '/app/profile' },
  { icon: Settings, label: 'Settings', path: '/app/settings' },
];

const DASHBOARD_VIEWS = [
  { icon: GraduationCap, label: 'Student View', path: '/app/dashboard' },
  { icon: BookOpen, label: 'Teacher View', path: '/app/teacher' },
  { icon: ShieldCheck, label: 'Admin View', path: '/app/admin' },
];

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/app/dashboard') {
      return location.pathname === '/app/dashboard' || location.pathname === '/app' || location.pathname === '/app/';
    }
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <aside
      className={`fixed left-0 top-16 bottom-0 bg-card border-r border-border transition-all duration-300 z-40 hidden md:flex flex-col ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors z-10"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {/* Dashboard Views */}
        <div className="mb-2">
          {!collapsed && (
            <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Dashboard
            </p>
          )}
          {DASHBOARD_VIEWS.map(item => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                title={collapsed ? item.label : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all mb-0.5 ${
                  active
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-foreground hover:bg-secondary'
                } ${collapsed ? 'justify-center' : ''}`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="text-sm">{item.label}</span>}
              </Link>
            );
          })}
        </div>

        {!collapsed && <div className="h-px bg-border mx-2 my-3" />}
        {collapsed && <div className="h-px bg-border mx-2 my-2" />}

        {/* Main Pages */}
        <div>
          {!collapsed && (
            <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Pages
            </p>
          )}
          {MAIN_NAV.map(item => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                title={collapsed ? item.label : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all mb-0.5 ${
                  active
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-foreground hover:bg-secondary'
                } ${collapsed ? 'justify-center' : ''}`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="text-sm">{item.label}</span>}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom Navigation */}
      <div className="px-3 py-4 border-t border-border space-y-0.5">
        {BOTTOM_NAV.map(item => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                active
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-foreground hover:bg-secondary'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="text-sm">{item.label}</span>}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}