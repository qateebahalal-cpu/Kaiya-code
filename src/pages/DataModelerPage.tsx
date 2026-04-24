import React, { useState } from 'react';
import { 
  Database, Table as TableIcon, Plus, Save, 
  Trash2, Link as LinkIcon, RefreshCw, Code,
  Brain, FileJson, Share2, ShieldCheck, X
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  DndContext, 
  useDraggable, 
  MouseSensor, 
  TouchSensor, 
  useSensor, 
  useSensors,
  DragOverlay
} from '@dnd-kit/core';
import { restrictToWindowEdges } from '@dnd-kit/modifiers';

interface Entity {
  id: string;
  name: string;
  fields: string[];
  color: string;
  position: { x: number; y: number };
}

export function DataModelerPage() {
  const [entities, setEntities] = useState<Entity[]>([
    { id: '1', name: 'users', fields: ['id (uuid)', 'email (string)', 'name (string)', 'password (hash)'], color: 'border-blue-500', position: { x: 100, y: 100 } },
    { id: '2', name: 'projects', fields: ['id (uuid)', 'name (string)', 'userId (ref)', 'color (hex)'], color: 'border-amber-500', position: { x: 450, y: 150 } },
    { id: '3', name: 'tasks', fields: ['id (uuid)', 'title (text)', 'status (enum)', 'projectId (ref)'], color: 'border-green-500', position: { x: 250, y: 400 } },
  ]);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 10,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, delta } = event;
    setEntities((prev) => 
      prev.map((entity) => 
        entity.id === active.id 
          ? { 
              ...entity, 
              position: { 
                x: entity.position.x + delta.x, 
                y: entity.position.y + delta.y 
              } 
            } 
          : entity
      )
    );
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-blue-500 mb-2">
            <Database className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] font-sans">المهندس البصري لقواعد البيانات</span>
          </div>
          <h1 className="text-3xl font-black text-zinc-100 font-sans tracking-tight">نمذجة البيانات</h1>
          <p className="text-zinc-500 font-sans text-sm">صمم هيكل بياناتك بصرياً وسيقوم لومينا بتوليد كود الـ ORM والترحيلات تلقائياً.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold border border-zinc-700 hover:border-zinc-500 transition-all font-sans">
            <FileJson className="w-4 h-4" />
            تصدير SQL
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-500 text-black text-xs font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-400 transition-all font-sans">
            <Save className="w-4 h-4" />
            حفظ وتوليد الكود
          </button>
        </div>
      </div>

      {/* Modeler Canvas Area */}
      <div className="flex-1 relative rounded-[2.5rem] border border-zinc-800 bg-zinc-950/40 bg-[radial-gradient(rgba(24,24,27,0.8)_1px,transparent_1px)] bg-[size:24px_24px] overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none" />
        
        <DndContext 
          sensors={sensors} 
          onDragEnd={handleDragEnd} 
          modifiers={[restrictToWindowEdges]}
        >
          <div className="absolute inset-0">
            {entities.map((entity) => (
              <DraggableEntity key={entity.id} entity={entity} />
            ))}
          </div>
        </DndContext>

        {/* Floating Controls */}
        <div className="absolute bottom-6 left-6 flex items-center gap-3">
          <div className="p-2 bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-xl flex gap-2">
            <ControlBtn icon={<Plus className="w-4 h-4" />} />
            <ControlBtn icon={<Trash2 className="w-4 h-4" />} />
            <ControlBtn icon={<LinkIcon className="w-4 h-4" />} />
          </div>
          <div className="px-4 py-2 bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-xl text-[10px] font-bold text-zinc-500">
             Grid: 24px
          </div>
        </div>

        <div className="absolute top-6 right-6">
           <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 backdrop-blur rounded-full text-[10px] font-bold text-blue-400 flex items-center gap-2">
              <RefreshCw className="w-3 h-3 animate-reverse-spin" />
              تمت مزامنة 12 علاقة
           </div>
        </div>
      </div>

      {/* AI Assistant for Modeler */}
      <div className="p-6 rounded-3xl border border-zinc-800 bg-zinc-900/40 backdrop-blur flex items-center justify-between">
         <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Brain className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-zinc-100 font-sans">اقتراح ذكي للهيكلية</h4>
              <p className="text-xs text-zinc-500 font-sans">اكتشف لومينا أنك قد تحتاج لجدول 'tags' لرفع كفاءة تصفية المهام.</p>
            </div>
         </div>
         <button className="px-5 py-2 rounded-lg bg-zinc-800 text-xs font-bold text-white hover:bg-zinc-700 transition-all">تطبيق الاقتراح</button>
      </div>
    </div>
  );
}

function DraggableEntity({ entity, ...props }: { entity: Entity, [key: string]: any }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: entity.id,
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={{
        position: 'absolute',
        top: entity.position.y,
        left: entity.position.x,
        ...style,
        zIndex: isDragging ? 100 : 1,
      }}
      {...attributes}
      {...listeners}
      className={`w-64 rounded-2xl bg-zinc-900 border-t-4 ${entity.color} shadow-2xl overflow-hidden cursor-move touch-none ${isDragging ? 'opacity-80 scale-105 shadow-blue-500/20' : ''}`}
    >
      <div className="p-4 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TableIcon className="w-4 h-4 text-zinc-400" />
          <span className="text-sm font-bold text-zinc-100 font-sans">{entity.name}</span>
        </div>
        <div className="flex gap-1">
          <div className="h-2 w-2 rounded-full bg-zinc-700" />
          <div className="h-2 w-2 rounded-full bg-zinc-700" />
        </div>
      </div>
      <div className="p-4 space-y-2 pb-6">
        {entity.fields.map((field, idx) => (
          <div key={idx} className="flex items-center justify-between text-xs font-sans">
            <span className="text-zinc-300">{field.split(' ')[0]}</span>
            <span className="text-zinc-600 italic">{field.split(' ')[1]}</span>
          </div>
        ))}
        <button className="w-full mt-4 py-2 rounded-xl bg-zinc-800/50 border border-zinc-800 text-[10px] font-bold text-zinc-500 hover:text-zinc-300 hover:border-zinc-700 transition-all">
          + إضافة حقل
        </button>
      </div>
    </div>
  );
}

function ControlBtn({ icon }: any) {
  return (
    <button className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-zinc-200 transition-all">
      {icon}
    </button>
  );
}
