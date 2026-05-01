import { ReactNode } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Microscope, 
  Settings, 
  HelpCircle, 
  Plus,
  Bell,
  Search,
  ChevronRight,
  User,
  Activity,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../lib/utils';

export function Sidebar() {
  const navItems = [
    { icon: LayoutDashboard, label: 'Панель', path: '/' },
    { icon: Users, label: 'Пациенты', path: '/patients' },
    { icon: Microscope, label: 'Исследования', path: '/research' },
  ];

  return (
    <div className="flex h-full w-[280px] flex-col bg-primary-container p-4 text-on-primary-container">
      <div className="mb-10 flex items-center gap-3 px-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary shadow-lg shadow-secondary/20">
          <Activity className="h-6 w-6 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-bold tracking-tight text-white">OCA AI</span>
          <span className="text-[10px] uppercase tracking-widest opacity-60">Ортопедический Помощник</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition-all duration-200 hover:bg-white/5",
              isActive ? "bg-white/10 text-white" : "text-white/60"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
            {item.label === 'Панель' && <div className="ml-auto h-2 w-2 rounded-full bg-secondary" />}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-1 border-t border-white/10 pt-4">
        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 font-medium text-white/60 hover:bg-white/5">
          <Settings className="h-5 w-5" />
          <span>Настройки</span>
        </button>
        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 font-medium text-white/60 hover:bg-white/5">
          <HelpCircle className="h-5 w-5" />
          <span>Поддержка</span>
        </button>
      </div>
    </div>
  );
}

export function TopBar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-surface-container-high bg-surface px-8">
      <div className="flex items-center gap-4">
        <div className="relative flex w-[400px] items-center">
          <Search className="absolute left-3 h-4 w-4 text-on-surface-variant/40" />
          <input 
            type="text" 
            placeholder="Поиск пациентов, протоколов или исследований..."
            className="w-full rounded-full border border-surface-container-high bg-surface-container-low py-2 pl-10 pr-4 font-body-md transition-all focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary/20"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface-container">
          <Bell className="h-5 w-5 text-on-surface-variant" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-error" />
        </button>
        
        <div className="h-8 w-px bg-surface-container-high" />
        
        <div className="flex items-center gap-3 rounded-full bg-surface-container-low p-1 pl-3 pr-2">
          <div className="flex flex-col items-end">
            <span className="font-body-md font-semibold">Доктор Тест</span>
            <span className="text-[10px] uppercase font-bold text-secondary">Хирург</span>
          </div>
          <div className="h-8 w-8 rounded-full bg-surface-container-highest flex items-center justify-center">
            <User className="h-5 w-5 text-on-surface-variant" />
          </div>
        </div>
      </div>
    </header>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen w-full bg-surface overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto bg-surface-container-low/30">
          {children}
        </main>
      </div>
    </div>
  );
}
