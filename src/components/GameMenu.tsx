interface GameMenuProps {
  night: number;
  gameStatus: 'playing' | 'won' | 'lost';
  onStart: () => void;
  onNextNight: () => void;
  characters: Array<{ name: string; icon: string }>;
}

export const GameMenu = ({ night, gameStatus, onStart, onNextNight, characters }: GameMenuProps) => {
  if (gameStatus === 'playing') return null;

  const isInitial = night === 1 && gameStatus !== 'won' && gameStatus !== 'lost';
  const isWon = gameStatus === 'won';
  const isLost = gameStatus === 'lost';

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-gray-900 via-black to-gray-900 z-50 flex items-center justify-center">
      <div className="text-center max-w-2xl px-8">
        {isInitial && (
          <>
            <div className="text-7xl mb-6">🏫</div>
            <h1 className="text-6xl font-bold text-red-600 mb-4">School Nights</h1>
            <p className="text-xl text-gray-300 mb-8">
              A FNAF-Style Horror Game
            </p>
            <div className="bg-gray-800 border-2 border-gray-700 rounded-lg p-6 mb-8 text-left">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4">How to Play:</h2>
              <ul className="text-gray-300 space-y-2">
                <li>• Survive from 12 AM to 6 AM (6 minutes)</li>
                <li>• Monitor cameras to track mysterious entities</li>
                <li>• Close doors to block them from your office</li>
                <li>• Manage your power carefully - it drains faster with doors closed</li>
                <li>• If power runs out or they reach you... GAME OVER!</li>
              </ul>
            </div>
            <button
              onClick={onStart}
              className="bg-red-600 hover:bg-red-500 text-white text-2xl font-bold px-12 py-4 rounded-lg transition-all shadow-lg hover:scale-105"
            >
              Start Night 1
            </button>
          </>
        )}

        {isWon && (
          <>
            <div className="text-7xl mb-6">🌟</div>
            <h1 className="text-6xl font-bold text-green-500 mb-4">6 AM</h1>
            <p className="text-3xl text-white mb-4">You Survived Night {night}!</p>
            <div className="bg-gray-800 border-2 border-green-700 rounded-lg p-6 mb-8">
              <p className="text-xl text-gray-300 mb-4">You made it through the night!</p>
              <div className="text-sm text-gray-400 mb-4">
                Tonight's threats:
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {characters.map((char, idx) => (
                  <div key={idx} className="bg-gray-700 px-4 py-2 rounded-lg">
                    <span className="text-2xl mr-2">{char.icon}</span>
                    <span className="text-white">{char.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={onNextNight}
              className="bg-green-600 hover:bg-green-500 text-white text-2xl font-bold px-12 py-4 rounded-lg transition-all shadow-lg hover:scale-105"
            >
              Continue to Night {night + 1}
            </button>
          </>
        )}

        {isLost && (
          <>
            <div className="text-7xl mb-6 animate-pulse">💀</div>
            <h1 className="text-6xl font-bold text-red-600 mb-4">Game Over</h1>
            <p className="text-2xl text-gray-300 mb-8">You didn't survive Night {night}</p>
            <div className="bg-gray-800 border-2 border-red-700 rounded-lg p-6 mb-8">
              <p className="text-lg text-gray-400">
                The entities got you... or your power ran out.
              </p>
            </div>
            <button
              onClick={onStart}
              className="bg-red-600 hover:bg-red-500 text-white text-2xl font-bold px-12 py-4 rounded-lg transition-all shadow-lg hover:scale-105"
            >
              Try Again
            </button>
          </>
        )}
      </div>
    </div>
  );
};
