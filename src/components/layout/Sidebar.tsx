import { Home, Folder, Settings, CheckCircle2, LayoutDashboard, TrendingUp, BrainCircuit, Database, Users, FileCode } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navigationItems = [
  { name: 'لوحة التحكم', href: '/', icon: LayoutDashboard },
  { name: 'الإنتاجية', href: '/productivity', icon: TrendingUp },
  { name: 'المحرر الذكي', href: '/editor', icon: FileCode },
  { name: 'المشاريع', href: '/projects', icon: Folder },
  { name: 'المجتمع', href: '/community', icon: Users },
  { name: 'النمذجة', href: '/modeler', icon: Database },
  { name: 'المختبرات', href: '/labs', icon: BrainCircuit },
  { name: 'الإعدادات', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <aside className="flex w-full h-full flex-col border-l border-zinc-800 bg-zinc-900/50 lg:bg-transparent backdrop-blur-xl lg:backdrop-blur-none">
      <div className="flex h-16 items-center gap-3 border-b border-zinc-800 px-6">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center">
          <CheckCircle2 className="text-white w-5 h-5" />
        </div>
        <span className="text-lg font-bold text-white font-sans tracking-tight">مهامي الذكية</span>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigationItems.map((item) => {
          const isActive = currentPath === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 font-sans ${
                isActive
                  ? 'bg-amber-500/10 text-amber-400 shadow-sm ring-1 ring-amber-500/20'
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-amber-400' : 'text-zinc-500'}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-zinc-800">
        <div className="rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 p-4 border border-zinc-700/50">
          <p className="text-xs text-zinc-400 font-sans mb-2">استخدم الذكاء الاصطناعي</p>
          <p className="text-[10px] text-zinc-500 font-sans mb-3 leading-relaxed">احصل على اقتراحات ذكية لترتيب مهامك اليومية واكتشف طرقاً جديدة للإنتاجية.</p>
          <button className="w-full py-1.5 rounded-lg bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-wider border border-amber-500/20">جرب الآن</button>
        </div>
      </div>
    </aside>
  );
}
