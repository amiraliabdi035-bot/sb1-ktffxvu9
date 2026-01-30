export interface Character {
  id: string;
  name: string;
  icon: string;
  currentRoom: string;
  aggression: number;
  moveCooldown: number;
}

export interface Room {
  id: string;
  name: string;
  connected: string[];
}

export interface GameState {
  time: number;
  power: number;
  leftDoorClosed: boolean;
  rightDoorClosed: boolean;
  currentCamera: string | null;
  cameraUp: boolean;
  characters: Character[];
  gameStatus: 'playing' | 'won' | 'lost';
  night: number;
}
