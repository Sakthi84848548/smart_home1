import React from 'react';
import { useApp } from '../store/AppContext';
import { Card, Toggle, Button } from './Common';
import { Lightbulb, Users, Clock, Zap, Sliders } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const Lighting: React.FC = () => {
  const { rooms, toggleLight, setRoomMode, setBrightness } = useApp();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Lighting Control</h2>
          <p className="text-text-secondary text-sm">Manage illumination and automation across all rooms.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">ALL ON</Button>
          <Button variant="outline" size="sm">ALL OFF</Button>
          <Button variant="secondary" size="sm">SET ALL AUTO</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {rooms.map((room, idx) => (
          <motion.div
            key={room.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card glow={room.lightOn} className={cn("flex flex-col gap-4 h-full", !room.lightOn && "opacity-80")}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center transition-all",
                    room.lightOn ? "bg-accent-cyan text-bg glow-cyan" : "bg-surface-2 text-text-dim"
                  )}>
                    <Lightbulb size={20} />
                  </div>
                  <h4 className="font-bold tracking-wide">{room.name}</h4>
                </div>
                <Toggle checked={room.lightOn} onChange={() => toggleLight(room.id)} />
              </div>

              <div className="space-y-3 py-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-text-dim flex items-center gap-1.5">
                    <Users size={12} />
                    Motion Sensor
                  </span>
                  <span className={cn(
                    "font-bold uppercase tracking-widest",
                    room.motion ? "text-accent-red" : "text-text-dim"
                  )}>
                    {room.motion ? "● Detected" : "Clear"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-dim flex items-center gap-1.5">
                    <Sliders size={12} />
                    Control Mode
                  </span>
                  <div className="flex bg-surface-2 rounded-lg p-0.5 border border-border">
                    <button 
                      onClick={() => setRoomMode(room.id, 'AUTO')}
                      className={cn(
                        "px-2 py-1 text-[10px] font-bold rounded-md transition-all",
                        room.mode === 'AUTO' ? "bg-accent-cyan text-bg" : "text-text-secondary"
                      )}
                    >
                      AUTO
                    </button>
                    <button 
                      onClick={() => setRoomMode(room.id, 'MANUAL')}
                      className={cn(
                        "px-2 py-1 text-[10px] font-bold rounded-md transition-all",
                        room.mode === 'MANUAL' ? "bg-accent-cyan text-bg" : "text-text-secondary"
                      )}
                    >
                      MANUAL
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] text-text-dim font-bold uppercase tracking-widest">
                    <span>Brightness</span>
                    <span>{room.brightness}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-2 rounded-full overflow-hidden border border-border">
                    <motion.div 
                      className="h-full bg-accent-cyan glow-cyan"
                      initial={{ width: 0 }}
                      animate={{ width: `${room.brightness}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-3 border-t border-border flex items-center justify-between text-[10px] font-mono text-text-dim uppercase">
                <div className="flex items-center gap-1">
                  <Clock size={10} />
                  <span>{room.lastChanged}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap size={10} />
                  <span>{room.usageToday} kWh</span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
