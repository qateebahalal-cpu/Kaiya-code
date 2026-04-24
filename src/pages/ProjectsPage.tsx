import React, { useState, useEffect } from 'react';
import { ProjectCard } from '../components/projects/ProjectCard';
import { CreateProjectModal } from '../components/projects/CreateProjectModal';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { EmptyState } from '../components/common/EmptyState';
import { Plus, Search, FolderKanban, Sparkles, LayoutGrid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/projects');
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-500 mb-2">
            <FolderKanban className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] font-sans">إدارة المحافظ</span>
          </div>
          <h1 className="text-4xl font-black text-zinc-100 font-sans tracking-tight">المشاريع</h1>
          <p className="text-zinc-500 font-sans text-sm">لديك {projects.length} مشاريع نشطة. النجاح يبدأ بتنظيم ذكي.</p>
        </div>
        
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-2xl bg-amber-500 px-6 py-3.5 text-sm font-black text-black shadow-xl shadow-amber-500/20 hover:bg-amber-400 transition-all active:scale-95 group font-sans"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
          بدء مشروع جديد
        </button>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <div className="relative w-full sm:w-96 group">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 transition-colors group-focus-within:text-amber-500" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="بحث في المشاريع..." 
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl py-3 pr-11 pl-4 text-sm text-zinc-200 outline-none focus:border-amber-500/30 transition-all font-sans"
          />
        </div>
        
        <div className="flex items-center gap-2 p-1.5 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <button className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-xl text-zinc-500 hover:text-zinc-200 transition-colors">
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
             <LoadingSpinner />
          </motion.div>
        ) : filteredProjects.length === 0 ? (
          <motion.div key="empty" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
             <EmptyState 
                title={searchQuery ? "لم نجد ما تبحث عنه" : "لا توجد مشاريع حتى الآن"}
                description={searchQuery ? "جرّب استخدام كلمات بحث مختلفة أو أنشئ مشروعاً جديداً." : "المشاريع تساعدك على تجميع المهام المتشابهة لتنظيم أكثر ذكاءً."}
                actionLabel={searchQuery ? "عرض الكل" : "بدء مشروعك الأول"}
                onAction={searchQuery ? () => setSearchQuery('') : () => setIsModalOpen(true)}
             />
          </motion.div>
        ) : (
          <motion.div 
            key="grid" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((p) => (
              <ProjectCard 
                key={p.id} 
                project={p} 
                onClick={() => console.log('Project clicked:', p.id)} 
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-16 p-8 rounded-[2.5rem] border border-amber-500/10 bg-gradient-to-br from-amber-500/5 to-transparent relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="space-y-2">
             <div className="flex items-center gap-2 text-amber-500">
               <Sparkles className="w-4 h-4" />
               <span className="text-[10px] font-bold uppercase tracking-widest font-sans">تحليل المشاريع المدعوم بالذكاء الاصطناعي</span>
             </div>
             <h3 className="text-xl font-bold text-zinc-100 font-sans">احصل على تنبؤات ذكية لمشاريعك</h3>
             <p className="text-sm text-zinc-500 font-sans max-w-xl leading-relaxed">
               لومينا تحلل تقدم مشاريعك وتقدم لك نصائح ذكية لتجاوز التحديات المتوقعة وتحقيق أهدافك في الوقت المحدد.
             </p>
           </div>
           <button className="whitespace-nowrap px-8 py-3.5 rounded-2xl bg-zinc-100 text-black text-sm font-bold shadow-xl hover:scale-105 transition-all active:scale-95 font-sans">تفعيل التحليل الذكي</button>
        </div>
      </div>

      <CreateProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onCreated={fetchProjects} 
      />
    </div>
  );
}
