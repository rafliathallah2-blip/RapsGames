
import React, { useState, useEffect, useRef, useCallback } from 'react';

interface SnakeGameProps {
  onGameOver: (score: number) => void;
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;

const SnakeGame: React.FC<SnakeGameProps> = ({ onGameOver }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 15, y: 15 });
  const [direction, setDirection] = useState({ x: 0, y: -1 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [isPaused, setIsPaused] = useState(false);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection({ x: 0, y: -1 });
    setIsGameOver(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prev => {
      const newHead = {
        x: prev[0].x + direction.x,
        y: prev[0].y + direction.y,
      };

      // Collision Detection (Walls)
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setIsGameOver(true);
        onGameOver(score);
        return prev;
      }

      // Collision Detection (Self)
      if (prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        onGameOver(score);
        return prev;
      }

      const newSnake = [newHead, ...prev];

      // Check Food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setSpeed(sp => Math.max(80, sp - 2));
        setFood({
          x: Math.floor(Math.random() * GRID_SIZE),
          y: Math.floor(Math.random() * GRID_SIZE),
        });
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, score, onGameOver]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [moveSnake, speed]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    // Clear
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 400, 400);

    // Draw Grid (Optional subtle)
    ctx.strokeStyle = '#1e293b';
    for (let i = 0; i <= 400; i += 20) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 400); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(400, i); ctx.stroke();
    }

    // Draw Food
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.roundRect(food.x * 20 + 2, food.y * 20 + 2, 16, 16, 4);
    ctx.fill();

    // Draw Snake
    snake.forEach((segment, i) => {
      ctx.fillStyle = i === 0 ? '#10b981' : '#059669';
      ctx.beginPath();
      ctx.roundRect(segment.x * 20 + 1, segment.y * 20 + 1, 18, 18, 4);
      ctx.fill();
    });
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center p-8 bg-slate-900">
      <div className="flex justify-between w-full max-w-[400px] mb-4">
        <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
          <span className="text-slate-400 text-xs uppercase block">Score</span>
          <span className="text-xl font-bold font-mono text-green-400">{score}</span>
        </div>
        <button 
          onClick={() => setIsPaused(!isPaused)}
          className="bg-slate-800 hover:bg-slate-700 p-3 rounded-lg border border-slate-700 transition-colors"
        >
          <i className={`fa-solid ${isPaused ? 'fa-play' : 'fa-pause'}`}></i>
        </button>
      </div>

      <div className="relative border-4 border-slate-800 rounded-xl overflow-hidden shadow-2xl">
        <canvas 
          ref={canvasRef} 
          width={400} 
          height={400} 
          className="bg-slate-950 block"
        />
        
        {isGameOver && (
          <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center animate-fade-in p-6 text-center">
            <h3 className="text-4xl font-black text-red-500 mb-2">GAME OVER</h3>
            <p className="text-slate-400 mb-6">You hit a wall or yourself!</p>
            <div className="text-2xl font-bold mb-8">Score: {score}</div>
            <button 
              onClick={resetGame}
              className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-xl font-bold transition-all transform hover:scale-105"
            >
              TRY AGAIN
            </button>
          </div>
        )}

        {isPaused && !isGameOver && (
          <div className="absolute inset-0 bg-slate-950/60 flex flex-col items-center justify-center">
            <h3 className="text-4xl font-black text-white mb-8">PAUSED</h3>
            <button 
              onClick={() => setIsPaused(false)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold transition-all"
            >
              RESUME
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-3 gap-2 sm:hidden">
        <div />
        <button onMouseDown={() => setDirection({ x: 0, y: -1 })} className="bg-slate-800 p-4 rounded-lg"><i className="fa-solid fa-arrow-up"></i></button>
        <div />
        <button onMouseDown={() => setDirection({ x: -1, y: 0 })} className="bg-slate-800 p-4 rounded-lg"><i className="fa-solid fa-arrow-left"></i></button>
        <button onMouseDown={() => setDirection({ x: 0, y: 1 })} className="bg-slate-800 p-4 rounded-lg"><i className="fa-solid fa-arrow-down"></i></button>
        <button onMouseDown={() => setDirection({ x: 1, y: 0 })} className="bg-slate-800 p-4 rounded-lg"><i className="fa-solid fa-arrow-right"></i></button>
      </div>

      <p className="mt-6 text-slate-500 text-xs uppercase tracking-widest hidden sm:block">
        Use Arrow Keys to Move • Space to Pause
      </p>
    </div>
  );
};

export default SnakeGame;
