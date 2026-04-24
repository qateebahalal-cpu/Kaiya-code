import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import { createServer as createViteServer } from 'vite';
import { GoogleGenerativeAI } from '@google/generative-ai';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initial Data
let tasks = [
  { id: '1', title: 'إعداد خطة المشروع', status: 'completed', priority: 'high', dueDate: '2024-04-25', projectId: 'p1', updatedAt: Date.now(), version: 1 },
  { id: '2', title: 'تصميم الواجهات', status: 'in-progress', priority: 'medium', dueDate: '2024-04-26', projectId: 'p1', updatedAt: Date.now(), version: 1 },
  { id: '3', title: 'مراجعة الكود', status: 'todo', priority: 'urgent', dueDate: '2024-04-27', projectId: 'p1', updatedAt: Date.now(), version: 1 },
];

let projects = [
  { id: 'p1', name: 'مشروع لومينا', color: '#f59e0b', description: 'تطوير تطبيق المهام الذكي', updatedAt: Date.now() }
];

// AI Service with Lazy Initialization
let genAI: GoogleGenerativeAI | null = null;
function getAIModel() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    return null;
  }
  
  if (!genAI) {
    genAI = new GoogleGenerativeAI(apiKey);
  }
  return genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.get('/api/tasks', (req, res) => {
    const filter = req.query.filter as string;
    let filteredTasks = tasks;
    
    if (filter === 'today') {
      const today = new Date().toISOString().split('T')[0];
      filteredTasks = tasks.filter(t => t.dueDate === today);
    } else if (filter === 'high-priority') {
      filteredTasks = tasks.filter(t => t.priority === 'high' || t.priority === 'urgent');
    } else if (filter === 'in-progress') {
      filteredTasks = tasks.filter(t => t.status === 'in-progress');
    }

    res.json(filteredTasks.map(t => ({
      ...t,
      projectName: projects.find(p => p.id === t.projectId)?.name
    })));
  });

  app.post('/api/tasks', (req, res) => {
    const { title, priority, dueDate } = req.body;
    const newTask = {
      id: uuidv4(),
      title,
      priority: priority || 'medium',
      status: 'todo',
      dueDate: dueDate || null,
      projectId: 'p1',
      updatedAt: Date.now(),
      version: 1
    };
    tasks.unshift(newTask);
    res.status(201).json(newTask);
  });

  app.patch('/api/tasks/:id', (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    const existingTask = tasks.find(t => t.id === id);
    if (!existingTask) return res.status(404).json({ error: 'Task not found' });

    const updatedTask = { 
      ...existingTask, 
      ...updates, 
      updatedAt: Date.now(),
      version: (existingTask.version || 0) + 1
    };
    tasks = tasks.map(t => t.id === id ? updatedTask : t);
    res.json(updatedTask);
  });

  // Sync Endpoints
  app.get('/api/tasks/sync', (req, res) => {
    const since = parseInt(req.query.since as string) || 0;
    const items = tasks.filter(t => t.updatedAt > since);
    res.json({
      items,
      timestamp: Date.now()
    });
  });

  app.post('/api/tasks/sync', (req, res) => {
    const { items: clientItems } = req.body;
    if (!Array.isArray(clientItems)) return res.status(400).json({ error: 'Invalid payload' });

    const results = {
      updated: [] as any[],
      rejected: [] as any[]
    };

    clientItems.forEach((clientItem: any) => {
      const serverItemIndex = tasks.findIndex(t => t.id === clientItem.id);
      
      if (serverItemIndex === -1) {
        // New item from client
        const newItem = {
          ...clientItem,
          updatedAt: clientItem.updatedAt || Date.now(),
          version: clientItem.version || 1
        };
        tasks.push(newItem);
        results.updated.push(newItem.id);
      } else {
        const serverItem = tasks[serverItemIndex];
        // Conflict resolution: Last Write Wins (based on updatedAt)
        if (!clientItem.updatedAt || clientItem.updatedAt > serverItem.updatedAt) {
          tasks[serverItemIndex] = {
            ...serverItem,
            ...clientItem,
            updatedAt: clientItem.updatedAt || Date.now(),
            version: Math.max(serverItem.version || 0, clientItem.version || 0) + 1
          };
          results.updated.push(serverItem.id);
        } else {
          results.rejected.push(serverItem.id);
        }
      }
    });

    res.json({
      success: true,
      results,
      timestamp: Date.now(),
      serverState: tasks // Returning full state for reconciliation
    });
  });

  app.get('/api/projects', (req, res) => {
    const projectsWithStats = projects.map(p => {
      const projectTasks = tasks.filter(t => t.projectId === p.id);
      return {
        ...p,
        taskCount: projectTasks.length,
        completedCount: projectTasks.filter(t => t.status === 'completed').length
      };
    });
    res.json(projectsWithStats);
  });

  app.post('/api/projects', (req, res) => {
    const { name, description, color } = req.body;
    const newProject = {
      id: `p${projects.length + 1}`,
      name,
      description,
      color: color || '#f59e0b',
      updatedAt: Date.now()
    };
    projects.push(newProject);
    res.status(201).json(newProject);
  });

  app.post('/api/ai/suggest', async (req, res) => {
    try {
      const { prompt } = req.body;
      const model = getAIModel();
      
      if (!model) {
        return res.json({ suggestion: "مرحباً! أنا أعمل حالياً في وضع عدم الاتصال بالذكاء الاصطناعي. يرجى التأكد من ضبط مفتاح GEMINI_API_KEY في إعدادات المنصة للحصول على اقتراحات ذكية." });
      }

      const tasksStr = tasks.map(t => `${t.title} (${t.priority}, ${t.status})`).join(', ');
      
      const fullPrompt = `أنت مساعد ذكي لتنظيم المهام. المهام الحالية للمستخدم هي: ${tasksStr}. السؤال: ${prompt || 'كيف أرتب يومي بناءً على مهامي؟'}. أجب باللغة العربية باختصار وذكاء.`;
      
      const result = await model.generateContent(fullPrompt);
      const response = await result.response;
      res.json({ suggestion: response.text() });
    } catch (error: any) {
      console.error('AI Error:', error);
      const isAuthError = error.message?.includes('API key not valid');
      res.status(500).json({ 
        error: isAuthError ? 'مفتاح API غير صالح' : 'فشل استدعاء الذكاء الاصطناعي',
        suggestion: "عذراً، يبدو أن هناك مشكلة في صلاحية مفتاح الذكاء الاصطناعي. يرجى مراجعة الإعدادات."
      });
    }
  });

  app.get('/api/productivity/insights', async (req, res) => {
    try {
      const completedTasks = tasks.filter(t => t.status === 'completed').length;
      const pendingTasks = tasks.filter(t => t.status !== 'completed').length;
      
      const weeklyStats = [
        { day: 'الأحد', completed: 4, pending: 2 },
        { day: 'الاثنين', completed: 6, pending: 1 },
        { day: 'الثلاثاء', completed: 3, pending: 5 },
        { day: 'الأربعاء', completed: 8, pending: 0 },
        { day: 'الخميس', completed: 5, pending: 3 },
        { day: 'الجمعة', completed: 2, pending: 1 },
        { day: 'السبت', completed: 1, pending: 0 },
      ];

      let aiTips = ["ركز على المهام عالية الأهمية أولاً", "خذ استراحة قصيرة كل 50 دقيقة", "رتب مكتبك لتحسين التركيز"];
      
      const model = getAIModel();
      if (model) {
        try {
          const tasksStr = tasks.map(t => `- ${t.title} [الأولوية: ${t.priority}]`).join('\n');
          const aiPrompt = `حلل قائمة المهام هذه وقدم 3 نصائح ذكية لزيادة الإنتاجية اليوم بناءً على توزيع الأولويات:\n${tasksStr}\nالرجاء الرد بتنسيق JSON: { "tips": ["نصيحة 1", "نصيحة 2", "نصيحة 3"] }`;
          
          const result = await model.generateContent(aiPrompt);
          const response = await result.response;
          const text = response.text().replace(/```json|```/g, '').trim();
          const parsed = JSON.parse(text);
          if (parsed.tips) aiTips = parsed.tips;
        } catch (e) {
          console.warn("AI Insights AI-call failed, using defaults.");
        }
      }

      res.json({
        totalCompleted: completedTasks,
        totalPending: pendingTasks,
        weeklyStats,
        aiTips
      });
    } catch (error: any) {
      console.error('Productivity API Error:', error);
      res.status(500).json({ error: 'فشل جلب بيانات الإنتاجية' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
