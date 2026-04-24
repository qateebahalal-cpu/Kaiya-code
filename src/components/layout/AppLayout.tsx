import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { AIPanel } from '../ai/AIPanel';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar on route change (for mobile)
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location]);

  return (
    <div className="flex h-screen overflow-hidden bg-black text-zinc-100 flex-row-reverse relative">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: 280 }}
              animate={{ x: 0 }}
              exit={{ x: 280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 lg:hidden w-72"
            >
              <Sidebar />
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="absolute left-[-50px] top-4 p-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex flex-1 flex-col overflow-hidden w-full">
        <div className="flex items-center lg:block">
          <Header onMenuClick={() => setIsSidebarOpen(true)} />
        </div>
        <main className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.05),transparent_40%)]">
          <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.4 }}
             className="h-full p-4 lg:p-6"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
      <div className="hidden md:flex">
        <AIPanel />
      </div>
    </div>
  );
}
