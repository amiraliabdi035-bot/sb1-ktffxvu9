import { useEffect, useState } from 'react';

interface JumpScareProps {
  onComplete: () => void;
}

export const JumpScare = ({ onComplete }: JumpScareProps) => {
  const [icon] = useState(
    ['👻', '🎭', '🌑', '💀', '👤', '🕴️'][Math.floor(Math.random() * 6)]
  );

  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center animate-pulse">
      <div className="text-center">
        <div className="text-9xl animate-bounce mb-8">{icon}</div>
        <div className="text-red-600 text-6xl font-bold animate-pulse">GAME OVER</div>
        <div className="text-white text-2xl mt-4">You were caught!</div>
      </div>
      <audio autoPlay>
        <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBDCG0fPTgjMGHm7A7+OZSA0PVqzn77JiGwc+ltryxHkqBSp+zO/aizsIGGS57umnUBELTKXh8bllHAU2jdXzzn0vBSF1xe7ilyMNElyx6OyzYhoGPJPY8sh6KwUme8vv3I0+CRdeturqpVQTCkuf4PK8aB8GM4nU8tGAMQYeb8Hv45ZFDBFYr+ftrV8aB0Gb3PLEeikGK4DN7tyJOQcZZbzs6KNPDQ5TqeXws2IdBjiP1vLOfC0GI3fH7t+UQgsUXLPn7K1dGAg+ltrzxXkpBSh9y+/ajDsIF2W96OihTg0NUqjl8LFhGwc5kdXy0H4tBiF0xO3hlzMNEVuu5uytXRkIP5bZ88Z5KgUme8rv24w6CBZju+rppE8ODlGn5O+yYRsGOpHV8tB9LQYgdMPt4ZczDRFbrubsrF0ZBz+V2fPHeSoFJnvK79uLOggWY7vq6aRPDg5Rp+TvsmAbBjqR1fLQfS0GIHTD7eGXMw0RW67m7KxdGQc/ldnzx3kqBSZ7yu/bizYIFmO76umkTw4OUafk77JgGwY6kdXy0H0tBiB0w+3hlzMNEVuu5uysXRkHP5XZ88d5KgUme8rv24s2CBZju+rppE8ODlGn5O+yYBsGOpHV8tB9LQYgdMPt4ZczDRFbrubsrF0ZBz+V2fPHeSoFJnvK79uLNggWY7vq6aRPDg5Rp+TvsmAbBjqR1fLQfS0GIHTDre" />
      </audio>
    </div>
  );
};
