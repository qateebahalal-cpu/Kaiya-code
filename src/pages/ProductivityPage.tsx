import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area 
} from 'recharts';
import { Sparkles, TrendingUp, CheckCircle, Clock, Zap, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export function ProductivityPage() {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const response = await fetch('/api/productivity/insights');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Error fetching productivity insights:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchInsights();
  }, []);

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-amber-500 mb-2">
          <Target className="w-4 h-4" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] font-sans">تحليل الأداء الذكي</span>
        </div>
        <h1 className="text-4xl font-black text-zinc-100 font-sans tracking-tight">مساعد الإنتاجية</h1>
        <p className="text-zinc-500 font-sans text-sm max-w-2xl">
          يقوم مساعد لومينا بتحليل أنماط عملك وتقديم رؤى مدعومة بالذكاء الاصطناعي لتحسين كفاءتك اليومية.
        </p>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          icon={<CheckCircle className="w-5 h-5 text-green-500" />} 
          label="مهام مكتملة" 
          value={data?.totalCompleted || 0} 
          trend="+12%" 
        />
        <StatCard 
          icon={<Clock className="w-5 h-5 text-amber-500" />} 
          label="مهام معلقة" 
          value={data?.totalPending || 0} 
          trend="-5%" 
        />
        <StatCard 
          icon={<Zap className="w-5 h-5 text-purple-500" />} 
          label="معدل التركيز" 
          value="84%" 
          trend="+2%" 
        />
        <StatCard 
          icon={<TrendingUp className="w-5 h-5 text-blue-500" />} 
          label="الإنتاجية" 
          value="مرتفع" 
          trend="ممتاز" 
        />
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Weekly Chart */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 backdrop-blur-sm">
            <h3 className="text-lg font-bold text-zinc-100 mb-8 font-sans">توزيع الإنجاز الأسبوعي</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.weeklyStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis 
                    dataKey="day" 
                    stroke="#71717a" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    fontFamily="IBM Plex Sans Arabic"
                  />
                  <YAxis 
                    stroke="#71717a" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px' }}
                    itemStyle={{ color: '#facc15' }}
                  />
                  <Bar dataKey="completed" fill="#f59e0b" radius={[4, 4, 0, 0]} name="مكتمل" />
                  <Bar dataKey="pending" fill="#3f3f46" radius={[4, 4, 0, 0]} name="معلق" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 backdrop-blur-sm">
            <h3 className="text-lg font-bold text-zinc-100 mb-8 font-sans">منحنى الطاقة والتركيز</h3>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data?.weeklyStats}>
                  <defs>
                    <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="completed" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorFocus)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* AI Insights Sidebar */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-amber-500/20 bg-amber-500/5 p-8 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Sparkles className="w-20 h-20 text-amber-500" />
            </div>
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg font-bold text-amber-500 font-sans">توصيات الذكاء الاصطناعي</h3>
            </div>
            <div className="space-y-4">
              {data?.aiTips?.map((tip: string, idx: number) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx} 
                  className="flex gap-4 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/50"
                >
                  <div className="h-6 w-6 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-500 text-xs font-bold shrink-0">
                    {idx + 1}
                  </div>
                  <p className="text-sm text-zinc-300 font-sans leading-relaxed">{tip}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 backdrop-blur-sm">
            <h3 className="text-sm font-bold text-zinc-100 mb-6 font-sans">الارتقاء بالمستوى القادم</h3>
            <div className="space-y-4">
              <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 w-3/4 rounded-full" />
              </div>
              <div className="flex justify-between items-center text-[10px] font-bold text-zinc-500 font-sans">
                <span>المستوى 12</span>
                <span>750 / 1000 نقطة خبرة</span>
              </div>
              <p className="text-xs text-zinc-400 font-sans">أنجز مهام اليوم للحصول على شارة "بطل الإنتاجية"!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend }: any) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-zinc-800/50 rounded-lg">{icon}</div>
        <span className="text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">{trend}</span>
      </div>
      <p className="text-xs text-zinc-500 font-sans mb-1">{label}</p>
      <p className="text-2xl font-black text-white font-sans">{value}</p>
    </div>
  );
}
