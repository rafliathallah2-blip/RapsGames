
import React, { useState } from 'react';

interface TicTacToeProps {
  onGameOver: (score: number) => void;
}

const TicTacToe: React.FC<TicTacToeProps> = ({ onGameOver }) => {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState<string | null>(null);

  const calculateWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (i: number) => {
    if (winner || board[i]) return;
    const newBoard = [...board];
    newBoard[i] = xIsNext ? 'X' : 'O';
    setBoard(newBoard);
    setXIsNext(!xIsNext);
    
    const win = calculateWinner(newBoard);
    if (win) {
      setWinner(win);
      onGameOver(win === 'X' ? 10 : 5); // Simple scoring
    } else if (newBoard.every(sq => sq)) {
      setWinner('Draw');
    }
  };

  const reset = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
    setWinner(null);
  };

  return (
    <div className="p-12 flex flex-col items-center bg-slate-900">
      <div className="mb-8 text-center">
        {!winner ? (
          <div className="flex items-center gap-4 bg-slate-800 px-6 py-3 rounded-2xl border border-slate-700">
            <span className="text-slate-400 font-bold">NEXT PLAYER:</span>
            <span className={`text-3xl font-black ${xIsNext ? 'text-blue-500' : 'text-rose-500'}`}>
              {xIsNext ? 'X' : 'O'}
            </span>
          </div>
        ) : (
          <div className="animate-pulse">
            <h3 className="text-4xl font-black text-indigo-400 uppercase tracking-widest">
              {winner === 'Draw' ? "It's a Draw!" : `${winner} WINS!`}
            </h3>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {board.map((sq, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={`
              w-24 h-24 sm:w-32 sm:h-32 rounded-2xl border-4 border-slate-800 bg-slate-950 flex items-center justify-center text-5xl font-black
              transition-all duration-200 hover:border-slate-600 active:scale-95
              ${sq === 'X' ? 'text-blue-500' : 'text-rose-500'}
            `}
          >
            {sq}
          </button>
        ))}
      </div>

      <button 
        onClick={reset}
        className="mt-12 bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-3 rounded-2xl font-bold transition-all shadow-lg"
      >
        RESTART
      </button>
    </div>
  );
};

export default TicTacToe;
