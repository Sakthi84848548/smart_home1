import React, { useState } from 'react';
import { AppProvider } from './store/AppContext';
import { Navbar, Sidebar, StatusBar } from './components/Layout';
import { Overview } from './components/Overview';
import { Lighting } from './components/Lighting';
import { Energy } from './components/Energy';
import { Access } from './components/Access';
import { Cameras } from './components/Cameras';
import { Environment } from './components/Environment';
import { Automation } from './components/Automation';
import { Reports } from './components/Reports';
import { Settings } from './components/Settings';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');

  const renderSection = () => {
    switch (activeSection) {
      case 'overview': return <Overview />;
      case 'lighting': return <Lighting />;
      case 'energy': return <Energy />;
      case 'access': return <Access />;
      case 'cameras': return <Cameras />;
      case 'environment': return <Environment />;
      case 'automation': return <Automation />;
      case 'reports': return <Reports />;
      case 'settings': return <Settings />;
      default: return <Overview />;
    }
  };

  return (
    <AppProvider>
      <div className="flex flex-col h-screen overflow-hidden bg-bg text-text-primary">
        <Navbar />
        
        <div className="flex flex-1 overflow-hidden">
          <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
          
          <main className="flex-1 overflow-y-auto p-6 relative">
            {/* Background Atmosphere */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
              <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-cyan/5 blur-[120px] rounded-full" />
              <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent-purple/5 blur-[150px] rounded-full" />
            </div>

            <div className="relative z-10 max-w-[1600px] mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSection}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                  {renderSection()}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>

        <StatusBar />
      </div>
    </AppProvider>
  );
}
