import { X } from 'lucide-react';
import { Character } from '../types/game';
import { rooms } from '../data/rooms';

interface CameraViewProps {
  currentCamera: string;
  onSelectCamera: (roomId: string) => void;
  onClose: () => void;
  characters: Character[];
}

export const CameraView = ({
  currentCamera,
  onSelectCamera,
  onClose,
  characters,
}: CameraViewProps) => {
  const currentRoom = rooms.find((r) => r.id === currentCamera);
  const charactersInRoom = characters.filter((c) => c.currentRoom === currentCamera);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-95 z-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-4xl">
          <div className="bg-gray-900 border-4 border-green-700 rounded-lg p-6 relative">
            <div className="absolute top-2 left-2 text-green-400 font-mono text-xs animate-pulse">
              ● REC
            </div>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-green-400 mb-2">
                {currentRoom?.name || 'Unknown'}
              </h2>
              <div className="text-green-500 text-sm font-mono">CAM: {currentCamera}</div>
            </div>

            <div className="bg-black border-2 border-green-600 rounded-lg p-8 min-h-64 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-green-900 opacity-5 animate-pulse" />

              {charactersInRoom.length > 0 ? (
                <div className="flex flex-wrap gap-6 justify-center">
                  {charactersInRoom.map((char) => (
                    <div key={char.id} className="text-center animate-pulse">
                      <div className="text-6xl mb-2">{char.icon}</div>
                      <div className="text-red-500 font-bold text-sm">{char.name}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-green-600 text-xl font-mono">[ No Activity Detected ]</div>
              )}
            </div>

            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-red-600 hover:bg-red-500 text-white p-2 rounded-lg transition-all"
            >
              <X size={24} />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gray-950 border-t-4 border-green-700 p-4">
        <div className="max-w-6xl mx-auto grid grid-cols-4 md:grid-cols-5 gap-2">
          {rooms
            .filter((r) => r.id !== 'office' && r.id !== 'leftDoor' && r.id !== 'rightDoor')
            .map((room) => {
              const charsInRoom = characters.filter((c) => c.currentRoom === room.id);
              return (
                <button
                  key={room.id}
                  onClick={() => onSelectCamera(room.id)}
                  className={`p-3 rounded border-2 transition-all text-sm ${
                    currentCamera === room.id
                      ? 'bg-green-700 border-green-500 text-white'
                      : 'bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <div className="font-bold truncate">{room.name}</div>
                  {charsInRoom.length > 0 && (
                    <div className="text-xs text-red-400 mt-1">⚠ {charsInRoom.length}</div>
                  )}
                </button>
              );
            })}
        </div>
      </div>
    </div>
  );
};
