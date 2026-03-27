import React from 'react';
import { Card, Button } from './Common';
import { BarChart3, Download, FileText, Calendar, TrendingUp, PieChart, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart as RePieChart, 
  Pie, 
  Cell 
} from 'recharts';

const energyData = [
  { day: 'Mon', usage: 12.5 },
  { day: 'Tue', usage: 11.2 },
  { day: 'Wed', usage: 14.8 },
  { day: 'Thu', usage: 10.5 },
  { day: 'Fri', usage: 13.2 },
  { day: 'Sat', usage: 18.5 },
  { day: 'Sun', usage: 16.0 },
];

const applianceData = [
  { name: 'AC', value: 45, color: 'var(--color-accent-cyan)' },
  { name: 'Fridge', value: 15, color: 'var(--color-accent-green)' },
  { name: 'Lights', value: 10, color: 'var(--color-accent-amber)' },
  { name: 'Entertainment', value: 20, color: 'var(--color-accent-purple)' },
  { name: 'Other', value: 10, color: 'var(--color-text-dim)' },
];

export const Reports: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">System Reports</h2>
          <p className="text-text-secondary text-sm">Detailed analytics and historical data for your smart building.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Download size={14} />
            EXPORT PDF
          </Button>
          <Button variant="secondary" size="sm">
            <FileText size={14} />
            EXPORT CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 text-accent-cyan flex items-center justify-center">
                <TrendingUp size={20} />
              </div>
              <h3 className="text-lg font-bold">Weekly Energy Consumption</h3>
            </div>
            <div className="flex items-center gap-2 text-xs text-text-dim">
              <Calendar size={14} />
              <span>Mar 19 - Mar 25, 2026</span>
            </div>
          </div>
          
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={energyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--color-text-dim)" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-text-dim)" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Bar dataKey="usage" fill="var(--color-accent-cyan)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent-green/10 text-accent-green flex items-center justify-center">
              <PieChart size={20} />
            </div>
            <h3 className="text-lg font-bold">Appliance Distribution</h3>
          </div>
          
          <div className="flex-1 min-h-[250px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={applianceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {applianceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2">
            {applianceData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-text-secondary">{item.name}</span>
                </div>
                <span className="font-mono font-bold">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-widest text-text-secondary">Security Log Summary</h3>
            <Activity size={16} className="text-accent-amber" />
          </div>
          <div className="space-y-4">
            {[
              { event: 'Main Door Access', user: 'Arjun Kumar', time: 'Today, 09:45 AM', status: 'Authorized' },
              { event: 'Garage Motion', user: 'System', time: 'Today, 08:12 AM', status: 'Alert' },
              { event: 'Guest PIN Used', user: 'Visitor', time: 'Yesterday, 04:30 PM', status: 'Authorized' },
              { event: 'Security Disarmed', user: 'Arjun Kumar', time: 'Yesterday, 07:15 AM', status: 'Authorized' },
            ].map((log, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-surface-2 rounded-xl border border-border">
                <div>
                  <p className="text-sm font-bold text-text-primary">{log.event}</p>
                  <p className="text-[10px] text-text-dim uppercase tracking-widest mt-0.5">{log.user} • {log.time}</p>
                </div>
                <span className={log.status === 'Authorized' ? 'text-accent-green' : 'text-accent-amber' + ' text-[10px] font-bold uppercase tracking-widest'}>
                  {log.status}
                </span>
              </div>
            ))}
          </div>
          <Button variant="ghost" size="sm" className="w-full">VIEW FULL SECURITY LOG</Button>
        </Card>

        <Card className="flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-text-secondary">Energy Efficiency Insights</h3>
          <div className="space-y-4">
            <div className="p-4 bg-accent-green/5 border border-accent-green/20 rounded-xl">
              <h4 className="text-sm font-bold text-accent-green mb-1">Optimal Performance</h4>
              <p className="text-xs text-text-secondary">Your building's energy efficiency has improved by 12% compared to last week.</p>
            </div>
            <div className="p-4 bg-accent-amber/5 border border-accent-amber/20 rounded-xl">
              <h4 className="text-sm font-bold text-accent-amber mb-1">Potential Savings</h4>
              <p className="text-xs text-text-secondary">Switching to 'Eco Mode' for the HVAC system could save approximately ₹450 this month.</p>
            </div>
            <div className="p-4 bg-accent-purple/5 border border-accent-purple/20 rounded-xl">
              <h4 className="text-sm font-bold text-accent-purple mb-1">Appliance Health</h4>
              <p className="text-xs text-text-secondary">Refrigerator power cycles are slightly irregular. Consider checking the door seal.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
