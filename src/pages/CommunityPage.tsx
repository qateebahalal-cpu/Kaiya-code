import React, { useState } from 'react';
import { 
  Globe, Search, Star, MessageSquare, 
  Share2, Filter, Heart, Repeat,
  Rocket, BookOpen, Layers
} from 'lucide-react';
import { motion } from 'motion/react';

export function CommunityPage() {
  const [activeTab, setActiveTab] = useState('projects');

  const projects = [
    { name: 'شبكة عصبية بصرية', author: 'أحمد علي', stars: 124, forks: 32, tags: ['AI', 'React'], image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=400' },
    { name: 'نظام إدارة لوجستية', author: 'سارة خالد', stars: 89, forks: 12, tags: ['Next.js', 'SQL'], image: 'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&q=80&w=400' },
    { name: 'محرك ألعاب ثنائي أبعاد', author: 'محمد يوسف', stars: 210, forks: 45, tags: ['WebGL', 'TS'], image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400' },
    { name: 'منصة تعليمية ذكية', author: 'علي قتيبة', stars: 450, forks: 92, tags: ['Lumina', 'FullStack'], image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-24">
      {/* Hero Section */}
      <div className="relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 p-12 text-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-[100px] -mr-32 -mt-32" />
        <div className="relative space-y-6">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-full">
            <Globe className="w-4 h-4 text-amber-500" />
            <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest font-sans">مجتمع لومينا العالمي</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white font-sans tracking-tight">استكشف، استلهم، وابنِ مع الآخرين.</h1>
          <p className="text-zinc-500 max-w-2xl mx-auto font-sans leading-relaxed">
            انضم إلى آلاف المطورين الذين يشاركون مشاريعهم، قوالبهم، وخبراتهم لجعل البرمجة أسرع وأذكى للجميع.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <div className="relative w-full max-w-md">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input 
                type="text" 
                placeholder="ابحث عن مشاريع، قوالب، أو مطورين..." 
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 pr-12 pl-4 text-sm text-zinc-100 outline-none focus:border-amber-500/30 transition-all font-sans"
              />
            </div>
            <button className="whitespace-nowrap px-8 py-4 bg-amber-500 text-black font-black rounded-2xl shadow-xl shadow-amber-500/20 hover:scale-105 transition-all font-sans text-sm">بحث متقدم</button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center justify-center gap-4">
        <Tab icon={<Layers className="w-4 h-4" />} label="المشاريع" active={activeTab === 'projects'} onClick={() => setActiveTab('projects')} />
        <Tab icon={<Rocket className="w-4 h-4" />} label="سوق القوالب" active={activeTab === 'templates'} onClick={() => setActiveTab('templates')} />
        <Tab icon={<BookOpen className="w-4 h-4" />} label="مركز التعلم" active={activeTab === 'learning'} onClick={() => setActiveTab('learning')} />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {projects.map((project, i) => (
          <motion.div 
            whileHover={{ y: -8 }}
            key={i} 
            className="group rounded-[2rem] border border-zinc-800 bg-zinc-900/40 overflow-hidden backdrop-blur-sm"
          >
            <div className="h-48 overflow-hidden relative">
              <img src={project.image} alt={project.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                {project.tags.map(t => (
                  <span key={t} className="px-2 py-1 bg-white/10 backdrop-blur rounded-lg text-[9px] font-bold text-white border border-white/10">{t}</span>
                ))}
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-zinc-100 font-sans group-hover:text-amber-500 transition-colors">{project.name}</h3>
                <div className="flex -space-x-2 space-x-reverse">
                   <div className="h-6 w-6 rounded-full border-2 border-zinc-900 bg-amber-500 flex items-center justify-center text-[8px] font-bold text-black">AZ</div>
                </div>
              </div>
              <p className="text-[10px] text-zinc-500 font-sans">بواسطة <span className="text-zinc-300 font-bold">{project.author}</span></p>
              
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-sans">
                      <Heart className="w-3 h-3" />
                      <span>{project.stars}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-sans">
                      <Repeat className="w-3 h-3" />
                      <span>{project.forks}</span>
                    </div>
                 </div>
                 <button className="p-2 bg-zinc-800 rounded-lg text-zinc-400 hover:text-amber-500 transition-colors">
                    <Share2 className="w-3.5 h-3.5" />
                 </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Featured Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
         <div className="p-10 rounded-[2.5rem] bg-zinc-900 border border-zinc-800 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8">
               <Star className="w-20 h-20 text-zinc-800 -rotate-12 group-hover:scale-110 transition-transform" />
            </div>
            <div className="relative space-y-4">
               <h3 className="text-2xl font-black text-zinc-100 font-sans">تحديات المطورين الأسبوعية</h3>
               <p className="text-sm text-zinc-500 font-sans leading-relaxed max-w-sm">شارك في تحدياتنا الأسبوعية، ابنِ مكونات فريدة واربح جوائز ونقاط تقدير في المجتمع.</p>
               <button className="mt-4 px-6 py-3 rounded-xl bg-zinc-100 text-black text-sm font-bold hover:bg-white transition-all font-sans">استعرض التحديات</button>
            </div>
         </div>

         <div className="p-10 rounded-[2.5rem] bg-amber-500 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8">
               <Rocket className="w-20 h-20 text-black/10 -rotate-12 group-hover:scale-110 transition-transform" />
            </div>
            <div className="relative space-y-4">
               <h3 className="text-2xl font-black text-black font-sans">انشر مشروعك للعالم</h3>
               <p className="text-sm text-black/70 font-sans leading-relaxed max-w-sm">اجعل مشروعك عاماً لتمكين المطورين الآخرين من استخدامه والتعلم من كودك الذكي.</p>
               <button className="mt-4 px-6 py-3 rounded-xl bg-black text-white text-sm font-bold hover:bg-zinc-900 transition-all font-sans">نشر المشاريع العامة</button>
            </div>
         </div>
      </div>
    </div>
  );
}

function Tab({ icon, label, active, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-black font-sans transition-all border ${
        active 
          ? 'bg-amber-500/10 text-amber-500 border-amber-500/30 ring-1 ring-amber-500/20' 
          : 'bg-zinc-900/50 text-zinc-500 border-zinc-800 hover:border-zinc-700 hover:text-zinc-300'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
