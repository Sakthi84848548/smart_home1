import React from 'react';
import { useApp } from '../store/AppContext';
import { Card, Button, Toggle } from './Common';
import { Clock, Plus, Lightbulb, Zap, DoorOpen, Camera, Trash2, Edit2, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const Automation: React.FC = () => {
  const { rules } = useApp();

  const typeIcons = {
    light: Lightbulb,
    energy: Zap,
    door: DoorOpen,
    camera: Camera,
  };

  const typeColors = {
    light: 'text-accent-cyan border-accent-cyan/30 bg-accent-cyan/10',
    energy: 'text-accent-red border-accent-red/30 bg-accent-red/10',
    door: 'text-accent-amber border-accent-amber/30 bg-accent-amber/10',
    camera: 'text-accent-purple border-accent-purple/30 bg-accent-purple/10',
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Automation Scheduler</h2>
          <p className="text-text-secondary text-sm">Create and manage intelligent rules for your building.</p>
        </div>
        <Button variant="primary" glow>
          <Plus size={18} />
          ADD NEW RULE
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {rules.map((rule, idx) => {
          const Icon = typeIcons[rule.type];
          return (
            <motion.div
              key={rule.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className={cn("flex flex-col gap-4 h-full", !rule.enabled && "opacity-60")}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center border", typeColors[rule.type])}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold tracking-wide">{rule.name}</h4>
                      <p className="text-[10px] text-text-dim uppercase tracking-widest font-mono">{rule.type} automation</p>
                    </div>
                  </div>
                  <Toggle checked={rule.enabled} onChange={() => {}} />
                </div>

                <div className="space-y-3 py-2">
                  <div className="bg-surface-2/50 p-3 rounded-xl border border-border space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                      <p className="text-xs font-bold text-text-primary">WHEN <span className="text-text-secondary font-normal">{rule.trigger}</span></p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-green" />
                      <p className="text-xs font-bold text-text-primary">THEN <span className="text-text-secondary font-normal">{rule.action}</span></p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-amber" />
                      <p className="text-xs font-bold text-text-primary">AT <span className="text-text-secondary font-normal">{rule.condition}</span></p>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] text-text-dim font-bold uppercase tracking-widest">
                    <Clock size={12} />
                    Last triggered: {rule.lastTriggered}
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg hover:bg-surface-2 text-text-secondary transition-colors">
                      <Edit2 size={14} />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-accent-red/10 text-accent-red transition-colors">
                      <Trash2 size={14} />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-accent-green/10 text-accent-green transition-colors">
                      <Play size={14} />
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}

        <Card className="border-dashed border-2 border-border flex flex-col items-center justify-center gap-4 text-text-dim hover:text-accent-cyan hover:border-accent-cyan/50 transition-all cursor-pointer group h-[280px]">
          <div className="w-12 h-12 rounded-full border-2 border-current flex items-center justify-center group-hover:scale-110 transition-transform">
            <Plus size={24} />
          </div>
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest block">Create New Rule</span>
            <span className="text-[10px] font-medium mt-1 block">Automate your lifestyle</span>
          </div>
        </Card>
      </div>
    </div>
  );
};
