import { Room } from '../types/game';

export const rooms: Room[] = [
  { id: 'entrance', name: 'School Entrance', connected: ['hallway1', 'leftDoor'] },
  { id: 'hallway1', name: 'Main Hallway', connected: ['entrance', 'classroom1', 'classroom2', 'hallway2'] },
  { id: 'hallway2', name: 'West Hallway', connected: ['hallway1', 'library', 'cafeteria', 'rightDoor'] },
  { id: 'classroom1', name: 'Classroom A', connected: ['hallway1'] },
  { id: 'classroom2', name: 'Classroom B', connected: ['hallway1'] },
  { id: 'library', name: 'Library', connected: ['hallway2'] },
  { id: 'cafeteria', name: 'Cafeteria', connected: ['hallway2'] },
  { id: 'leftDoor', name: 'Left Door', connected: ['entrance'] },
  { id: 'rightDoor', name: 'Right Door', connected: ['hallway2'] },
  { id: 'office', name: 'Security Office', connected: [] },
];

export const characterNames = [
  'Shadow Student',
  'Phantom Teacher',
  'Cursed Janitor',
  'Broken Mascot',
  'Forgotten Child',
  'Dark Principal',
];
