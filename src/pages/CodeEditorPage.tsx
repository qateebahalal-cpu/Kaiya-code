import React, { useState, useEffect } from 'react';
import { 
  FileCode, Terminal, Play, Save, 
  Settings, Search, GitBranch, Cpu,
  ChevronRight, MoreHorizontal, Copy,
  Check, Braces, Sparkles, MessageSquare,
  X, Maximize2, SplitSquareVertical, RefreshCw,
  FileText, Wand2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function CodeEditorPage() {
  const [activeFile, setActiveFile] = useState('App.tsx');
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(true);
  const [isGeneratingDoc, setIsGeneratingDoc] = useState(false);
  const [generatedDoc, setGeneratedDoc] = useState<string | null>(null);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    'Lumina Terminal v2.4.0 (Build 2026.04.24)',
    'Welcome back, Ali Qateebah.',
    'System: All systems functional. AI model: Gemini 1.5 Ultra.',
    'Ready for input...'
  ]);

  const files = [
    { name: 'App.tsx', language: 'typescript', content: `import React from 'react';\nimport { Dashboard } from './pages';\n\nexport default function App() {\n  return (\n    <div className="min-h-screen bg-black">\n      <Dashboard />\n    </div>\n  );\n}` },
    { name: 'DashboardPage.tsx', language: 'typescript', content: `export const Dashboard = () => {\n  return <div>Welcome to the future of AI.</div>;\n};` },
    { name: 'styles.css', language: 'css', content: `.container {\n  display: flex;\n  background: rgba(0,0,0,0.5);\n  backdrop-filter: blur(20px);\n}` },
  ];

  const [isRunning, setIsRunning] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleRun = () => {
    setIsRunning(true);
    setTerminalOutput(prev => [...prev, '> Starting development server...', '> Bundling assets...', '> Starting Vite dev server on port 3000...']);
    
    setTimeout(() => {
      setIsRunning(false);
      setShowPreview(true);
      setTerminalOutput(prev => [...prev, '> Success: Application is running at http://localhost:3000']);
    }, 2000);
  };

  const handleGenerateDoc = () => {
    setIsGeneratingDoc(true);
    setGeneratedDoc(null);
    
    // Simulate AI thinking and generating
    setTimeout(() => {
      setIsGeneratingDoc(false);
      setGeneratedDoc(`/**\n * @component MainEditor\n * @description المكون الرئيسي لمحرر الكود الذكي.\n * @returns {JSX.Element} واجهة المحرر مع تكامل الذكاء الاصطناعي.\n */`);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col rounded-[2.5rem] border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl relative">
      {/* Run Preview Overlay */}
      <AnimatePresence>
        {showPreview && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute inset-0 z-50 bg-black flex flex-col"
          >
            <div className="h-12 bg-zinc-900 border-b border-zinc-800 px-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                </div>
                <div className="h-6 w-px bg-zinc-800 mx-2" />
                <span className="text-xs font-bold text-zinc-400 font-sans tracking-wide">Live Preview: http://localhost:3000</span>
              </div>
              <button 
                onClick={() => setShowPreview(false)}
                className="p-2 hover:bg-zinc-800 rounded-xl text-zinc-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 bg-white flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="h-20 w-20 bg-amber-500 rounded-[2rem] mx-auto flex items-center justify-center shadow-2xl shadow-amber-500/20">
                  <Play className="w-10 h-10 text-black fill-current" />
                </div>
                <h2 className="text-2xl font-black text-black font-sans">تطبيقك يعمل الآن!</h2>
                <p className="text-zinc-500 font-sans max-w-xs mx-auto">هذه معاينة حية لما قمت ببرمجته في المحرر الذكي.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editor Header / Tabs */}
      <div className="h-12 flex items-center justify-between border-b border-zinc-800 bg-zinc-900/50 px-4">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar h-full">
          {files.map((file) => (
            <button
              key={file.name}
              onClick={() => setActiveFile(file.name)}
              className={`h-full px-4 flex items-center gap-2 text-xs font-sans border-t-2 transition-all ${
                activeFile === file.name 
                  ? 'bg-zinc-950 border-amber-500 text-zinc-100' 
                  : 'border-transparent text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <FileCode className={`w-3.5 h-3.5 ${activeFile === file.name ? 'text-amber-500' : ''}`} />
              {file.name}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={handleRun} 
            disabled={isRunning}
            className={`p-1.5 rounded-lg transition-all border ${
              isRunning 
                ? 'bg-zinc-800 text-zinc-600 border-zinc-700 cursor-wait' 
                : 'bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20'
            }`}
          >
            {isRunning ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
          </button>
          <button className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-zinc-700">
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* File Tree Sidebar (Internal) */}
        <div className="w-64 border-l border-zinc-800 bg-zinc-900/20 hidden md:flex flex-col">
          <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-sans">مستكشف الملفات</span>
            <MoreHorizontal className="w-4 h-4 text-zinc-600" />
          </div>
          <div className="p-2 space-y-1">
             <FileItem label="src" isFolder />
             <div className="mr-4 space-y-1">
                <FileItem label="components" isFolder />
                <FileItem label="pages" isFolder />
                {files.map(f => (
                  <FileItem key={f.name} label={f.name} active={activeFile === f.name} />
                ))}
             </div>
             <FileItem label="package.json" />
             <FileItem label="tsconfig.json" />
          </div>
        </div>

        {/* Code Content */}
        <div className="flex-1 flex flex-col relative bg-zinc-950">
          <div className="flex-1 flex font-mono text-[13px] leading-relaxed overflow-hidden">
             {/* Line Numbers */}
             <div className="w-12 bg-zinc-900/20 text-zinc-700 text-right pr-3 py-6 select-none">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
             </div>
             
             {/* Actual Code View (Simulated) */}
             <div className="flex-1 p-6 overflow-y-auto outline-none" contentEditable suppressContentEditableWarning={true} spellCheck={false}>
                <pre className="text-zinc-300">
                  <code className="block">
                    <span className="text-purple-400">import</span> React <span className="text-purple-400">from</span> <span className="text-green-400">'react'</span>;<br/>
                    <span className="text-purple-400">import</span> {'{ Motion }'} <span className="text-purple-400">from</span> <span className="text-green-400">'framer-motion'</span>;<br/><br/>
                    <span className="text-zinc-500">// Lumina Smart Assistant: Suggesting optimization for this component...</span><br/>
                    <span className="text-purple-400">export function</span> <span className="text-yellow-400">MainEditor</span>() {'{'}<br/>
                    &nbsp;&nbsp;<span className="text-purple-400">return</span> (<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;{'<'}<span className="text-blue-400">div</span> <span className="text-amber-500">className</span>=<span className="text-green-400">"editor-container"</span>{'>'}<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'<'}<span className="text-blue-400">h1</span>{'>'}Hello World{'</'}<span className="text-blue-400">h1</span>{'>'}<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;{'</'}<span className="text-blue-400">div</span>{'>'}<br/>
                    &nbsp;&nbsp;);<br/>
                    {'}'}
                    <motion.span 
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="inline-block w-2 h-4 bg-amber-500 ml-1 translate-y-1"
                    />
                  </code>
                </pre>
             </div>
          </div>

          {/* Inline AI Tools */}
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold flex items-center gap-2 backdrop-blur hover:bg-amber-500/20 transition-all">
              <Sparkles className="w-3 h-3 text-amber-500" />
              تحسين الكود تلقائياً
            </button>
          </div>

          {/* Terminal (Bottom) */}
          <div className="h-40 border-t border-zinc-800 bg-zinc-950/80 flex flex-col">
            <div className="px-4 py-2 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/40">
              <div className="flex items-center gap-4">
                <button className="text-[10px] font-bold text-zinc-100 uppercase tracking-widest font-sans border-b-2 border-amber-500 pb-1">الطرفية</button>
                <button className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-sans pb-1">المشاكل</button>
                <button className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-sans pb-1">سجلات الخادم</button>
              </div>
              <div className="flex items-center gap-2">
                 <button className="p-1 rounded hover:bg-zinc-800 text-zinc-500" onClick={() => setTerminalOutput(['Terminal cleared.'])}><Copy className="w-3 h-3" /></button>
                 <button className="p-1 rounded hover:bg-zinc-800 text-zinc-500"><X className="w-3 h-3" /></button>
              </div>
            </div>
            <div className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-1">
              {terminalOutput.map((line, i) => (
                <div key={i} className={line.startsWith('>') ? 'text-green-500' : 'text-zinc-500'}>{line}</div>
              ))}
              <div className="flex items-center gap-2 outline-none" contentEditable suppressContentEditableWarning={true}>
                <span className="text-amber-500">ali@lumina:~/project $</span>
                <span className="text-white"></span>
              </div>
            </div>
          </div>
        </div>

        {/* Right AI Assistant Panel */}
        <AnimatePresence>
          {isAIPanelOpen && (
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 340, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="border-r border-zinc-800 bg-zinc-900/20 flex flex-col overflow-hidden"
            >
              <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <Cpu className="w-4 h-4 text-amber-500" />
                   <span className="text-sm font-bold text-zinc-100 font-sans">مساعد لومينا</span>
                </div>
                <button onClick={() => setIsAIPanelOpen(false)}><X className="w-4 h-4 text-zinc-500" /></button>
              </div>
              
              <div className="flex-1 p-4 overflow-y-auto space-y-6">
                <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 space-y-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <h4 className="text-xs font-bold text-amber-500 font-sans">تحليل ذكي للسطر 12</h4>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                    يبدو أنك تستخدم مصفوفة كبيرة داخل useEffect. نقترح استخدام <code className="bg-zinc-800 px-1 rounded text-amber-200">useMemo</code> لتحسين الأداء وتجنب إعادة الحساب في كل رندر.
                  </p>
                  <button className="text-[10px] font-bold text-amber-500 uppercase tracking-wider underline">تطبيق الإصلاح السريع</button>
                </div>

                {/* Doc Generation Tool */}
                <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <FileText className="w-4 h-4 text-blue-500" />
                       <h4 className="text-xs font-bold text-blue-500 font-sans">توليد التوثيق</h4>
                    </div>
                  </div>
                  
                  <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                    قم بتوليد تعليقات JSDoc احترافية للمكون المحدد حالياً.
                  </p>

                  {generatedDoc ? (
                    <div className="space-y-3">
                      <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 font-mono text-[10px] text-green-400 overflow-x-auto">
                        <pre>{generatedDoc}</pre>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => {
                            setGeneratedDoc(null);
                            // In a real app, this would insert the code
                          }}
                          className="flex-1 py-2 rounded-lg bg-blue-500 text-black text-[10px] font-bold font-sans hover:bg-blue-400 transition-all"
                        >
                          إدراج في الكود
                        </button>
                        <button 
                          onClick={() => setGeneratedDoc(null)}
                          className="px-3 py-2 rounded-lg bg-zinc-800 text-zinc-400 text-[10px] font-bold font-sans hover:bg-zinc-700 transition-all"
                        >
                          إلغاء
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button 
                      onClick={handleGenerateDoc}
                      disabled={isGeneratingDoc}
                      className="w-full py-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-bold font-sans flex items-center justify-center gap-2 hover:bg-blue-500/20 transition-all disabled:opacity-50"
                    >
                      {isGeneratingDoc ? (
                        <>
                          <RefreshCw className="w-3 h-3 animate-spin" />
                          جاري التحليل...
                        </>
                      ) : (
                        <>
                          <Wand2 className="w-3 h-3" />
                          توليد التوثيق الآن
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                   <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-sans">دردشة الأكواد</h4>
                   <div className="space-y-4">
                      <div className="flex gap-3">
                         <div className="h-6 w-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px]">A</div>
                         <div className="p-3 bg-zinc-800 rounded-2xl rounded-tr-none text-[11px] text-zinc-300 font-sans">كيف يمكنني جعل هذا المكون متجاوباً مع الشاشات الصغيرة؟</div>
                      </div>
                      <div className="flex flex-row-reverse gap-3">
                        <div className="h-6 w-6 rounded-full bg-amber-500/20 flex items-center justify-center text-[10px] text-amber-500 font-bold">L</div>
                        <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl rounded-tl-none text-[11px] text-amber-200 font-sans">استخدم كلاسات Tailwind مثل 'md:flex-row' و 'flex-col'. سأكتب لك الكود الآن...</div>
                      </div>
                   </div>
                </div>
              </div>

              <div className="p-4 border-t border-zinc-800 space-y-4 bg-zinc-950/40">
                <div className="relative group">
                  <MessageSquare className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input 
                    type="text" 
                    placeholder="اسأل لومينا عن الكود..." 
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pr-10 pl-4 text-xs text-zinc-200 outline-none focus:border-amber-500/30 transition-all font-sans"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Breadcrumbs Footer (Internal) */}
      <div className="h-6 bg-zinc-900/50 border-t border-zinc-800 px-4 flex items-center gap-2 text-[10px] font-bold text-zinc-600 font-sans">
        <span>src</span>
        <ChevronRight className="w-3 h-3" />
        <span>pages</span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-zinc-400">{activeFile}</span>
      </div>
    </div>
  );
}

function FileItem({ label, isFolder, active }: { label: string, isFolder?: boolean, active?: boolean, key?: string | number }) {
  return (
    <button className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs font-sans transition-all mr-2 ${
      active ? 'bg-amber-500/10 text-amber-500' : 'text-zinc-500 hover:bg-zinc-800/50 hover:text-zinc-300'
    }`}>
      {isFolder ? <ChevronRight className="w-3 h-3" /> : null}
      <span className={active ? 'font-bold' : ''}>{label}</span>
    </button>
  );
}
