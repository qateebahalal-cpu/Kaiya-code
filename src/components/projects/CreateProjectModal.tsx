import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FolderPlus, Type, AlignLeft, Palette } from 'lucide-react';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => void;
}

const colorOptions = [
  { name: 'Amber', hex: '#f59e0b' },
  { name: 'Emerald', hex: '#10b981' },
  { name: 'Blue', hex: '#3b82f6' },
  { name: 'Purple', hex: '#8b5cf6' },
  { name: 'Rose', hex: '#f43f5e' },
  { name: 'Orange', hex: '#f97316' },
];

export function CreateProjectModal({ isOpen, onClose, onCreated }: CreateProjectModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('#f59e0b');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, color }),
      });
      if (response.ok) {
        onCreated();
        onClose();
        setName('');
        setDescription('');
      }
    } catch (error) {
      console.error('Failed to create project:', error);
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
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative w-full max-w-xl rounded-[2.5rem] border border-zinc-800 bg-zinc-900 p-8 shadow-2xl"
      >
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/10 rounded-2xl">
               <FolderPlus className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-zinc-100 font-sans tracking-tight">إنشاء مشروع جديد</h2>
              <p className="text-xs text-zinc-500 font-sans mt-0.5">نظم مهامك تحت مظلة واحدة ذكية</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-xl p-2 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-sans ml-1">
              <Type className="w-3 h-3" />
              اسم المشروع
            </label>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: تطبيق الجوال الجديد"
              className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-4 text-zinc-100 placeholder-zinc-600 outline-none transition-all focus:border-amber-500/50 focus:ring-4 focus:ring-amber-500/5 font-sans"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-sans ml-1">
              <AlignLeft className="w-3 h-3" />
              الوصف (اختياري)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="ما هو الهدف الرئيسي من هذا المشروع؟"
              className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-4 text-zinc-100 placeholder-zinc-600 outline-none transition-all focus:border-amber-500/50 font-sans min-h-[100px] resize-none"
            />
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-sans ml-1">
              <Palette className="w-3 h-3" />
              لون المشروع المفضل
            </label>
            <div className="grid grid-cols-6 gap-3">
              {colorOptions.map((opt) => (
                <button
                  key={opt.hex}
                  type="button"
                  onClick={() => setColor(opt.hex)}
                  className={`h-12 w-full rounded-xl transition-all relative ${
                    color === opt.hex ? 'ring-2 ring-white ring-offset-4 ring-offset-zinc-900 scale-90' : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: opt.hex }}
                >
                  {color === opt.hex && (
                     <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-1.5 w-1.5 bg-white rounded-full" />
                     </div>
                  )}
                </button>
              ))}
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
              disabled={!name.trim() || isSubmitting}
              className="flex-1 rounded-2xl bg-amber-500 px-6 py-4 text-sm font-bold text-black shadow-xl shadow-amber-500/20 hover:bg-amber-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 font-sans"
            >
              {isSubmitting ? 'جاري الإنشاء...' : 'بدء المشروع'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
