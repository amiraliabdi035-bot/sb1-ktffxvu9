import { useState, useEffect } from 'react';
import { useGame } from './hooks/useGame';
import { Office } from './components/Office';
import { CameraView } from './components/CameraView';
import { JumpScare } from './components/JumpScare';
import { GameMenu } from './components/GameMenu';

function App() {
  const { gameState, startGame, toggleCamera, selectCamera, toggleDoor, nextNight } = useGame();
  const [showJumpScare, setShowJumpScare] = useState(false);
  const [hasShownJumpScare, setHasShownJumpScare] = useState(false);

  useEffect(() => {
    if (gameState.gameStatus === 'lost' && !hasShownJumpScare) {
      setShowJumpScare(true);
      setHasShownJumpScare(true);
    }
  }, [gameState.gameStatus, hasShownJumpScare]);

  useEffect(() => {
    if (gameState.gameStatus === 'playing') {
      setHasShownJumpScare(false);
    }
  }, [gameState.gameStatus]);

  const handleNextNight = () => {
    nextNight();
    setTimeout(startGame, 100);
  };

  return (
    <div className="w-full h-screen overflow-hidden bg-black">
      {showJumpScare && <JumpScare onComplete={() => setShowJumpScare(false)} />}

      <GameMenu
        night={gameState.night}
        gameStatus={gameState.gameStatus}
        onStart={startGame}
        onNextNight={handleNextNight}
        characters={gameState.characters}
      />

      {gameState.gameStatus === 'playing' && (
        <>
          <Office
            onOpenCamera={toggleCamera}
            leftDoorClosed={gameState.leftDoorClosed}
            rightDoorClosed={gameState.rightDoorClosed}
            onToggleDoor={toggleDoor}
            power={gameState.power}
            time={gameState.time}
          />

          {gameState.cameraUp && gameState.currentCamera && (
            <CameraView
              currentCamera={gameState.currentCamera}
              onSelectCamera={selectCamera}
              onClose={toggleCamera}
              characters={gameState.characters}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
