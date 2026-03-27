import React from 'react';
import { useApp } from '../store/AppContext';
import { Card, Button } from './Common';
import { DoorOpen, Lock, Unlock, Shield, AlertTriangle, Clock, User, Key } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const Access: React.FC = () => {
  const { doors, toggleDoor, lockDoor } = useApp();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Access & Door Control</h2>
          <p className="text-text-secondary text-sm">Monitor entry points and manage building security.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="danger" glow size="sm">
            <Lock size={14} />
            LOCK ALL
          </Button>
          <Button variant="secondary" size="sm">
            <Key size={14} />
            GUEST ACCESS
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {doors.map((door, idx) => (
          <motion.div
            key={door.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="flex flex-col gap-6 h-full relative overflow-hidden group">
              {door.open && (
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent-red/10 blur-3xl -mr-12 -mt-12 animate-pulse" />
              )}
              
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500",
                    door.open ? "bg-accent-red/20 text-accent-red glow-red" : 
                    door.locked ? "bg-surface-2 text-text-dim" : "bg-accent-green/20 text-accent-green glow-green"
                  )}>
                    <motion.div
                      animate={{ rotate: door.open ? 45 : 0 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    >
                      <DoorOpen size={24} />
                    </motion.div>
                  </div>
                  <div>
                    <h4 className="font-bold tracking-wide">{door.name}</h4>
                    <p className={cn(
                      "text-[10px] uppercase font-bold tracking-widest",
                      door.open ? "text-accent-red" : door.locked ? "text-text-dim" : "text-accent-green"
                    )}>
                      {door.open ? "Open" : door.locked ? "Locked" : "Unlocked"}
                    </p>
                  </div>
                </div>
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center border",
                  door.locked ? "border-accent-red/30 text-accent-red" : "border-accent-green/30 text-accent-green"
                )}>
                  {door.locked ? <Lock size={14} /> : <Unlock size={14} />}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button 
                  variant={door.open ? "danger" : "outline"} 
                  size="sm" 
                  onClick={() => toggleDoor(door.id)}
                  className="flex-1"
                >
                  {door.open ? "CLOSE" : "OPEN"}
                </Button>
                <Button 
                  variant={door.locked ? "primary" : "outline"} 
                  size="sm" 
                  onClick={() => lockDoor(door.id)}
                  className={cn("flex-1", door.locked ? "bg-accent-red text-white hover:bg-accent-red/80 glow-red" : "border-accent-green text-accent-green hover:bg-accent-green/10")}
                >
                  {door.locked ? "UNLOCK" : "LOCK"}
                </Button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] text-text-dim font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-1"><Clock size={10} /> Last Activity</span>
                  <span>{door.lastOpened}</span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-text-dim font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-1"><User size={10} /> Authorized By</span>
                  <span className="text-text-primary">{door.openedBy}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-[10px] text-text-dim uppercase font-bold mb-2 tracking-widest">Recent Access Log</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-text-secondary">● Locked</span>
                    <span className="text-text-dim font-mono">10:15 AM</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-accent-cyan">● Opened</span>
                    <span className="text-text-dim font-mono">09:45 AM</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-accent-red/20 bg-accent-red/5">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-accent-red/20 flex items-center justify-center text-accent-red glow-red shrink-0">
              <AlertTriangle size={32} />
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-accent-red">Emergency Lockdown Panel</h3>
                <p className="text-sm text-text-secondary">Immediately secure all entry points and activate building-wide alarm system.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button variant="danger" glow className="px-8 py-4 text-lg font-bold">
                  LOCK ALL DOORS IMMEDIATELY
                </Button>
                <Button variant="outline" className="border-accent-red text-accent-red hover:bg-accent-red/10 px-8 py-4 text-lg font-bold">
                  TRIGGER ALARM
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <Card className="flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-text-secondary">Visitor Access</h3>
          <p className="text-xs text-text-dim">Generate a temporary 6-digit PIN for guests or deliveries.</p>
          <div className="bg-surface-2 border border-border rounded-xl p-4 flex items-center justify-center">
            <span className="text-3xl font-mono font-bold tracking-[0.5em] text-accent-cyan text-glow-cyan">482 915</span>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" className="flex-1">SHARE LINK</Button>
            <Button variant="secondary" size="sm" className="flex-1">REVOKE</Button>
          </div>
          <p className="text-[10px] text-center text-text-dim uppercase font-bold">Expires in: 54 mins</p>
        </Card>
      </div>
    </div>
  );
};
