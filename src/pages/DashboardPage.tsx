import React, { useState, useEffect } from 'react';
import { TaskCard } from '../components/tasks/TaskCard';
import { CreateTaskModal } from '../components/tasks/CreateTaskModal';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { EmptyState } from '../components/common/EmptyState';
import { Plus, Filter, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function DashboardPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState('all');

  const fetchTasks = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/tasks?filter=${filter}`);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  const filterOptions = [
    { id: 'all', label: 'كافة المهام' },
    { id: 'today', label: 'مهام اليوم' },
    { id: 'high-priority', label: 'الأولوية القصوى' },
    { id: 'in-progress', label: 'قيد التنفيذ' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-500 mb-2">
            <Sparkles className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] font-sans">نظرة عامة على الإنتاجية</span>
          </div>
          <h1 className="text-4xl font-black text-zinc-100 font-sans tracking-tight">لوحة التحكم</h1>
          <p className="text-zinc-500 font-sans text-sm">لديك {tasks.length} مهام نشطة حالياً. لنبدأ الإنجاز!</p>
        </div>
        
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-2xl bg-amber-500 px-6 py-3.5 text-sm font-black text-black shadow-xl shadow-amber-500/20 hover:bg-amber-400 transition-all active:scale-95 group font-sans"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
          إضافة مهمة جديدة
        </button>
      </div>

      <div className="flex items-center gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <div className="flex items-center gap-2 text-zinc-500 px-2 py-1 border-l border-zinc-800 ml-2">
           <Filter className="w-4 h-4" />
           <span className="text-xs font-bold font-sans">تصفية:</span>
        </div>
        {filterOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setFilter(opt.id)}
            className={`whitespace-nowrap px-5 py-2 rounded-xl text-xs font-bold font-sans transition-all border ${
              filter === opt.id
                ? 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                : 'bg-zinc-900/50 text-zinc-500 border-zinc-800 hover:border-zinc-700 hover:text-zinc-300'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
             <LoadingSpinner />
          </motion.div>
        ) : tasks.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
             <EmptyState
                title="لا توجد مهام حالياً"
                description="كل شيء يبدو هادئاً هنا. هل تريد التخطيط لشيء جديد؟"
                actionLabel="إضافة مهمتك الأولى"
                onAction={() => setIsModalOpen(true)}
             />
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onUpdate={fetchTasks} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreated={fetchTasks}
      />
    </div>
  );
}
