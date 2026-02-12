
import { CarModel } from './types';

export const LANE_WIDTH = 80;
export const ROAD_WIDTH = LANE_WIDTH * 4;
export const CAR_WIDTH = 40;
export const CAR_HEIGHT = 70;
export const INITIAL_GAME_SPEED = 5;
export const MAX_GAME_SPEED = 15;
export const SPAWN_INTERVAL = 1500; // ms
export const POWERUP_SPAWN_CHANCE = 0.1;
export const POWERUP_DURATION = 5000; // ms

export const CAR_MODELS: CarModel[] = [
  {
    id: 'rookie',
    name: 'ROOKIE RED',
    color: '#ef4444',
    description: 'Balanced performance for beginners.',
    speedMult: 1.0,
    handlingMult: 1.0,
    unlockedAt: 0,
    shape: 'standard'
  },
  {
    id: 'interceptor',
    name: 'CYAN STREAK',
    color: '#06b6d4',
    description: 'High top speed, but harder to turn.',
    speedMult: 1.25,
    handlingMult: 0.8,
    unlockedAt: 500,
    shape: 'sleek'
  },
  {
    id: 'tanker',
    name: 'GREEN WALL',
    color: '#22c55e',
    description: 'Slow and heavy with superior control.',
    speedMult: 0.85,
    handlingMult: 1.4,
    unlockedAt: 1200,
    shape: 'bulky'
  },
  {
    id: 'phantom',
    name: 'PURPLE HAZE',
    color: '#a855f7',
    description: 'The ultimate racer. Blistering fast and agile.',
    speedMult: 1.4,
    handlingMult: 1.2,
    unlockedAt: 3000,
    shape: 'slim'
  },
  {
    id: 'apex',
    name: 'APEX NEON',
    color: '#e2e8f0', // Silver/Light Grey base
    description: 'Futuristic hypercar. Peak aerodynamic efficiency and engine output.',
    speedMult: 1.5,
    handlingMult: 1.5,
    unlockedAt: 5000,
    shape: 'sleek'
  }
];
