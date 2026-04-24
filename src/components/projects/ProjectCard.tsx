import React from 'react';
import { Folder, MoreVertical, Calendar, CheckSquare, Target } from 'lucide-react';
import { motion } from 'motion/react';

interface ProjectCardProps {
  project: {
    id: string;
    name: string;
    color: string;
    description?: string;
    taskCount?: number;
    completedCount?: number;
  };
  onClick: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const progress = project.taskCount ? Math.round((project.completedCount || 0) / project.taskCount * 100) : 0;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="group relative cursor-pointer rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur-sm transition-all hover:border-amber-500/30 hover:bg-zinc-900/60"
    >
      <div className="absolute top-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-500">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div 
          className="h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg"
          style={{ backgroundColor: `${project.color}15`, border: `1px solid ${project.color}30` }}
        >
          <Folder className="w-6 h-6" style={{ color: project.color }} />
        </div>
        <div className="text-left">
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-sans">نشط</span>
        </div>
      </div>

      <div className="space-y-1 mb-6">
        <h3 className="text-lg font-bold text-zinc-100 font-sans tracking-tight group-hover:text-amber-500 transition-colors">
          {project.name}
        </h3>
        <p className="text-xs text-zinc-500 font-sans line-clamp-2 leading-relaxed">
          {project.description || 'لا يوجد وصف متاح لهذا المشروع حالياً.'}
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between text-[10px] font-bold text-zinc-400 font-sans uppercase">
          <span>التقدم</span>
          <span style={{ color: project.color }}>{progress}%</span>
        </div>
        <div className="h-1.5 w-full bg-zinc-800/50 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full rounded-full"
            style={{ backgroundColor: project.color }}
          />
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-zinc-800/50 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-sans">
            <CheckSquare className="w-3.5 h-3.5" />
            <span>{project.completedCount || 0} مكتمل</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-sans">
            <Target className="w-3.5 h-3.5" />
            <span>{project.taskCount || 0} إجمالي</span>
          </div>
        </div>
        <div className="flex -space-x-2 space-x-reverse">
          <Avatar initials="AZ" color="bg-blue-500" />
          <Avatar initials="ML" color="bg-amber-500" />
          <div className="h-6 w-6 rounded-full border-2 border-zinc-900 bg-zinc-800 flex items-center justify-center text-[8px] font-bold text-zinc-400">
            +3
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Avatar({ initials, color }: { initials: string, color: string }) {
  return (
    <div className={`h-6 w-6 rounded-full border-2 border-zinc-900 ${color} flex items-center justify-center text-[8px] font-bold text-white`}>
      {initials}
    </div>
  );
}
