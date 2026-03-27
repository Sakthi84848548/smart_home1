import React, { useState, useEffect } from 'react';
import { useApp } from '../store/AppContext';
import { 
  LayoutDashboard, 
  Lightbulb, 
  Zap, 
  DoorOpen, 
  Camera, 
  Thermometer, 
  Clock, 
  BarChart3, 
  Settings,
  Bell,
  Sun,
  User,
  ChevronLeft,
  ChevronRight,
  Wifi,
  Shield,
  Search,
  LogOut
} from 'lucide-react';
import { cn } from '../lib/utils';
import { PulseRing, Button } from './Common';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const { system } = useApp();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav className="h-16 glass border-b border-border flex items-center justify-between px-6 z-50">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-accent-cyan flex items-center justify-center glow-cyan">
          <div className="w-4 h-4 rounded-full bg-bg" />
        </div>
        <span className="text-xl font-bold tracking-wider text-glow-cyan">NEXUS <span className="text-text-secondary font-light">HOME</span></span>
      </div>

      <div className="hidden md:flex items-center gap-8 font-mono text-sm text-text-secondary">
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-accent-cyan" />
          <span>{time.toLocaleTimeString([], { hour12: false })}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-text-dim">CHENNAI</span>
          <Sun size={14} className="text-accent-amber" />
          <span className="text-text-primary">32°C</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative cursor-pointer group">
          <Bell size={20} className="text-text-secondary group-hover:text-accent-cyan transition-colors" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-red text-[10px] flex items-center justify-center rounded-full text-white font-bold animate-bounce">3</span>
        </div>
        
        <div className="h-8 w-[1px] bg-border mx-2" />
        
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-text-primary group-hover:text-accent-cyan transition-colors">Arjun Kumar</p>
            <p className="text-[10px] text-text-dim uppercase tracking-widest">Administrator</p>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-accent-cyan/30 p-0.5 overflow-hidden group-hover:border-accent-cyan transition-all">
            <img 
              src="https://picsum.photos/seed/arjun/100/100" 
              alt="Avatar" 
              className="w-full h-full rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

interface SidebarProps {
  activeSection: string;
  setActiveSection: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'lighting', label: 'Lighting', icon: Lightbulb },
    { id: 'energy', label: 'Energy', icon: Zap },
    { id: 'access', label: 'Access & Doors', icon: DoorOpen },
    { id: 'cameras', label: 'Cameras', icon: Camera },
    { id: 'environment', label: 'Environment', icon: Thermometer },
    { id: 'automation', label: 'Automation', icon: Clock },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className={cn(
      "glass border-r border-border flex flex-col transition-all duration-300 z-40 relative",
      collapsed ? "w-20" : "w-64"
    )}>
      <button 
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full glass border border-border flex items-center justify-center text-accent-cyan hover:bg-surface-2 transition-colors z-50"
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      <div className="flex-1 py-6 overflow-y-auto overflow-x-hidden">
        <div className="px-4 mb-6">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" />
            <input 
              type="text" 
              placeholder={collapsed ? "" : "Search system..."}
              className={cn(
                "w-full bg-surface-2 border border-border rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-accent-cyan/50 transition-all",
                collapsed && "opacity-0 pointer-events-none"
              )}
            />
          </div>
        </div>

        <nav className="space-y-1 px-3">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative overflow-hidden",
                activeSection === item.id 
                  ? "bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20" 
                  : "text-text-secondary hover:text-text-primary hover:bg-surface-2"
              )}
            >
              {activeSection === item.id && (
                <motion.div 
                  layoutId="active-nav"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-accent-cyan shadow-[0_0_10px_rgba(0,229,255,0.8)]"
                />
              )}
              <item.icon size={20} className={cn(
                "transition-colors",
                activeSection === item.id ? "text-accent-cyan" : "group-hover:text-accent-cyan"
              )} />
              {!collapsed && <span className="font-medium tracking-wide">{item.label}</span>}
              {activeSection === item.id && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-cyan glow-cyan" />
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-border space-y-4">
        <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
          <PulseRing color="var(--color-accent-green)" size={16} />
          {!collapsed && (
            <div className="text-[10px] uppercase tracking-widest font-bold text-accent-green">
              System Online
            </div>
          )}
        </div>
        
        {!collapsed && (
          <Button variant="ghost" size="sm" className="w-full justify-start text-accent-red hover:bg-accent-red/10">
            <LogOut size={16} />
            <span>Logout</span>
          </Button>
        )}
      </div>
    </aside>
  );
};

export const StatusBar: React.FC = () => {
  const { system } = useApp();
  
  return (
    <footer className="h-8 glass border-t border-border flex items-center justify-between px-6 text-[10px] uppercase tracking-widest font-mono text-text-dim">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span>Server:</span>
          <span className="text-accent-green font-bold">● ONLINE</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Last Sync:</span>
          <span className="text-text-secondary">{system.lastSync}</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span>Active Devices:</span>
          <span className="text-accent-cyan font-bold">{system.activeDevices}/{system.totalDevices}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Security:</span>
          <span className={cn(
            "font-bold",
            system.securityMode === 'HOME' ? "text-accent-green" : 
            system.securityMode === 'AWAY' ? "text-accent-amber" : "text-accent-red"
          )}>{system.securityMode}</span>
        </div>
        <div className="flex items-center gap-2">
          <Wifi size={12} className="text-accent-cyan" />
          <span>{system.networkStrength}</span>
        </div>
      </div>
    </footer>
  );
};
