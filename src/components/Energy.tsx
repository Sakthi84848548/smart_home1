import React, { useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { Card, Button, Toggle } from './Common';
import { Zap, Snowflake, IceCream, Tv, Monitor, Waves, ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { cn } from '../lib/utils';

const data = [
  { time: '00:00', total: 1.2, ac: 0.8, other: 0.4 },
  { time: '04:00', total: 1.0, ac: 0.7, other: 0.3 },
  { time: '08:00', total: 2.5, ac: 1.5, other: 1.0 },
  { time: '12:00', total: 4.2, ac: 2.8, other: 1.4 },
  { time: '16:00', total: 3.8, ac: 2.5, other: 1.3 },
  { time: '20:00', total: 4.5, ac: 3.0, other: 1.5 },
  { time: '23:59', total: 1.5, ac: 1.0, other: 0.5 },
];

export const Energy: React.FC = () => {
  const { appliances, toggleAppliance } = useApp();

  const totalWatts = appliances.reduce((acc, a) => acc + (a.on ? a.watts : 0), 0);
  const totalKWh = appliances.reduce((acc, a) => acc + a.usageToday, 0);
  const totalCost = appliances.reduce((acc, a) => acc + a.costToday, 0);

  const iconMap: Record<string, any> = {
    Snowflake, IceCream, Tv, Monitor, Waves, Zap
  };

  const insights = [
    "🤖 AI Insight: Your AC is consuming 42% of total power today. Consider setting it to 26°C to save ₹180 this month.",
    "🤖 AI Insight: Refrigerator efficiency is optimal. No maintenance required.",
    "🤖 AI Insight: Peak usage detected between 7 PM - 9 PM. Shift heavy loads to morning hours.",
  ];

  const [insightIdx, setInsightIdx] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => setInsightIdx(prev => (prev + 1) % insights.length), 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 flex flex-col items-center justify-center py-8 gap-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-text-secondary">Current Consumption</h3>
          <div className="relative w-64 h-64 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle cx="128" cy="128" r="110" fill="none" stroke="var(--color-surface-2)" strokeWidth="12" />
              <motion.circle 
                cx="128" cy="128" r="110" fill="none" 
                stroke="var(--color-accent-cyan)" strokeWidth="12" 
                strokeDasharray="691"
                initial={{ strokeDashoffset: 691 }}
                animate={{ strokeDashoffset: 691 - (totalWatts / 5000) * 691 }}
                strokeLinecap="round"
                className="glow-cyan"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-mono font-bold text-text-primary">{(totalWatts / 1000).toFixed(2)}</span>
              <span className="text-sm font-bold text-accent-cyan tracking-widest">kW NOW</span>
            </div>
          </div>
          <div className="grid grid-cols-2 w-full gap-4 text-center">
            <div>
              <p className="text-[10px] text-text-dim uppercase font-bold">Today's Total</p>
              <p className="text-lg font-mono font-bold text-text-primary">{totalKWh.toFixed(1)} kWh</p>
            </div>
            <div>
              <p className="text-[10px] text-text-dim uppercase font-bold">Est. Monthly</p>
              <p className="text-lg font-mono font-bold text-text-primary">₹{totalCost.toFixed(0)}</p>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-widest text-text-secondary">Usage History (24h)</h3>
            <div className="flex gap-4 text-[10px] font-bold">
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-accent-cyan" /> AC</div>
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-accent-purple" /> TOTAL</div>
            </div>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-accent-cyan)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-accent-cyan)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="time" stroke="var(--color-text-dim)" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-text-dim)" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="total" stroke="var(--color-accent-cyan)" fillOpacity={1} fill="url(#colorTotal)" strokeWidth={2} />
                <Line type="monotone" dataKey="ac" stroke="var(--color-accent-purple)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="bg-accent-purple/5 border-accent-purple/20 overflow-hidden relative">
        <div className="flex items-center gap-4 py-2">
          <div className="w-10 h-10 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple shrink-0">
            <Info size={20} />
          </div>
          <AnimatePresence mode="wait">
            <motion.p 
              key={insightIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-sm font-medium text-text-primary"
            >
              {insights[insightIdx]}
            </motion.p>
          </AnimatePresence>
        </div>
        <motion.div 
          className="absolute bottom-0 left-0 h-0.5 bg-accent-purple"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {appliances.map((app) => {
          const Icon = iconMap[app.icon] || Zap;
          return (
            <Card key={app.id} className={cn("group transition-all", !app.on && "opacity-60")}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center transition-all",
                    app.on ? "bg-accent-cyan text-bg glow-cyan" : "bg-surface-2 text-text-dim"
                  )}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm tracking-wide">{app.name}</h4>
                    <p className="text-[10px] text-text-dim uppercase tracking-widest font-mono">{app.category}</p>
                  </div>
                </div>
                <Toggle checked={app.on} onChange={() => toggleAppliance(app.id)} />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-surface-2/50 p-2 rounded-lg border border-border">
                  <p className="text-[10px] text-text-dim uppercase font-bold mb-1">Current Draw</p>
                  <p className="text-lg font-mono font-bold text-text-primary">{app.watts.toFixed(0)}<span className="text-xs ml-1 text-text-secondary">W</span></p>
                </div>
                <div className="bg-surface-2/50 p-2 rounded-lg border border-border">
                  <p className="text-[10px] text-text-dim uppercase font-bold mb-1">Amperage</p>
                  <p className="text-lg font-mono font-bold text-text-primary">{app.amps.toFixed(1)}<span className="text-xs ml-1 text-text-secondary">A</span></p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-text-dim font-bold uppercase tracking-widest">
                  <span>Daily Usage</span>
                  <span>{app.usageToday.toFixed(1)} / {app.limit} kWh</span>
                </div>
                <div className="h-1.5 w-full bg-surface-2 rounded-full overflow-hidden border border-border">
                  <motion.div 
                    className={cn(
                      "h-full transition-all",
                      app.usageToday > app.limit * 0.8 ? "bg-accent-red glow-red" : "bg-accent-green glow-green"
                    )}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (app.usageToday / app.limit) * 100)}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono font-bold">
                  <span className="text-text-dim uppercase">Cost Today</span>
                  <span className="text-accent-cyan">₹{app.costToday.toFixed(2)}</span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
