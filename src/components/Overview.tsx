import React from 'react';
import { useApp } from '../store/AppContext';
import { Card, PulseRing, Button } from './Common';
import { Lightbulb, Zap, DoorOpen, Shield, Users, Activity, ArrowUpRight, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Overview: React.FC = () => {
  const { rooms, appliances, doors, events, system, setSecurityMode } = useApp();

  const activeLights = rooms.filter(r => r.lightOn).length;
  const totalPower = appliances.reduce((acc, a) => acc + (a.on ? a.watts : 0), 0) / 1000;
  const openDoors = doors.filter(d => d.open).length;

  const stats = [
    { label: 'Active Lights', value: `${activeLights}/${rooms.length}`, icon: Lightbulb, color: 'cyan', sub: 'Lights ON' },
    { label: 'Total Power', value: `${totalPower.toFixed(2)} kW`, icon: Zap, color: totalPower > 4 ? 'red' : totalPower > 2 ? 'amber' : 'green', sub: 'Current Draw' },
    { label: 'Doors Status', value: openDoors > 0 ? `${openDoors} Open` : 'All Locked', icon: DoorOpen, color: openDoors > 0 ? 'red' : 'green', sub: 'Security Check' },
    { label: 'Security Mode', value: system.securityMode, icon: Shield, color: system.securityMode === 'HOME' ? 'green' : 'amber', sub: 'System State' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="flex items-center gap-4 group hover:scale-[1.02] transition-transform">
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center transition-all",
                stat.color === 'cyan' && "bg-accent-cyan/10 text-accent-cyan group-hover:glow-cyan",
                stat.color === 'green' && "bg-accent-green/10 text-accent-green group-hover:glow-green",
                stat.color === 'amber' && "bg-accent-amber/10 text-accent-amber shadow-[0_0_15px_rgba(255,179,0,0.2)]",
                stat.color === 'red' && "bg-accent-red/10 text-accent-red group-hover:glow-red",
              )}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-xs text-text-dim uppercase tracking-widest font-bold">{stat.label}</p>
                <p className="text-xl font-mono font-bold text-text-primary">{stat.value}</p>
                <p className="text-[10px] text-text-secondary">{stat.sub}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold tracking-tight">Floor Plan Visual Map</h3>
            <div className="flex gap-2">
              <div className="flex items-center gap-1.5 text-[10px] text-text-secondary">
                <div className="w-2 h-2 rounded-full bg-accent-cyan glow-cyan" />
                <span>LIGHT ON</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-text-secondary">
                <div className="w-2 h-2 rounded-full bg-accent-red glow-red" />
                <span>MOTION</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 relative min-h-[400px] bg-surface-2/50 rounded-xl border border-border overflow-hidden p-8">
            <svg viewBox="0 0 800 500" className="w-full h-full drop-shadow-[0_0_30px_rgba(0,229,255,0.05)]">
              {/* Simplified Floor Plan SVG */}
              <g className="rooms">
                {/* Garage */}
                <rect x="50" y="50" width="200" height="150" className={cn("transition-all duration-500", rooms.find(r => r.id === 'garage')?.lightOn ? "fill-accent-cyan/20 stroke-accent-cyan" : "fill-surface stroke-border")} strokeWidth="2" />
                <text x="150" y="130" textAnchor="middle" className="fill-text-secondary text-[12px] font-bold uppercase tracking-widest">Garage</text>
                
                {/* Kitchen */}
                <rect x="250" y="50" width="250" height="150" className={cn("transition-all duration-500", rooms.find(r => r.id === 'kitchen')?.lightOn ? "fill-accent-cyan/20 stroke-accent-cyan" : "fill-surface stroke-border")} strokeWidth="2" />
                <text x="375" y="130" textAnchor="middle" className="fill-text-secondary text-[12px] font-bold uppercase tracking-widest">Kitchen</text>

                {/* Master Bedroom */}
                <rect x="500" y="50" width="250" height="200" className={cn("transition-all duration-500", rooms.find(r => r.id === 'master')?.lightOn ? "fill-accent-cyan/20 stroke-accent-cyan" : "fill-surface stroke-border")} strokeWidth="2" />
                <text x="625" y="150" textAnchor="middle" className="fill-text-secondary text-[12px] font-bold uppercase tracking-widest">Master Bed</text>

                {/* Living Room */}
                <rect x="50" y="200" width="450" height="250" className={cn("transition-all duration-500", rooms.find(r => r.id === 'living')?.lightOn ? "fill-accent-cyan/20 stroke-accent-cyan" : "fill-surface stroke-border")} strokeWidth="2" />
                <text x="275" y="330" textAnchor="middle" className="fill-text-secondary text-[12px] font-bold uppercase tracking-widest">Living Room</text>

                {/* Office */}
                <rect x="500" y="250" width="150" height="200" className={cn("transition-all duration-500", rooms.find(r => r.id === 'office')?.lightOn ? "fill-accent-cyan/20 stroke-accent-cyan" : "fill-surface stroke-border")} strokeWidth="2" />
                <text x="575" y="350" textAnchor="middle" className="fill-text-secondary text-[12px] font-bold uppercase tracking-widest">Office</text>

                {/* Bathroom */}
                <rect x="650" y="250" width="100" height="200" className={cn("transition-all duration-500", rooms.find(r => r.id === 'bathroom')?.lightOn ? "fill-accent-cyan/20 stroke-accent-cyan" : "fill-surface stroke-border")} strokeWidth="2" />
                <text x="700" y="350" textAnchor="middle" className="fill-text-secondary text-[10px] font-bold uppercase tracking-widest" transform="rotate(-90, 700, 350)">Bath</text>
              </g>

              {/* Motion Indicators */}
              {rooms.map(room => room.motion && (
                <g key={`motion-${room.id}`}>
                  {room.id === 'living' && <circle cx="275" cy="300" r="8" className="fill-accent-red animate-pulse glow-red" />}
                  {room.id === 'office' && <circle cx="575" cy="320" r="8" className="fill-accent-red animate-pulse glow-red" />}
                  {room.id === 'kitchen' && <circle cx="375" cy="100" r="8" className="fill-accent-red animate-pulse glow-red" />}
                </g>
              ))}
            </svg>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="flex flex-col gap-4 h-[300px]">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-widest text-text-secondary">Recent Activity</h3>
              <Activity size={16} className="text-accent-cyan" />
            </div>
            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              <AnimatePresence initial={false}>
                {events.map((event) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={cn(
                      "p-3 rounded-lg bg-surface-2 border-l-2 text-xs flex gap-3",
                      event.type === 'light' && "border-accent-cyan",
                      event.type === 'door' && "border-accent-amber",
                      event.type === 'energy' && "border-accent-red",
                      event.type === 'camera' && "border-accent-purple",
                    )}
                  >
                    <div className="mt-0.5">
                      {event.type === 'light' && <Lightbulb size={14} className="text-accent-cyan" />}
                      {event.type === 'door' && <DoorOpen size={14} className="text-accent-amber" />}
                      {event.type === 'energy' && <Zap size={14} className="text-accent-red" />}
                      {event.type === 'camera' && <Camera size={14} className="text-accent-purple" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-text-primary leading-tight">{event.message}</p>
                      <p className="text-[10px] text-text-dim mt-1 font-mono uppercase">{event.timestamp}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </Card>

          <Card className="bg-accent-purple/5 border-accent-purple/20">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple">
                <Shield size={20} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-accent-purple">Security Alert Mode</h4>
                <p className="text-xs text-text-secondary mt-1">Intrusion alert is currently active for all external entry points.</p>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="danger" className="flex-1">DISARM</Button>
                  <Button size="sm" variant="secondary" className="flex-1">DETAILS</Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Button variant="danger" glow className="h-16 text-lg font-bold">
          <Shield size={24} />
          LOCK ALL DOORS
        </Button>
        <Button variant="secondary" className="h-16 text-lg font-bold border-accent-amber/30 text-accent-amber">
          <Shield size={24} />
          AWAY MODE
        </Button>
        <Button variant="secondary" className="h-16 text-lg font-bold border-accent-cyan/30 text-accent-cyan">
          <Lightbulb size={24} />
          ALL LIGHTS OFF
        </Button>
        <Button variant="danger" className="h-16 text-lg font-bold bg-transparent border-2 border-accent-red text-accent-red hover:bg-accent-red/10">
          <Activity size={24} />
          PANIC ALARM
        </Button>
      </div>
    </div>
  );
};
