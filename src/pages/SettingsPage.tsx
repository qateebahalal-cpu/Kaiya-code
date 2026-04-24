import React, { useState } from 'react';
import { 
  User, Bell, Shield, Palette, Cpu, Globe, 
  ChevronLeft, Camera, Moon, Sun, Monitor, 
  Smartphone, Lock, Mail, BellOff, Wand2,
  Trash2, ShieldCheck, Zap, Languages, Code
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'الملف الشخصي', icon: User },
    { id: 'ai', label: 'تخصيص الذكاء الاصطناعي', icon: Cpu },
    { id: 'notifications', label: 'الإشعارات الذكية', icon: Bell },
    { id: 'security', label: 'الأمان والخصوصية', icon: Shield },
    { id: 'appearance', label: 'المظهر والتجربة', icon: Palette },
  ];

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row gap-12">
        
        {/* Sidebar Tabs */}
        <aside className="w-full md:w-72 space-y-2">
          <div className="mb-8 px-4">
            <h1 className="text-2xl font-black text-zinc-100 font-sans tracking-tight">الإعدادات</h1>
            <p className="text-sm text-zinc-500 font-sans mt-1">إدارة حسابك وتفضيلات لومينا</p>
          </div>
          
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold font-sans transition-all ${
                    activeTab === tab.id
                      ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20 shadow-lg shadow-amber-500/5'
                      : 'text-zinc-500 hover:bg-zinc-900 hover:text-zinc-300'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-amber-500' : 'text-zinc-600'}`} />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Content Area */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 backdrop-blur-sm min-h-[600px]"
            >
              {activeTab === 'profile' && <ProfileSettings />}
              {activeTab === 'ai' && <AISettings />}
              {activeTab === 'notifications' && <NotificationSettings />}
              {activeTab === 'security' && <SecuritySettings />}
              {activeTab === 'appearance' && <AppearanceSettings />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function ProfileSettings() {
  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row items-center gap-8">
        <div className="relative group">
          <div className="h-32 w-32 rounded-3xl bg-amber-500/10 border-2 border-dashed border-amber-500/30 flex items-center justify-center overflow-hidden transition-all group-hover:border-amber-500/50">
            <User className="w-12 h-12 text-amber-500" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
              <Camera className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
        <div className="text-center sm:text-right space-y-2">
          <h3 className="text-xl font-bold text-zinc-100 font-sans">علي قتيبة</h3>
          <p className="text-sm text-zinc-500 font-sans tracking-wide">MEMBER SINCE APRIL 2024 • اليمن</p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-2">
            <span className="text-[10px] font-bold bg-amber-500/10 text-amber-500 px-2 py-1 rounded-full border border-amber-500/20">مطور المشروع</span>
            <span className="text-[10px] font-bold bg-blue-500/10 text-blue-500 px-2 py-1 rounded-full border border-blue-500/20">Full Stack</span>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        <SettingInput label="الاسم الكامل" value="علي قتيبة" placeholder="أدخل اسمك" icon={<User className="w-4 h-4" />} />
        <SettingInput label="البريد الإلكتروني" value="aliqateebah@gmail.com" placeholder="email@example.com" icon={<Mail className="w-4 h-4" />} />
        <SettingInput label="رقم الهاتف" value="+967781208883" placeholder="+967..." icon={<Smartphone className="w-4 h-4" />} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SettingInput label="واتساب 1" value="+967783265552" placeholder="+967..." icon={<Zap className="w-4 h-4 text-green-500" />} />
          <SettingInput label="واتساب 2" value="+967783265553" placeholder="+967..." icon={<Zap className="w-4 h-4 text-green-500" />} />
        </div>
        <SettingInput label="البلد" value="اليمن" placeholder="الدولة" icon={<Globe className="w-4 h-4" />} />
        
        <div className="pt-10 border-t border-zinc-800 space-y-6">
           <div className="flex items-center gap-3">
             <Code className="w-4 h-4 text-amber-500" />
             <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-sans">معلومات مطور المشروع</h4>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DevInfoItem label="المطور" value="علي قتيبة" />
              <DevInfoItem label="البريد الإلكتروني" value="aliqateebah@gmail.com" />
              <DevInfoItem label="الهاتف" value="+967781208883" />
              <DevInfoItem label="البلد" value="اليمن" />
           </div>
        </div>
      </div>
      <div className="pt-4">
        <button className="bg-amber-500 text-black px-8 py-3 rounded-2xl font-bold font-sans text-sm hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20 active:scale-95">حفظ التغييرات</button>
      </div>
    </div>
  );
}

function AISettings() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10">
        <Cpu className="w-6 h-6 text-amber-500" />
        <div>
          <h4 className="text-sm font-bold text-amber-500 font-sans">محرك لومينا الذكي</h4>
          <p className="text-xs text-zinc-500 font-sans">تخصيص كيفية تفاعل الذكاء الاصطناعي مع مهامك</p>
        </div>
      </div>

      <div className="space-y-6">
        <ToggleSetting 
          title="التخطيط التلقائي لليوم" 
          description="دع لومينا تعيد ترتيب مهامك بناءً على مواعيدك وطاقتك المقدرة." 
          checked={true}
        />
        <ToggleSetting 
          title="تحليل نبرة النصوص" 
          description="تحسين توصيات المهام بناءً على اللغة المستخدمة في وصف المهمة." 
          checked={false}
        />
        <div className="space-y-3">
           <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-sans">شخصية المساعد</label>
           <div className="grid grid-cols-3 gap-3">
             <PersonaOption label="محفز" active={true} />
             <PersonaOption label="منطقي" active={false} />
             <PersonaOption label="إبداعي" active={false} />
           </div>
        </div>
        <div className="p-6 rounded-2xl bg-zinc-950/50 border border-zinc-800 space-y-4">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-purple-500" />
            <h4 className="text-sm font-bold text-zinc-200 font-sans">التعلم من العادات</h4>
          </div>
          <p className="text-xs text-zinc-500 font-sans leading-relaxed">
            تم تحليل 120 مهمة حتى الآن. لومينا تعلمت أنك تنجز أفضل أعمالك في "الصباح الباكر".
          </p>
          <button className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">عرض تقرير التعلم</button>
        </div>
      </div>
    </div>
  );
}

function NotificationSettings() {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <ToggleSetting 
          title="إشعارات الأولوية القصوى" 
          description="تنبيهات فورية للمهام العاجلة التي يقترب موعدها." 
          checked={true}
        />
        <ToggleSetting 
          title="ملخص الصباح الذكي" 
          description="ترسل لك لومينا ملخصاً في الساعة 8 صباحاً بأهم أولوياتك." 
          checked={true}
        />
        <ToggleSetting 
          title="وضع عدم الإزعاج أثناء التركيز" 
          description="كتم الإشعارات تلقائياً عندما تكون في أوج إنتاجيتك." 
          checked={true}
        />
        <div className="pt-4 border-t border-zinc-800">
           <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-sans mb-4">قنوات الإشعار</h4>
           <div className="space-y-3">
             <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-950 border border-zinc-800">
               <div className="flex items-center gap-3">
                  <Smartphone className="w-4 h-4 text-zinc-500" />
                  <span className="text-sm font-sans">إشعارات الجوال</span>
               </div>
               <span className="text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">نشط</span>
             </div>
             <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-950 border border-zinc-800">
               <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-zinc-500" />
                  <span className="text-sm font-sans">البريد الإلكتروني</span>
               </div>
               <button className="text-[10px] font-bold text-zinc-400 hover:text-white transition-colors">تكوين</button>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function SecuritySettings() {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-zinc-100 font-sans">كلمة المرور</h4>
            <p className="text-xs text-zinc-500 font-sans">آخر تغيير منذ 3 أشهر</p>
          </div>
          <button className="px-4 py-2 rounded-xl bg-zinc-800 text-xs font-bold font-sans hover:bg-zinc-700 transition-all">تحديث</button>
        </div>
        
        <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-zinc-100 font-sans">المصادقة الثنائية (2FA)</h4>
            <div className="h-4 w-8 rounded-full bg-zinc-800 relative">
               <div className="absolute right-0 top-0 h-4 w-4 rounded-full bg-zinc-600 transition-all"></div>
            </div>
          </div>
          <p className="text-xs text-zinc-500 font-sans">أضف طبقة حماية إضافية لحسابك باستخدام تقنية TOTP.</p>
        </div>

        <div className="pt-6 border-t border-zinc-800">
           <h4 className="text-xs font-bold text-red-500 uppercase tracking-widest font-sans mb-4">منطقة الخطر</h4>
           <div className="p-6 rounded-2xl border border-red-500/20 bg-red-500/5 space-y-4">
              <h5 className="text-sm font-bold text-red-400 font-sans">حذف الحساب نهائياً</h5>
              <p className="text-xs text-zinc-500 font-sans leading-relaxed">بمجرد حذف حسابك، سيتم مسح جميع المهام والمشاريع والبيانات الشخصية بلا رجعة.</p>
              <button className="flex items-center gap-2 text-xs font-bold text-red-500 hover:text-red-400 transition-all">
                <Trash2 className="w-4 h-4" />
                ابدأ عملية الحذف
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}

function AppearanceSettings() {
  return (
    <div className="space-y-10">
      <div className="space-y-4">
         <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-sans">السمة (Theme)</h4>
         <div className="grid grid-cols-3 gap-4">
            <ThemeOption icon={<Moon className="w-5 h-5" />} label="داكن" active={true} />
            <ThemeOption icon={<Sun className="w-5 h-5" />} label="فاتح" active={false} />
            <ThemeOption icon={<Monitor className="w-5 h-5" />} label="النظام" active={false} />
         </div>
      </div>

      <div className="space-y-4">
         <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-sans">اللغة (Language)</h4>
         <div className="flex items-center justify-between p-5 rounded-2xl bg-zinc-950 border border-zinc-800">
           <div className="flex items-center gap-3">
             <Globe className="w-5 h-5 text-zinc-500" />
             <span className="text-sm font-sans">اللغة الحالية</span>
           </div>
           <div className="flex items-center gap-2">
             <span className="text-sm font-bold text-amber-500 font-sans">العربية</span>
             <ChevronLeft className="w-4 h-4 text-zinc-600 rotate-180" />
           </div>
         </div>
      </div>

      <div className="space-y-4">
         <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-sans">تخصيص الواجهة</h4>
         <ToggleSetting title="العرض المكثف" description="تقليل المسافات لعرض مزيد من المهام في الشاشة." checked={false} />
         <ToggleSetting title="الرسوم المتحركة" description="تفعيل التحولات السلسة لعناصر الواجهة." checked={true} />
      </div>
    </div>
  );
}

// Helper Components
function SettingInput({ label, value, placeholder, icon }: any) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-sans ml-1 flex items-center gap-2">
        {icon}
        {label}
      </label>
      <input
        type="text"
        defaultValue={value}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-4 text-zinc-100 placeholder-zinc-600 outline-none transition-all focus:border-amber-500/50 font-sans text-sm"
      />
    </div>
  );
}

function ToggleSetting({ title, description, checked }: any) {
  return (
    <div className="flex items-center justify-between group">
      <div className="space-y-1">
        <h4 className="text-sm font-bold text-zinc-100 font-sans group-hover:text-amber-500 transition-colors">{title}</h4>
        <p className="text-xs text-zinc-500 font-sans max-w-sm">{description}</p>
      </div>
      <button className={`h-6 w-12 rounded-full relative transition-all ${checked ? 'bg-amber-500/20 ring-1 ring-amber-500/30' : 'bg-zinc-800'}`}>
        <div className={`absolute top-1 h-4 w-4 rounded-full transition-all ${checked ? 'right-7 bg-amber-500' : 'right-1 bg-zinc-600'}`} />
      </button>
    </div>
  );
}

function PersonaOption({ label, active }: any) {
  return (
    <button className={`px-4 py-3 rounded-xl text-xs font-bold font-sans transition-all border ${
      active 
        ? 'bg-amber-500/10 text-amber-500 border-amber-500/30 shadow-lg shadow-amber-500/5' 
        : 'bg-zinc-950 text-zinc-500 border-zinc-800 hover:border-zinc-700'
    }`}>
      {label}
    </button>
  );
}

function DevInfoItem({ label, value }: any) {
  return (
    <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/50">
      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-sans mb-1">{label}</p>
      <p className="text-sm font-semibold text-zinc-200 font-sans">{value}</p>
    </div>
  );
}

function ThemeOption({ icon, label, active }: any) {
  return (
    <button className={`flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all ${
      active 
        ? 'bg-amber-500/10 border-amber-500/30 text-amber-500 shadow-xl shadow-amber-500/5' 
        : 'bg-zinc-950 border-zinc-800 text-zinc-500 hover:border-zinc-700'
    }`}>
      {icon}
      <span className="text-xs font-bold font-sans">{label}</span>
    </button>
  );
}
