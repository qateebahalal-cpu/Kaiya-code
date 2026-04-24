import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send } from 'lucide-react';

export function AIPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const getAISuggestion = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    try {
      const response = await fetch('/api/ai/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      setSuggestion(data.suggestion);
    } catch (error) {
      console.error('AI error:', error);
      setSuggestion('عذراً، حدث خطأ أثناء الاتصال بالذكاء الاصطناعي.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 border-r border-zinc-800 bg-zinc-900/30 px-3 text-sm text-amber-400 hover:bg-zinc-800/50 transition-all"
            title="مساعد لومينا الذكي"
          >
            <Sparkles className="w-5 h-5" />
          </motion.button>
        )}

        {isOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="border-r border-zinc-800 bg-zinc-900/80 backdrop-blur-xl flex flex-col h-full"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 p-4">
              <h3 className="font-semibold text-zinc-100 flex items-center gap-2 font-sans">
                <Sparkles className="w-4 h-4 text-amber-400" />
                مساعد لومينا
              </h3>
              <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-zinc-300">
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="rounded-lg bg-zinc-800/50 p-3 text-sm text-zinc-300 font-sans leading-relaxed">
                👋 مرحباً! أنا مساعدك الذكي. يمكنني مساعدتك في تحليل إنتاجيتك واقتراح تحسينات.
              </div>
              
              {suggestion && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg bg-amber-500/10 border border-amber-500/20 p-3 text-sm text-amber-200 font-sans leading-relaxed shadow-sm"
                >
                  {suggestion}
                </motion.div>
              )}

              {isLoading && (
                <div className="flex justify-center p-4">
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-700 border-t-amber-500" />
                </div>
              )}
            </div>

            <div className="border-t border-zinc-800 p-4 bg-zinc-900/50">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && getAISuggestion()}
                  placeholder="اسألني عن مهامك..."
                  className="flex-1 rounded-lg bg-zinc-800 px-3 py-2 text-sm text-zinc-200 placeholder-zinc-500 outline-none focus:ring-2 focus:ring-amber-500/50 font-sans"
                />
                <button
                  onClick={getAISuggestion}
                  disabled={isLoading}
                  className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-medium text-black hover:bg-amber-400 transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
