import React, { useState } from 'react';
import { Card, Button } from './Common';
import { Camera, Maximize2, Video, Mic, Radio, Shield, Settings, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface CameraItem {
  id: string;
  name: string;
  online: boolean;
  motion: boolean;
  recording: boolean;
}

export const Cameras: React.FC = () => {
  const [cameras] = useState<CameraItem[]>([
    { id: 'c1', name: 'Front Door Cam', online: true, motion: false, recording: true },
    { id: 'c2', name: 'Backyard Cam', online: true, motion: true, recording: true },
    { id: 'c3', name: 'Living Room Cam', online: true, motion: false, recording: false },
    { id: 'c4', name: 'Garage Cam', online: true, motion: false, recording: true },
    { id: 'c5', name: 'Main Gate Cam', online: false, motion: false, recording: false },
  ]);

  const [selectedCam, setSelectedCam] = useState<CameraItem | null>(null);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Surveillance Center</h2>
          <p className="text-text-secondary text-sm">Live high-definition feeds from all building security cameras.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Radio size={14} />
            NIGHT VISION
          </Button>
          <Button variant="secondary" size="sm">
            <Settings size={14} />
            CONFIG
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {cameras.map((cam, idx) => (
          <motion.div
            key={cam.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className={cn(
              "p-0 overflow-hidden flex flex-col h-[280px] border-2 transition-all duration-500",
              cam.motion ? "border-accent-amber glow-amber" : "border-border",
              !cam.online && "grayscale opacity-50"
            )}>
              <div className="relative flex-1 bg-black group cursor-pointer" onClick={() => setSelectedCam(cam)}>
                {/* Simulated Camera Feed */}
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/cam'+idx+'/800/600')] bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity" />
                <div className="scanline" />
                
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <div className="glass px-2 py-1 rounded-md flex items-center gap-2">
                    <Camera size={12} className="text-accent-cyan" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{cam.name}</span>
                  </div>
                </div>

                <div className="absolute top-3 right-3 flex gap-2">
                  {cam.online ? (
                    <div className="flex items-center gap-1.5 bg-black/50 px-2 py-1 rounded-md">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-red animate-pulse" />
                      <span className="text-[10px] font-bold text-white uppercase tracking-widest">LIVE</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 bg-accent-red/20 px-2 py-1 rounded-md">
                      <AlertCircle size={10} className="text-accent-red" />
                      <span className="text-[10px] font-bold text-accent-red uppercase tracking-widest">OFFLINE</span>
                    </div>
                  )}
                </div>

                {cam.motion && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="border-2 border-accent-amber w-32 h-32 rounded-lg animate-ping opacity-50" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass px-3 py-1 rounded-full border-accent-amber text-accent-amber text-[10px] font-bold uppercase tracking-widest">
                      Motion Detected
                    </div>
                  </div>
                )}

                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="sm" variant="ghost" className="bg-black/50 p-2 rounded-full">
                    <Maximize2 size={16} />
                  </Button>
                </div>
              </div>

              <div className="h-12 glass border-t border-border flex items-center justify-between px-4">
                <div className="flex items-center gap-4">
                  <button className="text-text-secondary hover:text-accent-cyan transition-colors">
                    <Video size={16} />
                  </button>
                  <button className="text-text-secondary hover:text-accent-cyan transition-colors">
                    <Mic size={16} />
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-text-dim">REC: {cam.recording ? "ON" : "OFF"}</span>
                  <div className={cn("w-1.5 h-1.5 rounded-full", cam.recording ? "bg-accent-red glow-red" : "bg-text-dim")} />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}

        <Card className="border-dashed border-2 border-border flex flex-col items-center justify-center gap-4 text-text-dim hover:text-accent-cyan hover:border-accent-cyan/50 transition-all cursor-pointer group">
          <div className="w-12 h-12 rounded-full border-2 border-current flex items-center justify-center group-hover:scale-110 transition-transform">
            <Camera size={24} />
          </div>
          <span className="text-sm font-bold uppercase tracking-widest">Add New Camera</span>
        </Card>
      </div>

      <AnimatePresence>
        {selectedCam && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] glass flex items-center justify-center p-4 sm:p-10"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-5xl aspect-video bg-black rounded-3xl border border-accent-cyan/30 overflow-hidden relative shadow-[0_0_100px_rgba(0,229,255,0.2)]"
            >
              <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/cam-large/1920/1080')] bg-cover bg-center opacity-60" />
              <div className="scanline" />
              
              <div className="absolute top-6 left-6 flex items-center gap-4">
                <h3 className="text-2xl font-bold tracking-tight text-white">{selectedCam.name}</h3>
                <div className="flex items-center gap-2 bg-accent-red px-3 py-1 rounded-full glow-red">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span className="text-xs font-bold text-white uppercase tracking-widest">LIVE FEED</span>
                </div>
              </div>

              <button 
                onClick={() => setSelectedCam(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full glass border border-border flex items-center justify-center text-white hover:bg-accent-red transition-colors"
              >
                <Maximize2 size={20} className="rotate-45" />
              </button>

              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4">
                <Button variant="secondary" className="bg-black/60 border-white/20 px-6 py-3">SNAPSHOT</Button>
                <Button variant="danger" glow className="px-8 py-3">RECORDING</Button>
                <Button variant="secondary" className="bg-black/60 border-white/20 px-6 py-3">AUDIO ON</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
