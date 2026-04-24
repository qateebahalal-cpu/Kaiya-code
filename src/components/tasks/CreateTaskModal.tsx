import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Calendar, Flag, Hash } from 'lucide-react';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export function CreateTaskModal({ isOpen, onClose, onCreated }: CreateTaskModalProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          priority,
          dueDate: dueDate || null,
        }),
      });
      if (response.ok) {
        setTitle('');
        setPriority('medium');
        setDueDate('');
        onCreated();
        onClose();
      }
    } catch (error) {
      console.error('Failed to create task:', error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-md" 
        onClick={onClose} 
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg rounded-3xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl shadow-amber-500/5 ring-1 ring-zinc-800"
      >
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 rounded-xl">
               <Sparkles className="w-5 h-5 text-amber-500" />
            </div>
            <h2 className="text-xl font-bold text-zinc-100 font-sans tracking-tight">إضافة مهمة جديدة</h2>
          </div>
          <button onClick={onClose} className="rounded-xl p-2 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300 transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-widest font-sans ml-1">
              <Hash className="w-3 h-3" />
              عنوان المهمة
            </label>
            <input
              autoFocus
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="ماذا تريد أن تنجز اليوم؟"
              className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-4 text-zinc-100 placeholder-zinc-600 outline-none transition-all focus:border-amber-500/50 focus:ring-4 focus:ring-amber-500/5 font-sans text-base"
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-widest font-sans ml-1">
                <Flag className="w-3 h-3" />
                الأولوية
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full appearance-none rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-4 text-zinc-200 outline-none transition-all focus:border-amber-500/50 cursor-pointer font-sans text-sm"
              >
                <option value="low">منخفضة 🟢</option>
                <option value="medium">متوسطة 🟡</option>
                <option value="high">عالية 🟠</option>
                <option value="urgent">عاجلة 🔴</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-widest font-sans ml-1">
                <Calendar className="w-3 h-3" />
                تاريخ الاستحقاق
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-4 text-zinc-200 outline-none transition-all focus:border-amber-500/50 font-sans text-sm"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-2xl border border-zinc-800 px-6 py-4 text-sm font-bold text-zinc-400 hover:bg-zinc-800 transition-all font-sans"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={!title.trim() || isSubmitting}
              className="flex-1 rounded-2xl bg-amber-500 px-6 py-4 text-sm font-bold text-black shadow-xl shadow-amber-500/20 hover:bg-amber-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 font-sans"
            >
              {isSubmitting ? 'جاري الحفظ...' : 'حفظ المهمة'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
