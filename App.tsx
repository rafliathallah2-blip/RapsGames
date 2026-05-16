
import React, { useState, useEffect } from 'react';
import { GameId, GameInfo } from './types';
import SnakeGame from './games/SnakeGame';
import MemoryGame from './games/MemoryGame';
import TicTacToe from './games/TicTacToe';
import ReactionGame from './games/ReactionGame';

const GAMES: GameInfo[] = [
  {
    id: 'snake',
    title: 'Retro Snake',
    description: 'The classic snake game. Eat the food and grow longer without hitting walls.',
    icon: 'fa-snake',
    color: 'from-green-500 to-emerald-700'
  },
  {
    id: 'memory',
    title: 'Memory Match',
    description: 'Find all matching pairs of cards as quickly as possible.',
    icon: 'fa-brain',
    color: 'from-purple-500 to-indigo-700'
  },
  {
    id: 'tictactoe',
    title: 'Tic-Tac-Toe',
    description: 'Classic 3x3 grid game. Play against a friend or a simple AI.',
    icon: 'fa-times',
    color: 'from-blue-500 to-cyan-700'
  },
  {
    id: 'reaction',
    title: 'Reaction Timer',
    description: 'Test your reflexes! Click the screen as soon as it turns green.',
    icon: 'fa-bolt',
    color: 'from-orange-500 to-red-700'
  }
];

const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameId>('none');
  const [highScores, setHighScores] = useState<Record<string, number>>({});

  useEffect(() => {
    const saved = localStorage.getItem('arcade_highscores');
    if (saved) setHighScores(JSON.parse(saved));
  }, []);

  const saveScore = (game: GameId, score: number) => {
    const currentHigh = highScores[game] || 0;
    if (score > currentHigh) {
      const newScores = { ...highScores, [game]: score };
      setHighScores(newScores);
      localStorage.setItem('arcade_highscores', JSON.stringify(newScores));
    }
  };

  const renderGame = () => {
    switch (activeGame) {
      case 'snake': return <SnakeGame onGameOver={(s) => saveScore('snake', s)} />;
      case 'memory': return <MemoryGame onGameOver={(s) => saveScore('memory', s)} />;
      case 'tictactoe': return <TicTacToe onGameOver={(s) => saveScore('tictactoe', s)} />;
      case 'reaction': return <ReactionGame onGameOver={(s) => saveScore('reaction', s)} />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <button 
            onClick={() => setActiveGame('none')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="bg-indigo-600 p-2 rounded-lg">
              <i className="fa-solid fa-gamepad text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              RapsGames
            </h1>
          </button>
          <div className="flex items-center gap-4">
             <span className="hidden sm:inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-medium border border-emerald-500/20">
               <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
               Offline Ready
             </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-6 max-w-6xl mx-auto w-full">
        {activeGame === 'none' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {GAMES.map((game) => (
              <div 
                key={game.id}
                onClick={() => setActiveGame(game.id)}
                className="group cursor-pointer bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-indigo-500 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${game.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                    <i className={`fa-solid ${game.icon} text-3xl text-white`}></i>
                  </div>
                  <h2 className="text-3xl font-bold mb-3">{game.title}</h2>
                  <p className="text-slate-400 mb-6 leading-relaxed">{game.description}</p>
                </div>
                <div className="flex justify-between items-center mt-auto border-t border-slate-800 pt-6">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Best Score</span>
                    <span className="text-xl font-mono text-indigo-400">{highScores[game.id] || 0}</span>
                  </div>
                  <button className="bg-slate-800 group-hover:bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold transition-colors flex items-center gap-2">
                    PLAY NOW
                    <i className="fa-solid fa-chevron-right text-xs"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="w-full flex justify-between items-center mb-6">
              <button 
                onClick={() => setActiveGame('none')}
                className="text-slate-400 hover:text-white flex items-center gap-2 transition-colors"
              >
                <i className="fa-solid fa-arrow-left"></i>
                Back to Menu
              </button>
              <div className="text-right">
                <span className="text-xs text-slate-500 uppercase block">High Score</span>
                <span className="text-xl font-mono text-indigo-400">{highScores[activeGame] || 0}</span>
              </div>
            </div>
            <div className="w-full max-w-4xl bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl relative">
              {renderGame()}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="p-8 text-center text-slate-600 text-sm border-t border-slate-900">
        <p>&copy; 2024 RapsGames. Works 100% without internet after first load.</p>
        <div className="mt-2 flex justify-center gap-4">
          <i className="fa-brands fa-react hover:text-indigo-500 cursor-pointer"></i>
          <i className="fa-brands fa-html5 hover:text-orange-500 cursor-pointer"></i>
          <i className="fa-brands fa-js hover:text-yellow-500 cursor-pointer"></i>
        </div>
      </footer>
    </div>
  );
};

export default App;
