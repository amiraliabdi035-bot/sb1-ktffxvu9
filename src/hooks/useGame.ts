import { useState, useEffect, useCallback } from 'react';
import { GameState, Character } from '../types/game';
import { rooms, characterNames } from '../data/rooms';

const NIGHT_DURATION = 360;
const POWER_DRAIN_RATE = 0.1;
const DOOR_POWER_COST = 0.3;
const CAMERA_POWER_COST = 0.15;

export const useGame = () => {
  const [gameState, setGameState] = useState<GameState>({
    time: 0,
    power: 100,
    leftDoorClosed: false,
    rightDoorClosed: false,
    currentCamera: null,
    cameraUp: false,
    characters: [],
    gameStatus: 'playing',
    night: 1,
  });

  const generateRandomCharacters = useCallback(
    (count: number): Character[] => {
      const characters: Character[] = [];
      const usedNames = new Set<string>();

      for (let i = 0; i < count; i++) {
        let name = characterNames[Math.floor(Math.random() * characterNames.length)];
        let counter = 1;
        while (usedNames.has(name)) {
          name = `${characterNames[Math.floor(Math.random() * characterNames.length)]} ${counter}`;
          counter++;
        }
        usedNames.add(name);

        characters.push({
          id: `char-${i}`,
          name,
          icon: ['👻', '🎭', '🌑', '💀', '👤', '🕴️'][Math.floor(Math.random() * 6)],
          currentRoom: 'entrance',
          aggression: Math.random() * 5 + 3,
          moveCooldown: 0,
        });
      }

      return characters;
    },
    []
  );

  const startGame = useCallback(() => {
    const characterCount = Math.min(2 + gameState.night, 6);
    setGameState({
      time: 0,
      power: 100,
      leftDoorClosed: false,
      rightDoorClosed: false,
      currentCamera: null,
      cameraUp: false,
      characters: generateRandomCharacters(characterCount),
      gameStatus: 'playing',
      night: gameState.night,
    });
  }, [gameState.night, generateRandomCharacters]);

  const toggleCamera = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      cameraUp: !prev.cameraUp,
      currentCamera: !prev.cameraUp ? 'entrance' : null,
    }));
  }, []);

  const selectCamera = useCallback((roomId: string) => {
    setGameState((prev) => ({
      ...prev,
      currentCamera: roomId,
    }));
  }, []);

  const toggleDoor = useCallback((door: 'left' | 'right') => {
    setGameState((prev) => ({
      ...prev,
      leftDoorClosed: door === 'left' ? !prev.leftDoorClosed : prev.leftDoorClosed,
      rightDoorClosed: door === 'right' ? !prev.rightDoorClosed : prev.rightDoorClosed,
    }));
  }, []);

  useEffect(() => {
    if (gameState.gameStatus !== 'playing') return;

    const gameLoop = setInterval(() => {
      setGameState((prev) => {
        if (prev.gameStatus !== 'playing') return prev;

        let newTime = prev.time + 1;
        let newPower = prev.power;

        newPower -= POWER_DRAIN_RATE;
        if (prev.leftDoorClosed) newPower -= DOOR_POWER_COST;
        if (prev.rightDoorClosed) newPower -= DOOR_POWER_COST;
        if (prev.cameraUp) newPower -= CAMERA_POWER_COST;

        if (newPower <= 0) {
          return { ...prev, power: 0, gameStatus: 'lost' };
        }

        if (newTime >= NIGHT_DURATION) {
          return { ...prev, time: NIGHT_DURATION, gameStatus: 'won' };
        }

        const newCharacters = prev.characters.map((char) => {
          if (char.moveCooldown > 0) {
            return { ...char, moveCooldown: char.moveCooldown - 1 };
          }

          if (Math.random() * 20 < char.aggression) {
            const currentRoomData = rooms.find((r) => r.id === char.currentRoom);
            if (currentRoomData && currentRoomData.connected.length > 0) {
              const nextRoom =
                currentRoomData.connected[
                  Math.floor(Math.random() * currentRoomData.connected.length)
                ];

              if (
                (nextRoom === 'leftDoor' && prev.leftDoorClosed) ||
                (nextRoom === 'rightDoor' && prev.rightDoorClosed)
              ) {
                return { ...char, moveCooldown: 5 };
              }

              return {
                ...char,
                currentRoom: nextRoom,
                moveCooldown: Math.floor(Math.random() * 3) + 2,
              };
            }
          }

          return char;
        });

        const atLeftDoor = newCharacters.some(
          (c) => c.currentRoom === 'leftDoor' && !prev.leftDoorClosed
        );
        const atRightDoor = newCharacters.some(
          (c) => c.currentRoom === 'rightDoor' && !prev.rightDoorClosed
        );

        if (atLeftDoor || atRightDoor) {
          return { ...prev, gameStatus: 'lost' };
        }

        return {
          ...prev,
          time: newTime,
          power: Math.max(0, newPower),
          characters: newCharacters,
        };
      });
    }, 1000);

    return () => clearInterval(gameLoop);
  }, [gameState.gameStatus]);

  const nextNight = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      night: prev.night + 1,
      gameStatus: 'playing',
    }));
  }, []);

  return {
    gameState,
    startGame,
    toggleCamera,
    selectCamera,
    toggleDoor,
    nextNight,
  };
};
