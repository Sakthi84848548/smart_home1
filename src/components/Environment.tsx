import React from 'react';
import { useApp } from '../store/AppContext';
import { Card } from './Common';
import { Thermometer, Droplets, Wind, Activity, Gauge, CloudRain } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const Environment: React.FC = () => {
  const { rooms } = useApp();

  const avgTemp = rooms.reduce((acc, r) => acc + r.temp, 0) / rooms.length;
  const avgHum = rooms.reduce((acc, r) => acc + r.humidity, 0) / rooms.length;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 text-accent-cyan flex items-center justify-center glow-cyan">
            <Thermometer size={24} />
          </div>
          <div>
            <p className="text-xs text-text-dim uppercase tracking-widest font-bold">Avg Temperature</p>
            <p className="text-2xl font-mono font-bold text-text-primary">{avgTemp.toFixed(1)}°C</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent-purple/10 text-accent-purple flex items-center justify-center shadow-[0_0_15px_rgba(157,111,255,0.2)]">
            <Droplets size={24} />
          </div>
          <div>
            <p className="text-xs text-text-dim uppercase tracking-widest font-bold">Avg Humidity</p>
            <p className="text-2xl font-mono font-bold text-text-primary">{avgHum.toFixed(0)}%</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent-green/10 text-accent-green flex items-center justify-center glow-green">
            <Wind size={24} />
          </div>
          <div>
            <p className="text-xs text-text-dim uppercase tracking-widest font-bold">Air Quality</p>
            <p className="text-2xl font-mono font-bold text-text-primary">EXCELLENT</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {rooms.map((room, idx) => (
          <motion.div
            key={room.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="font-bold tracking-wide">{room.name}</h4>
                <Activity size={16} className="text-text-dim" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] text-text-dim font-bold uppercase tracking-widest">
                    <Thermometer size={12} className="text-accent-cyan" />
                    Temp
                  </div>
                  <p className="text-xl font-mono font-bold text-text-primary">{room.temp.toFixed(1)}°C</p>
                  <div className="h-1 w-full bg-surface-2 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-accent-cyan"
                      initial={{ width: 0 }}
                      animate={{ width: `${(room.temp / 40) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] text-text-dim font-bold uppercase tracking-widest">
                    <Droplets size={12} className="text-accent-purple" />
                    Humidity
                  </div>
                  <p className="text-xl font-mono font-bold text-text-primary">{room.humidity.toFixed(0)}%</p>
                  <div className="h-1 w-full bg-surface-2 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-accent-purple"
                      initial={{ width: 0 }}
                      animate={{ width: `${room.humidity}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-text-dim uppercase font-bold mb-1">CO2 Level</p>
                  <p className="text-sm font-mono font-bold text-text-primary">{room.co2} <span className="text-[10px] text-text-dim">ppm</span></p>
                </div>
                <div>
                  <p className="text-[10px] text-text-dim uppercase font-bold mb-1">Comfort</p>
                  <p className="text-sm font-mono font-bold text-accent-green">94/100</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="bg-surface-2/30 border-accent-cyan/20">
        <div className="flex flex-col md:flex-row items-center gap-8 py-4">
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 rounded-full border-4 border-accent-cyan/30 flex items-center justify-center relative">
              <div className="absolute inset-0 border-4 border-accent-cyan rounded-full border-t-transparent animate-spin" />
              <span className="text-2xl font-mono font-bold">24.0</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-dim">Master Thermostat</span>
          </div>

          <div className="flex-1 space-y-4 w-full">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">HVAC Intelligent Control</h3>
              <div className="flex gap-2">
                <div className="px-3 py-1 rounded-full bg-accent-cyan/10 text-accent-cyan text-[10px] font-bold uppercase tracking-widest border border-accent-cyan/20">Cooling Active</div>
                <div className="px-3 py-1 rounded-full bg-surface-2 text-text-dim text-[10px] font-bold uppercase tracking-widest border border-border">Fan: Auto</div>
              </div>
            </div>
            <p className="text-sm text-text-secondary">System is maintaining optimal comfort based on current occupancy and external weather conditions (32°C Sunny).</p>
            <div className="flex gap-4">
              <div className="flex-1 h-2 bg-surface-2 rounded-full relative">
                <div className="absolute left-1/2 -translate-x-1/2 -top-2 w-4 h-6 bg-accent-cyan rounded-md glow-cyan cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
