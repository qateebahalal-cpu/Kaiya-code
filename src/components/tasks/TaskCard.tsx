import React from 'react';
import { Calendar, Folder, Clock, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface TaskCardProps {
  task: {
    id: string;
    title: string;
    priority: string;
    status: string;
    dueDate: string | null;
    projectName?: string;
    estimatedMinutes?: number;
  };
  onUpdate: () => void;
}

const priorityConfig: any = {
  urgent: { label: 'عاجل', color: 'text-red-400 bg-red-500/10 border-red-500/20' },
  high: { label: 'عالية', color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' },
  medium: { label: 'متوسطة', color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' },
  low: { label: 'منخفضة', color: 'text-green-400 bg-green-500/10 border-green-500/20' },
};

export const TaskCard: React.FC<TaskCardProps> = ({ task, onUpdate }) => {
  const priority = priorityConfig[task.priority] || priorityConfig.medium;

  async function toggleStatus() {
    const nextStatus = task.status === 'completed' ? 'todo' : 'completed';
    await fetch(`/api/tasks/${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    });
    onUpdate();
  }

  return (
    <motion.div 
      layout
      className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 backdrop-blur-sm transition-all hover:border-zinc-700 hover:bg-zinc-900/60 shadow-sm hover:shadow-amber-500/5"
    >
      <div className="mb-4 flex items-start justify-between">
        <button
          onClick={toggleStatus}
          className={`transition-all active:scale-90 ${
            task.status === 'completed' ? 'text-green-500' : 'text-zinc-600 hover:text-zinc-400'
          }`}
        >
          {task.status === 'completed' ? (
            <CheckCircle2 className="w-6 h-6" />
          ) : (
            <Circle className="w-6 h-6" />
          )}
        </button>
        <div className="flex gap-2">
          <span className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${priority.color}`}>
            <AlertCircle className="w-3 h-3" />
            {priority.label}
          </span>
        </div>
      </div>
      
      <h3 className={`mb-4 text-sm font-bold transition-all font-sans leading-relaxed ${
        task.status === 'completed' ? 'text-zinc-500 line-through opacity-60' : 'text-zinc-100'
      }`}>
        {task.title}
      </h3>
      
      <div className="flex flex-wrap items-center gap-3 text-[10px] text-zinc-500 font-sans border-t border-zinc-800/50 pt-4">
        {task.projectName && (
          <div className="flex items-center gap-1.5 bg-zinc-800/50 px-2 py-1 rounded-md">
            <Folder className="w-3 h-3 text-amber-500/70" />
            <span>{task.projectName}</span>
          </div>
        )}
        {task.dueDate && (
          <div className="flex items-center gap-1.5 bg-zinc-800/50 px-2 py-1 rounded-md">
            <Calendar className="w-3 h-3 text-blue-500/70" />
            <span>{new Date(task.dueDate).toLocaleDateString('ar-SA')}</span>
          </div>
        )}
        {task.estimatedMinutes && (
          <div className="flex items-center gap-1.5 bg-zinc-800/50 px-2 py-1 rounded-md">
            <Clock className="w-3 h-3 text-purple-500/70" />
            <span>{task.estimatedMinutes} دقيقة</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
