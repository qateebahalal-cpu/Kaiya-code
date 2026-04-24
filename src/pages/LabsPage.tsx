import React, { useState, useEffect } from 'react';
import { 
  Cpu, Users, Play, ShieldAlert, Zap, 
  BrainCircuit, LayoutGrid, Terminal as TerminalIcon,
  MessageSquare, ChevronRight, Activity, Globe,
  CheckCircle2, AlertCircle, RefreshCw, Atom
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function LabsPage() {
  const [activeLab, setActiveLab] = useState('agents');

  const labs = [
    { id: 'agents', label: 'محرك الوكلاء', icon: Users, description: 'إدارة فريق الذكاء الاصطناعي الخاص بك' },
    { id: 'simulation', label: 'محاكاة المستخدمين', icon: Activity, description: 'اختبار بشري رقمي واسع النطاق' },
    { id: 'quantum', label: 'التحسين الكمي', icon: Atom, description: 'خوارزميات متقدمة لحل المشكلات' },
    { id: 'healing', label: 'الشفاء الذاتي', icon: ShieldAlert, description: 'إصلاح تلقائي للأخطاء البرمجية' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-500 mb-2">
            <BrainCircuit className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] font-sans">مختبرات لومينا المتقدمة</span>
          </div>
          <h1 className="text-4xl font-black text-zinc-100 font-sans tracking-tight">إدارة الوكلاء والذكاء</h1>
          <p className="text-zinc-500 font-sans text-sm">استخدم تقنيات 2026 لتحويل تطبيقك إلى منصة ذكية ذاتية الإدارة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Labs Sidebar */}
        <div className="lg:col-span-1 space-y-3">
          {labs.map((lab) => {
            const Icon = lab.icon;
            return (
              <button
                key={lab.id}
                onClick={() => setActiveLab(lab.id)}
                className={`w-full text-right p-5 rounded-3xl border transition-all ${
                  activeLab === lab.id
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-500 ring-1 ring-amber-500/20 shadow-lg shadow-amber-500/5'
                    : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-xl ${activeLab === lab.id ? 'bg-amber-500/20' : 'bg-zinc-800'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold font-sans">{lab.label}</p>
                    <p className="text-[10px] font-medium opacity-60 font-sans mt-0.5">{lab.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Labs Content */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-[2.5rem] border border-zinc-800 bg-zinc-900/40 p-8 backdrop-blur-md min-h-[600px]"
            >
              {activeLab === 'agents' && <AgentEngine />}
              {activeLab === 'simulation' && <HumanSimulation />}
              {activeLab === 'quantum' && <QuantumOptimizer />}
              {activeLab === 'healing' && <SelfHealingSystem />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function AgentEngine() {
  const agents = [
    { name: 'المهندس المعماري', role: 'تخطيط الهيكلية', status: 'online', color: 'bg-blue-500' },
    { name: 'مطور الواجهة', role: 'React & Tailwind', status: 'online', color: 'bg-amber-500' },
    { name: 'خبير الأمان', role: 'تدقيق الثغرات', status: 'busy', color: 'bg-red-500' },
    { name: 'محلل البيانات', role: 'أنماط الإنتاجية', status: 'online', color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
        <div className="flex items-center gap-3">
          <Users className="w-6 h-6 text-amber-500" />
          <h3 className="text-xl font-bold text-zinc-100 font-sans">فريق الوكلاء المتعدد</h3>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-black text-xs font-bold font-sans">
          <Play className="w-3 h-3 fill-current" />
          بدء المهمة الجماعية
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agents.map((agent, i) => (
          <div key={i} className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-between group hover:border-amber-500/30 transition-all">
            <div className="flex items-center gap-4">
              <div className={`h-12 w-12 rounded-2xl ${agent.color} flex items-center justify-center text-white font-bold text-lg`}>
                {agent.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-100 font-sans">{agent.name}</h4>
                <p className="text-xs text-zinc-500 font-sans">{agent.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${agent.status === 'online' ? 'bg-green-500' : 'bg-amber-500 animate-pulse'}`} />
              <span className="text-[10px] font-bold text-zinc-400 font-sans uppercase">{agent.status === 'online' ? 'نشط' : 'يعمل'}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 rounded-2xl bg-zinc-950/50 border border-zinc-800 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <MessageSquare className="w-4 h-4 text-amber-500" />
          <h4 className="text-sm font-bold text-zinc-200 font-sans">النشاط الجماعي الأخير</h4>
        </div>
        <div className="space-y-3">
          <ActivityLog agent="المهندس المعماري" text="أقوم بتخطيط ميزة 'المساعد الشخصي' الجديدة..." />
          <ActivityLog agent="مطور الواجهة" text="بدأت بناء صفحة التحليلات باستخدام Recharts و Framer Motion." />
          <ActivityLog agent="خبير الأمان" text="يتم فحص بروتوكولات تشفير البيانات المحلية." />
        </div>
      </div>
    </div>
  );
}

function HumanSimulation() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
        <div className="flex items-center gap-3">
          <Activity className="w-6 h-6 text-blue-500" />
          <h3 className="text-xl font-bold text-zinc-100 font-sans">محاكي البشر الرقميين</h3>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-500 text-[10px] font-bold border border-blue-500/20">5000 مستخدم نشط</div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <SimMetric label="معدل النجاح" value="98.4%" trend="+0.2%" />
        <SimMetric label="زمن الاستجابة" value="120ms" trend="-15ms" />
        <SimMetric label="نقاط الاحتكاك" value="Low" trend="Stable" />
      </div>

      <div className="h-64 rounded-2xl bg-zinc-950 border border-zinc-800 relative overflow-hidden flex items-center justify-center">
         <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.3),transparent_70%)]" />
         <div className="flex flex-col items-center gap-4">
            <div className="h-20 w-20 rounded-full border-2 border-dashed border-blue-500/30 flex items-center justify-center animate-[spin_10s_linear_infinite]">
               <Activity className="w-8 h-8 text-blue-500" />
            </div>
            <p className="text-xs text-zinc-500 font-sans">خريطة تفاعل المستخدمين قيد المعالجة...</p>
         </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-sans ml-1">توزيع المستخدمين</h4>
        <div className="space-y-3">
          <SimBar label="طلاب (أنماط ليلية)" percentage={40} color="bg-amber-500" />
          <SimBar label="موظفون (أنماط صباحية)" percentage={30} color="bg-blue-500" />
          <SimBar label="مديرون (نوافذ قصيرة)" percentage={20} color="bg-purple-500" />
        </div>
      </div>
    </div>
  );
}

function QuantumOptimizer() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 border-b border-zinc-800 pb-6">
        <Atom className="w-6 h-6 text-purple-500" />
        <h3 className="text-xl font-bold text-zinc-100 font-sans">أوركسترا التطوير الكمي</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-4">
          <h4 className="text-sm font-bold text-zinc-100 font-sans">خوارزمية ترتيب المهام</h4>
          <p className="text-xs text-zinc-500 font-sans leading-relaxed">تحليل 50 متغيراً في وقت واحد لإيجاد الترتيب الأمثل للإنتاجية القصوى.</p>
          <div className="flex justify-between items-center bg-purple-500/5 p-3 rounded-xl border border-purple-500/10">
             <span className="text-[10px] font-bold text-purple-400">سعة المعالجة</span>
             <span className="text-[10px] font-bold text-white">4.2 Billion States/sec</span>
          </div>
          <button className="w-full py-3 rounded-xl bg-purple-500/10 text-purple-500 text-xs font-bold border border-purple-500/20 hover:bg-purple-500/20 transition-all">تشغيل التحسين الكمي</button>
        </div>

        <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-4">
          <h4 className="text-sm font-bold text-zinc-100 font-sans">الأمان المستقبلي</h4>
          <p className="text-xs text-zinc-500 font-sans leading-relaxed">فحص ملايين الاحتمالات لاكتشاف الثغرات الأمنية قبل حدوثها.</p>
          <div className="flex justify-between items-center bg-green-500/5 p-3 rounded-xl border border-green-500/10">
             <span className="text-[10px] font-bold text-green-400">حالة التشفير</span>
             <span className="text-[10px] font-bold text-white">Quantum Resistant</span>
          </div>
          <button className="w-full py-3 rounded-xl bg-green-500/10 text-green-500 text-xs font-bold border border-green-500/20 hover:bg-green-500/20 transition-all">فحص الثغرات العميقة</button>
        </div>
      </div>
    </div>
  );
}

function SelfHealingSystem() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 border-b border-zinc-800 pb-6">
        <ShieldAlert className="w-6 h-6 text-red-500" />
        <h3 className="text-xl font-bold text-zinc-100 font-sans">نظام الشفاء الذاتي</h3>
      </div>

      <div className="p-6 rounded-3xl bg-red-500/5 border border-red-500/10 flex items-center justify-between">
         <div className="space-y-1">
            <h4 className="text-sm font-bold text-red-500 font-sans">حالة حماية الكود</h4>
            <p className="text-xs text-zinc-500 font-sans">النظام يراقب 420 دالة برمجية في بيئة الإنتاج حالياً.</p>
         </div>
         <Zap className="w-8 h-8 text-red-500 animate-pulse" />
      </div>

      <div className="space-y-3">
        <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-sans ml-1">سجل الإصلاحات التلقائية</h4>
        <div className="rounded-2xl border border-zinc-800 overflow-hidden divide-y divide-zinc-800">
           <HealingItem 
            type="تسريب ذاكرة" 
            loc="services/analytics.ts" 
            status="إصلاح ناجح" 
            time="منذ ساعة"
           />
           <HealingItem 
            type="خطأ في المزامنة" 
            loc="api/tasks.ts" 
            status="إصلاح ناجح" 
            time="منذ 4 ساعات"
           />
        </div>
      </div>
    </div>
  );
}

// Helpers
function ActivityLog({ agent, text }: any) {
  return (
    <div className="flex gap-4 group">
      <div className="w-1 bg-amber-500/20 group-hover:bg-amber-500 transition-colors rounded-full" />
      <div>
        <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest font-sans">{agent}</p>
        <p className="text-xs text-zinc-400 font-sans mt-0.5">{text}</p>
      </div>
    </div>
  );
}

function SimMetric({ label, value, trend }: any) {
  return (
    <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 text-center">
      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-sans mb-1">{label}</p>
      <p className="text-xl font-black text-zinc-100 font-sans">{value}</p>
      <p className="text-[9px] font-bold text-green-500 font-sans mt-1">{trend}</p>
    </div>
  );
}

function SimBar({ label, percentage, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-bold text-zinc-400 font-sans">
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          className={`h-full ${color}`} 
        />
      </div>
    </div>
  );
}

function HealingItem({ type, loc, status, time }: any) {
  return (
    <div className="p-4 bg-zinc-950/30 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="h-8 w-8 rounded-lg bg-green-500/10 flex items-center justify-center">
          <CheckCircle2 className="w-4 h-4 text-green-500" />
        </div>
        <div>
          <p className="text-xs font-bold text-zinc-200 font-sans">{type}</p>
          <p className="text-[10px] text-zinc-500 font-sans mt-0.5">{loc}</p>
        </div>
      </div>
      <div className="text-left">
        <p className="text-[10px] font-bold text-green-500 font-sans">{status}</p>
        <p className="text-[9px] text-zinc-600 font-sans mt-0.5">{time}</p>
      </div>
    </div>
  );
}
