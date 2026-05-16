
import React, { useState, useEffect } from 'react';

interface MemoryGameProps {
  onGameOver: (score: number) => void;
}

const EMOJIS = ['🎮', '🕹️', '👾', '🚀', '⭐', '💎', '🍎', '🌈', '🍕', '🐱', '🦄', '🔥'];

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const MemoryGame: React.FC<MemoryGameProps> = ({ onGameOver }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const initializeGame = () => {
    const deck = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(deck);
    setFlippedCards([]);
    setMoves(0);
    setIsGameOver(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [firstId, secondId] = newFlipped;
      
      if (cards[firstId].emoji === cards[secondId].emoji) {
        newCards[firstId].isMatched = true;
        newCards[secondId].isMatched = true;
        setCards(newCards);
        setFlippedCards([]);
        
        if (newCards.every(c => c.isMatched)) {
          setIsGameOver(true);
          const finalScore = Math.max(0, 1000 - moves * 10);
          onGameOver(finalScore);
        }
      } else {
        setTimeout(() => {
          newCards[firstId].isFlipped = false;
          newCards[secondId].isFlipped = false;
          setCards(newCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="p-8 flex flex-col items-center bg-slate-900">
      <div className="flex justify-between w-full max-w-2xl mb-8">
        <div className="bg-slate-800 px-6 py-2 rounded-xl border border-slate-700">
          <span className="text-slate-500 text-[10px] uppercase font-bold block mb-1 tracking-tighter">Moves</span>
          <span className="text-2xl font-black font-mono text-purple-400">{moves}</span>
        </div>
        <button 
          onClick={initializeGame}
          className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-6 py-2 rounded-xl border border-slate-700 transition-colors"
        >
          Reset Game
        </button>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 sm:gap-4 max-w-2xl">
        {cards.map(card => (
          <div 
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            className={`
              w-16 h-16 sm:w-20 sm:h-20 rounded-xl cursor-pointer transition-all duration-300 transform perspective-1000
              ${card.isFlipped || card.isMatched ? 'rotate-y-180 bg-slate-800' : 'bg-indigo-600 hover:bg-indigo-500 shadow-lg'}
              flex items-center justify-center text-3xl select-none
            `}
          >
            {(card.isFlipped || card.isMatched) ? card.emoji : '?'}
          </div>
        ))}
      </div>

      {isGameOver && (
        <div className="mt-8 animate-bounce text-center">
          <h3 className="text-2xl font-bold text-green-400 mb-2">Well Done!</h3>
          <p className="text-slate-400">You completed it in {moves} moves.</p>
        </div>
      )}
    </div>
  );
};

export default MemoryGame;
