import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Award,
  Package,
  CalendarDays,
  Cylinder,
  BookOpen,
  ShieldAlert,
  Waves,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', label: '数据概览', icon: LayoutDashboard },
  { path: '/members', label: '会员档案', icon: Users },
  { path: '/certifications', label: '资质认证', icon: Award },
  { path: '/equipment', label: '装备库存', icon: Package },
  { path: '/trips', label: '行程报名', icon: CalendarDays },
  { path: '/filling', label: '气瓶充装', icon: Cylinder },
  { path: '/divelogs', label: '潜水日志', icon: BookOpen },
  { path: '/safety', label: '安全管理', icon: ShieldAlert },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-deepBlue via-deepBlue/95 to-deepBlue flex flex-col border-r border-white/10">
      <div className="h-20 flex items-center px-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-oceanBlue to-coralOrange flex items-center justify-center shadow-lg shadow-coralOrange/20">
            <Waves className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-white font-serif font-bold text-lg">深蓝潜水</h1>
            <p className="text-white/50 text-xs">Deep Blue Club</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.path);

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                'group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden',
                isActive
                  ? 'bg-gradient-to-r from-oceanBlue to-oceanBlue/60 text-white shadow-lg shadow-oceanBlue/30'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              )}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-coralOrange rounded-r-full" />
              )}
              <Icon
                className={cn(
                  'w-5 h-5 transition-transform duration-300',
                  isActive ? 'text-coralOrange' : 'group-hover:scale-110'
                )}
              />
              <span className="font-medium text-sm">{item.label}</span>
              {isActive && (
                <span className="ml-auto w-2 h-2 rounded-full bg-coralOrange animate-pulse" />
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 mx-3 mb-4 rounded-xl bg-gradient-to-br from-oceanBlue/30 to-coralOrange/20 border border-white/10">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-coralOrange/20 flex items-center justify-center flex-shrink-0">
            <ShieldAlert className="w-4 h-4 text-coralOrange" />
          </div>
          <div>
            <p className="text-white text-xs font-medium">安全提醒</p>
            <p className="text-white/60 text-xs mt-1 leading-relaxed">
              潜水前请检查装备，遵守潜伴制度
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
