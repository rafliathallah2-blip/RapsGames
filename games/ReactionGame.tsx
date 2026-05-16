
import React, { useState, useEffect, useRef } from 'react';

interface ReactionGameProps {
  onGameOver: (score: number) => void;
}

type State = 'idle' | 'waiting' | 'ready' | 'result';

const ReactionGame: React.FC<ReactionGameProps> = ({ onGameOver }) => {
  const [gameState, setGameState] = useState<State>('idle');
  const [startTime, setStartTime] = useState(0);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const startTest = () => {
    setGameState('waiting');
    const delay = Math.random() * 3000 + 2000; // 2-5 seconds
    timerRef.current = window.setTimeout(() => {
      setGameState('ready');
      setStartTime(Date.now());
    }, delay);
  };

  const handleClick = () => {
    if (gameState === 'waiting') {
      if (timerRef.current) clearTimeout(timerRef.current);
      setGameState('result');
      setReactionTime(-1); // Too early
    } else if (gameState === 'ready') {
      const time = Date.now() - startTime;
      setReactionTime(time);
      setGameState('result');
      // Scoring: Faster is better. 250ms = 100pts, then scaled.
      onGameOver(Math.max(0, Math.floor(10000 / time)));
    } else if (gameState === 'idle' || gameState === 'result') {
      startTest();
    }
  };

  return (
    <div 
      onClick={handleClick}
      className={`
        w-full h-[500px] flex flex-col items-center justify-center cursor-pointer select-none transition-colors duration-200
        ${gameState === 'idle' ? 'bg-slate-900' : ''}
        ${gameState === 'waiting' ? 'bg-rose-600' : ''}
        ${gameState === 'ready' ? 'bg-emerald-500' : ''}
        ${gameState === 'result' ? 'bg-slate-900' : ''}
      `}
    >
      <div className="text-center p-8">
        {gameState === 'idle' && (
          <>
            <i className="fa-solid fa-bolt text-7xl text-amber-400 mb-6 block"></i>
            <h3 className="text-4xl font-black mb-4">REACTION TEST</h3>
            <p className="text-slate-400 text-lg">When the red box turns green, click as fast as you can.</p>
            <p className="mt-8 text-indigo-400 animate-pulse font-bold">CLICK ANYWHERE TO START</p>
          </>
        )}

        {gameState === 'waiting' && (
          <>
            <h3 className="text-5xl font-black text-white mb-4">WAIT FOR GREEN...</h3>
          </>
        )}

        {gameState === 'ready' && (
          <>
            <h3 className="text-7xl font-black text-white uppercase italic">CLICK!</h3>
          </>
        )}

        {gameState === 'result' && (
          <>
            {reactionTime === -1 ? (
              <>
                <h3 className="text-4xl font-black text-rose-500 mb-4">TOO EARLY!</h3>
                <p className="text-slate-400 mb-8">You clicked before the screen turned green.</p>
              </>
            ) : (
              <>
                <h3 className="text-2xl text-slate-400 font-bold mb-2">YOUR TIME</h3>
                <h2 className="text-8xl font-black text-amber-400 mb-8">{reactionTime} <span className="text-3xl">ms</span></h2>
              </>
            )}
            <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-2xl font-bold text-xl transition-all shadow-xl">
              TRY AGAIN
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ReactionGame;
