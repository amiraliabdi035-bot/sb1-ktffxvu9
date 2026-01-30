import { Monitor } from 'lucide-react';

interface OfficeProps {
  onOpenCamera: () => void;
  leftDoorClosed: boolean;
  rightDoorClosed: boolean;
  onToggleDoor: (door: 'left' | 'right') => void;
  power: number;
  time: number;
}

export const Office = ({
  onOpenCamera,
  leftDoorClosed,
  rightDoorClosed,
  onToggleDoor,
  power,
  time,
}: OfficeProps) => {
  const getTimeString = () => {
    const hour = Math.floor(time / 60) + 12;
    const displayHour = hour > 12 ? hour - 12 : hour;
    return `${displayHour} AM`;
  };

  return (
    <div className="relative w-full h-screen bg-gray-900 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-900 to-black">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🏫</div>
            <div className="text-gray-500 text-lg">Security Office</div>
          </div>
        </div>

        <button
          onClick={() => onToggleDoor('left')}
          className={`absolute left-8 top-1/2 -translate-y-1/2 w-24 h-32 rounded-lg border-4 transition-all ${
            leftDoorClosed
              ? 'bg-red-900 border-red-700'
              : 'bg-green-900 border-green-700 hover:bg-green-800'
          }`}
        >
          <div className="text-white text-xs font-bold text-center">
            LEFT
            <br />
            DOOR
            <br />
            {leftDoorClosed ? '🚪 CLOSED' : '🚪 OPEN'}
          </div>
        </button>

        <button
          onClick={() => onToggleDoor('right')}
          className={`absolute right-8 top-1/2 -translate-y-1/2 w-24 h-32 rounded-lg border-4 transition-all ${
            rightDoorClosed
              ? 'bg-red-900 border-red-700'
              : 'bg-green-900 border-green-700 hover:bg-green-800'
          }`}
        >
          <div className="text-white text-xs font-bold text-center">
            RIGHT
            <br />
            DOOR
            <br />
            {rightDoorClosed ? '🚪 CLOSED' : '🚪 OPEN'}
          </div>
        </button>

        <div className="absolute top-4 left-4 bg-black bg-opacity-70 p-4 rounded-lg">
          <div className="text-green-400 font-mono text-sm">
            <div>Night {time > 0 ? Math.floor(time / 60) + 1 : 1}</div>
            <div className="text-2xl font-bold">{getTimeString()}</div>
          </div>
        </div>

        <div className="absolute top-4 right-4 bg-black bg-opacity-70 p-4 rounded-lg">
          <div className="text-yellow-400 font-mono">
            <div className="text-sm">Power</div>
            <div className="text-2xl font-bold">{Math.floor(power)}%</div>
            <div className="w-32 h-2 bg-gray-700 rounded-full mt-2">
              <div
                className={`h-full rounded-full transition-all ${
                  power > 50 ? 'bg-green-500' : power > 20 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${power}%` }}
              />
            </div>
          </div>
        </div>

        <button
          onClick={onOpenCamera}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg flex items-center gap-2 text-lg font-bold shadow-lg transition-all"
        >
          <Monitor size={24} />
          Open Cameras
        </button>
      </div>
    </div>
  );
};
