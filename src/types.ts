export type RoomId = 'living' | 'kitchen' | 'master' | 'bedroom2' | 'bathroom' | 'office' | 'garage' | 'hallway';

export interface RoomState {
  id: RoomId;
  name: string;
  lightOn: boolean;
  motion: boolean;
  mode: 'AUTO' | 'MANUAL';
  brightness: number;
  temp: number;
  humidity: number;
  aqi: number;
  co2: number;
  lastChanged: string;
  usageToday: number;
}

export interface Appliance {
  id: string;
  name: string;
  icon: string;
  watts: number;
  amps: number;
  on: boolean;
  usageToday: number;
  limit: number;
  costToday: number;
  category: 'lighting' | 'entertainment' | 'cooling' | 'kitchen' | 'computing' | 'misc';
}

export interface Door {
  id: string;
  name: string;
  locked: boolean;
  open: boolean;
  lastOpened: string;
  openedBy: string;
}

export interface ActivityEvent {
  id: string;
  type: 'light' | 'door' | 'energy' | 'camera' | 'env';
  message: string;
  timestamp: string;
  room?: string;
}

export interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  action: string;
  condition: string;
  enabled: boolean;
  lastTriggered: string;
  type: 'light' | 'energy' | 'door' | 'camera';
}

export interface SystemState {
  securityMode: 'HOME' | 'AWAY' | 'ALERT';
  isOnline: boolean;
  lastSync: string;
  activeDevices: number;
  totalDevices: number;
  networkStrength: 'Strong' | 'Medium' | 'Weak';
}
