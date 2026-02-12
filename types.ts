
export enum GameState {
  START = 'START',
  GARAGE = 'GARAGE',
  PLAYING = 'PLAYING',
  GAMEOVER = 'GAMEOVER'
}

export enum PowerUpType {
  SHIELD = 'SHIELD',
  SPEED = 'SPEED'
}

export interface GameObject {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

export interface CarModel {
  id: string;
  name: string;
  color: string;
  description: string;
  speedMult: number;
  handlingMult: number;
  unlockedAt: number;
  shape: 'standard' | 'sleek' | 'bulky' | 'slim';
}

export interface Car extends GameObject {
  speed: number;
  lane: number;
}

export interface PowerUp extends GameObject {
  type: PowerUpType;
  active: boolean;
}

export interface GameSettings {
  dayMode: boolean;
  highScore: number;
}
