import { Bell, User, Search, LogOut, Menu } from 'lucide-react';

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-zinc-800 bg-zinc-900/50 px-4 lg:px-6 backdrop-blur-xl">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 bg-zinc-800 rounded-xl text-zinc-400 hover:text-amber-400 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative w-full max-w-md group hidden sm:block">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 transition-colors group-focus-within:text-amber-400" />
          <input 
            type="text" 
            placeholder="البحث في المهام..." 
            className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-xl py-2 pr-10 pl-4 text-sm text-zinc-200 outline-none focus:border-amber-500/30 focus:ring-2 focus:ring-amber-500/10 transition-all font-sans"
          />
        </div>
      </div>
      <div className="flex items-center gap-3 lg:gap-4">
        <button className="relative rounded-full bg-zinc-800/50 p-2 text-zinc-400 hover:text-zinc-200 transition-all hover:bg-zinc-800 border border-zinc-700/50">
          <Bell className="w-4 h-4" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-amber-500 rounded-full border-2 border-zinc-900"></span>
        </button>
        <div className="h-8 w-px bg-zinc-800 mx-1 lg:mx-2"></div>
        <div className="flex items-center gap-2 lg:gap-3 lg:pr-2 group cursor-pointer">
          <div className="text-left hidden md:block">
            <p className="text-xs font-semibold text-zinc-200 font-sans">علي قتيبة</p>
            <p className="text-[10px] text-zinc-500 font-sans">مطور تطبيقات</p>
          </div>
          <div className="h-8 w-8 lg:h-9 lg:w-9 rounded-xl bg-zinc-800 border border-zinc-700/50 flex items-center justify-center group-hover:border-amber-500/30 transition-all">
            <User className="w-4 h-4 lg:w-5 h-5 text-zinc-400 group-hover:text-amber-400" />
          </div>
        </div>
      </div>
    </header>
  );
}
