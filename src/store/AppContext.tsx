import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { RoomState, Appliance, Door, ActivityEvent, AutomationRule, SystemState, RoomId } from '../types';

interface AppContextType {
  rooms: RoomState[];
  appliances: Appliance[];
  doors: Door[];
  events: ActivityEvent[];
  rules: AutomationRule[];
  system: SystemState;
  toggleLight: (id: RoomId) => void;
  setRoomMode: (id: RoomId, mode: 'AUTO' | 'MANUAL') => void;
  setBrightness: (id: RoomId, value: number) => void;
  toggleAppliance: (id: string) => void;
  toggleDoor: (id: string) => void;
  lockDoor: (id: string) => void;
  setSecurityMode: (mode: 'HOME' | 'AWAY' | 'ALERT') => void;
  addEvent: (event: Omit<ActivityEvent, 'id' | 'timestamp'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rooms, setRooms] = useState<RoomState[]>([
    { id: 'living', name: 'Living Room', lightOn: true, motion: false, mode: 'AUTO', brightness: 80, temp: 24.5, humidity: 45, aqi: 12, co2: 420, lastChanged: '2m ago', usageToday: 1.2 },
    { id: 'kitchen', name: 'Kitchen', lightOn: false, motion: false, mode: 'AUTO', brightness: 100, temp: 26.1, humidity: 55, aqi: 18, co2: 450, lastChanged: '15m ago', usageToday: 0.8 },
    { id: 'master', name: 'Master Bedroom', lightOn: false, motion: false, mode: 'AUTO', brightness: 40, temp: 22.8, humidity: 42, aqi: 10, co2: 400, lastChanged: '1h ago', usageToday: 1.5 },
    { id: 'bedroom2', name: 'Bedroom 2', lightOn: false, motion: false, mode: 'AUTO', brightness: 60, temp: 23.2, humidity: 44, aqi: 11, co2: 410, lastChanged: '3h ago', usageToday: 0.6 },
    { id: 'bathroom', name: 'Bathroom', lightOn: false, motion: false, mode: 'AUTO', brightness: 100, temp: 25.0, humidity: 70, aqi: 15, co2: 430, lastChanged: '45m ago', usageToday: 0.4 },
    { id: 'office', name: 'Home Office', lightOn: true, motion: true, mode: 'MANUAL', brightness: 90, temp: 23.5, humidity: 40, aqi: 8, co2: 380, lastChanged: '10m ago', usageToday: 1.1 },
    { id: 'garage', name: 'Garage', lightOn: false, motion: false, mode: 'AUTO', brightness: 100, temp: 28.2, humidity: 50, aqi: 45, co2: 600, lastChanged: '5h ago', usageToday: 0.2 },
    { id: 'hallway', name: 'Hallway', lightOn: false, motion: false, mode: 'AUTO', brightness: 70, temp: 24.0, humidity: 46, aqi: 13, co2: 425, lastChanged: '5m ago', usageToday: 0.3 },
  ]);

  const [appliances, setAppliances] = useState<Appliance[]>([
    { id: 'ac', name: 'Air Conditioner', icon: 'Snowflake', watts: 1800, amps: 7.8, on: true, usageToday: 12.5, limit: 20, costToday: 81.25, category: 'cooling' },
    { id: 'fridge', name: 'Refrigerator', icon: 'IceCream', watts: 150, amps: 0.6, on: true, usageToday: 3.6, limit: 5, costToday: 23.40, category: 'kitchen' },
    { id: 'tv', name: 'Television', icon: 'Tv', watts: 120, amps: 0.5, on: false, usageToday: 0.8, limit: 2, costToday: 5.20, category: 'entertainment' },
    { id: 'pc', name: 'Computer/Router', icon: 'Monitor', watts: 80, amps: 0.3, on: true, usageToday: 1.9, limit: 3, costToday: 12.35, category: 'computing' },
    { id: 'washer', name: 'Washing Machine', icon: 'Waves', watts: 500, amps: 2.2, on: false, usageToday: 0.5, limit: 2, costToday: 3.25, category: 'misc' },
  ]);

  const [doors, setDoors] = useState<Door[]>([
    { id: 'main', name: 'Main Door', locked: true, open: false, lastOpened: 'Today 9:45 AM', openedBy: 'Owner' },
    { id: 'back', name: 'Back Door', locked: true, open: false, lastOpened: 'Yesterday 6:20 PM', openedBy: 'Owner' },
    { id: 'garage', name: 'Garage Door', locked: true, open: false, lastOpened: 'Today 8:15 AM', openedBy: 'Owner' },
    { id: 'office', name: 'Office Door', locked: false, open: true, lastOpened: 'Today 10:30 AM', openedBy: 'Owner' },
  ]);

  const [events, setEvents] = useState<ActivityEvent[]>([
    { id: '1', type: 'light', message: 'Living Room light turned ON (motion detected)', timestamp: '2s ago', room: 'Living Room' },
    { id: '2', type: 'door', message: 'Main Door opened', timestamp: '1m ago' },
    { id: '3', type: 'energy', message: 'AC power spike: 2.1kW', timestamp: '3m ago' },
    { id: '4', type: 'camera', message: 'Motion detected: Front Camera', timestamp: '5m ago' },
  ]);

  const [rules, setRules] = useState<AutomationRule[]>([
    { id: 'r1', name: 'Night Mode', trigger: 'Time is 11:00 PM', action: 'Turn OFF all lights', condition: 'Every day', enabled: true, lastTriggered: 'Yesterday', type: 'light' },
    { id: 'r2', name: 'Energy Saver', trigger: 'No motion for 30 min', action: 'Turn OFF AC', condition: 'Weekdays', enabled: false, lastTriggered: '3 days ago', type: 'energy' },
    { id: 'r3', name: 'Welcome Home', trigger: 'Front door opens', action: 'Turn ON hallway light', condition: 'Always', enabled: true, lastTriggered: '1h ago', type: 'door' },
  ]);

  const [system, setSystem] = useState<SystemState>({
    securityMode: 'HOME',
    isOnline: true,
    lastSync: '2s ago',
    activeDevices: 14,
    totalDevices: 18,
    networkStrength: 'Strong',
  });

  const addEvent = useCallback((event: Omit<ActivityEvent, 'id' | 'timestamp'>) => {
    const newEvent: ActivityEvent = {
      ...event,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: 'Just now',
    };
    setEvents(prev => [newEvent, ...prev].slice(0, 50));
  }, []);

  const toggleLight = (id: RoomId) => {
    setRooms(prev => prev.map(r => r.id === id ? { ...r, lightOn: !r.lightOn, lastChanged: 'Just now' } : r));
    const room = rooms.find(r => r.id === id);
    addEvent({ type: 'light', message: `${room?.name} light turned ${!room?.lightOn ? 'ON' : 'OFF'}`, room: room?.name });
  };

  const setRoomMode = (id: RoomId, mode: 'AUTO' | 'MANUAL') => {
    setRooms(prev => prev.map(r => r.id === id ? { ...r, mode } : r));
  };

  const setBrightness = (id: RoomId, brightness: number) => {
    setRooms(prev => prev.map(r => r.id === id ? { ...r, brightness } : r));
  };

  const toggleAppliance = (id: string) => {
    setAppliances(prev => prev.map(a => a.id === id ? { ...a, on: !a.on } : a));
    const app = appliances.find(a => a.id === id);
    addEvent({ type: 'energy', message: `${app?.name} turned ${!app?.on ? 'ON' : 'OFF'}` });
  };

  const toggleDoor = (id: string) => {
    setDoors(prev => prev.map(d => d.id === id ? { ...d, open: !d.open, locked: !d.open ? false : d.locked } : d));
    const door = doors.find(d => d.id === id);
    addEvent({ type: 'door', message: `${door?.name} ${!door?.open ? 'opened' : 'closed'}` });
  };

  const lockDoor = (id: string) => {
    setDoors(prev => prev.map(d => d.id === id ? { ...d, locked: !d.locked, open: !d.locked ? false : d.open } : d));
    const door = doors.find(d => d.id === id);
    addEvent({ type: 'door', message: `${door?.name} ${!door?.locked ? 'locked' : 'unlocked'}` });
  };

  const setSecurityMode = (mode: 'HOME' | 'AWAY' | 'ALERT') => {
    setSystem(prev => ({ ...prev, securityMode: mode }));
    addEvent({ type: 'door', message: `Security mode changed to ${mode}` });
  };

  // Simulation Engine
  useEffect(() => {
    const interval = setInterval(() => {
      // Fluctuate energy
      setAppliances(prev => prev.map(a => a.on ? {
        ...a,
        watts: Math.max(0, a.watts + (Math.random() - 0.5) * 10),
        amps: Math.max(0, a.amps + (Math.random() - 0.5) * 0.1),
      } : a));

      // Random motion
      if (Math.random() > 0.8) {
        const randomRoomIdx = Math.floor(Math.random() * rooms.length);
        const targetRoom = rooms[randomRoomIdx];
        
        setRooms(prev => prev.map((r, idx) => {
          if (idx === randomRoomIdx) {
            const newMotion = !r.motion;
            let newLight = r.lightOn;
            if (r.mode === 'AUTO') {
              newLight = newMotion;
            }
            return { ...r, motion: newMotion, lightOn: newLight };
          }
          return r;
        }));

        if (!targetRoom.motion) {
           addEvent({ type: 'light', message: `Motion detected in ${targetRoom.name}`, room: targetRoom.name });
        }
      }

      // Update environment
      setRooms(prev => prev.map(r => ({
        ...r,
        temp: r.temp + (Math.random() - 0.5) * 0.2,
        humidity: Math.min(100, Math.max(0, r.humidity + (Math.random() - 0.5) * 0.5)),
        aqi: Math.max(0, r.aqi + (Math.random() - 0.5) * 1),
      })));

      setSystem(prev => ({ ...prev, lastSync: 'Just now' }));
    }, 5000);

    return () => clearInterval(interval);
  }, [rooms, appliances, addEvent]);

  return (
    <AppContext.Provider value={{
      rooms, appliances, doors, events, rules, system,
      toggleLight, setRoomMode, setBrightness, toggleAppliance,
      toggleDoor, lockDoor, setSecurityMode, addEvent
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
