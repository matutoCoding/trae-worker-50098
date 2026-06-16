import {
  Bell,
  Search,
  ChevronDown,
  UserCircle2,
  Settings,
  LogOut,
} from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 flex items-center justify-between px-8 sticky top-0 z-30">
      <div className="flex items-center gap-6 flex-1 max-w-2xl">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="搜索会员、装备、行程..."
            className="w-full h-11 pl-12 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-oceanBlue/50 focus:ring-4 focus:ring-oceanBlue/10 transition-all placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-lightBlue to-oceanBlue/10">
          <span className="w-2 h-2 rounded-full bg-success-500 animate-pulse" />
          <span className="text-sm font-medium text-deepBlue">系统正常</span>
        </div>

        <button className="relative w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center hover:bg-slate-100 hover:border-oceanBlue/30 transition-all group">
          <Bell className="w-5 h-5 text-slate-500 group-hover:text-oceanBlue transition-colors" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-coralOrange rounded-full">
            <span className="absolute inset-0 bg-coralOrange rounded-full animate-ping opacity-75" />
          </span>
        </button>

        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-3 pl-2 pr-4 py-2 rounded-xl hover:bg-slate-50 transition-all"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-oceanBlue to-deepBlue flex items-center justify-center">
              <UserCircle2 className="w-5 h-5 text-white" />
            </div>
            <div className="text-left hidden md:block">
              <p className="text-sm font-semibold text-deepBlue">张教练</p>
              <p className="text-xs text-slate-400">超级管理员</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 py-2 z-50 animate-[slide-down_0.2s_ease-out]">
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                <UserCircle2 className="w-4 h-4 text-oceanBlue" />
                个人资料
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                <Settings className="w-4 h-4 text-oceanBlue" />
                系统设置
              </button>
              <div className="my-2 border-t border-slate-100" />
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-error-500 hover:bg-error-50 transition-colors">
                <LogOut className="w-4 h-4" />
                退出登录
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
