import React from 'react';
import { Card, Button, Toggle } from './Common';
import { User, Home, Smartphone, Bell, Shield, Palette, Globe, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Settings: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">System Settings</h2>
          <p className="text-text-secondary text-sm">Configure your Nexus Home experience.</p>
        </div>
        <Button variant="primary" glow>SAVE CHANGES</Button>
      </div>

      <div className="space-y-4">
        <Card className="space-y-6">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <User size={20} className="text-accent-cyan" />
            <h3 className="font-bold">Profile Settings</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-dim uppercase tracking-widest">Display Name</label>
              <input type="text" defaultValue="Arjun Kumar" className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-sm focus:border-accent-cyan outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-dim uppercase tracking-widest">Email Address</label>
              <input type="email" defaultValue="arjun.k@nexus.home" className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-sm focus:border-accent-cyan outline-none" />
            </div>
          </div>
        </Card>

        <Card className="space-y-6">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <Home size={20} className="text-accent-green" />
            <h3 className="font-bold">Building Configuration</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-dim uppercase tracking-widest">Home Name</label>
              <input type="text" defaultValue="Kumar Residence" className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-sm focus:border-accent-cyan outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-dim uppercase tracking-widest">Location</label>
              <div className="flex items-center gap-2 bg-surface-2 border border-border rounded-lg px-4 py-2 text-sm text-text-secondary">
                <Globe size={14} />
                Chennai, Tamil Nadu
              </div>
            </div>
          </div>
        </Card>

        <Card className="space-y-6">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <Bell size={20} className="text-accent-amber" />
            <h3 className="font-bold">Notification Preferences</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Push Notifications</p>
                <p className="text-xs text-text-secondary">Receive real-time alerts on your mobile device.</p>
              </div>
              <Toggle checked={true} onChange={() => {}} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Email Summaries</p>
                <p className="text-xs text-text-secondary">Weekly energy and security reports via email.</p>
              </div>
              <Toggle checked={false} onChange={() => {}} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Critical Alerts</p>
                <p className="text-xs text-text-secondary">Always notify for security breaches and fire alarms.</p>
              </div>
              <Toggle checked={true} disabled onChange={() => {}} />
            </div>
          </div>
        </Card>

        <Card className="space-y-6">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <Palette size={20} className="text-accent-purple" />
            <h3 className="font-bold">Appearance</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Interface Theme</p>
                <p className="text-xs text-text-secondary">Choose between dark, light, or system default.</p>
              </div>
              <div className="flex bg-surface-2 rounded-lg p-1 border border-border">
                <button className="px-3 py-1 text-xs font-bold rounded-md bg-accent-cyan text-bg">DARK</button>
                <button className="px-3 py-1 text-xs font-bold rounded-md text-text-secondary">LIGHT</button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Accent Color</p>
                <p className="text-xs text-text-secondary">Customize the primary highlight color.</p>
              </div>
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-accent-cyan cursor-pointer border-2 border-white shadow-[0_0_10px_rgba(0,229,255,0.5)]" />
                <div className="w-6 h-6 rounded-full bg-accent-green cursor-pointer" />
                <div className="w-6 h-6 rounded-full bg-accent-purple cursor-pointer" />
                <div className="w-6 h-6 rounded-full bg-accent-amber cursor-pointer" />
              </div>
            </div>
          </div>
        </Card>

        <div className="flex gap-4 pt-6">
          <Button variant="outline" className="flex-1">
            <HelpCircle size={18} />
            HELP & SUPPORT
          </Button>
          <Button variant="outline" className="flex-1 border-accent-red text-accent-red hover:bg-accent-red/10">
            <Shield size={18} />
            SECURITY AUDIT
          </Button>
        </div>
      </div>
    </div>
  );
};
