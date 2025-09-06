import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Trophy, RotateCcw, Eye } from 'lucide-react';

interface MemoryGameProps {
  onGameComplete: (earnings: number) => void;
  onBack: () => void;
}

interface Card {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const MemoryGame: React.FC<MemoryGameProps> = ({ onGameComplete, onBack }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matches, setMatches] = useState(0);
  const [moves, setMoves] = useState(0);
  const [gameStatus, setGameStatus] = useState<'ready' | 'playing' | 'finished'>('ready');
  const [earnings, setEarnings] = useState(0);
  const [level, setLevel] = useState(1);

  const emojis = ['🎮', '🎯', '🏆', '⭐', '🔥', '💎', '🎪', '🎨', '🎵', '🎬', '🎭', '🎪'];

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [first, second] = flippedCards;
      const firstCard = cards.find(card => card.id === first);
      const secondCard = cards.find(card => card.id === second);

      if (firstCard && secondCard && firstCard.value === secondCard.value) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            card.id === first || card.id === second 
              ? { ...card, isMatched: true }
              : card
          ));
          setMatches(prev => prev + 1);
          setFlippedCards([]);
        }, 1000);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            card.id === first || card.id === second 
              ? { ...card, isFlipped: false }
              : card
          ));
          setFlippedCards([]);
        }, 1000);
      }
      setMoves(prev => prev + 1);
    }
  }, [flippedCards, cards]);

  useEffect(() => {
    const totalPairs = (level + 1) * 2;
    if (matches === totalPairs && gameStatus === 'playing') {
      finishGame();
    }
  }, [matches, level, gameStatus]);

  const initializeGame = () => {
    const pairs = level + 1; // Level 1 = 2 pairs, Level 2 = 3 pairs, etc.
    const gameEmojis = emojis.slice(0, pairs);
    const cardPairs = [...gameEmojis, ...gameEmojis];
    
    const shuffledCards = cardPairs
      .map((value, index) => ({
        id: index,
        value,
        isFlipped: false,
        isMatched: false
      }))
      .sort(() => Math.random() - 0.5);

    setCards(shuffledCards);
    setFlippedCards([]);
    setMatches(0);
    setMoves(0);
    setEarnings(0);
  };

  const startGame = () => {
    setGameStatus('playing');
    initializeGame();
  };

  const finishGame = () => {
    setGameStatus('finished');
    
    // Calculate earnings based on performance
    const baseEarning = level * 0.5;
    const moveBonus = Math.max(0, (level * 4) - moves) * 0.1;
    const totalEarnings = Math.min(baseEarning + moveBonus, 5.0);
    
    setEarnings(totalEarnings);
    onGameComplete(totalEarnings);
  };

  const handleCardClick = (cardId: number) => {
    if (gameStatus !== 'playing' || flippedCards.length >= 2) return;
    
    const card = cards.find(c => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched) return;

    setCards(prev => prev.map(c => 
      c.id === cardId ? { ...c, isFlipped: true } : c
    ));
    setFlippedCards(prev => [...prev, cardId]);
  };

  const resetGame = () => {
    setGameStatus('ready');
    setCards([]);
    setFlippedCards([]);
    setMatches(0);
    setMoves(0);
    setEarnings(0);
  };

  const nextLevel = () => {
    if (level < 5) {
      setLevel(prev => prev + 1);
      resetGame();
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="mr-2" size={20} />
            Back to Games
          </button>
          <div className="flex items-center">
            <Star className="text-purple-400 mr-2" size={24} />
            <h2 className="text-xl font-bold text-white">Memory Master</h2>
          </div>
        </div>
      </div>

      {/* Game Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-2xl mx-auto border border-white/20"
        >
          {/* Game Stats */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <Star className="text-white" size={32} />
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-purple-500/20 rounded-xl p-3">
                <p className="text-purple-400 text-sm">Level</p>
                <p className="text-white font-bold text-xl">{level}</p>
              </div>
              <div className="bg-blue-500/20 rounded-xl p-3">
                <p className="text-blue-400 text-sm">Matches</p>
                <p className="text-white font-bold text-xl">{matches}/{(level + 1)}</p>
              </div>
              <div className="bg-orange-500/20 rounded-xl p-3">
                <p className="text-orange-400 text-sm">Moves</p>
                <p className="text-white font-bold text-xl">{moves}</p>
              </div>
            </div>
          </div>

          {/* Game Area */}
          <div className="mb-6">
            {gameStatus === 'ready' && (
              <div className="text-center">
                <p className="text-white mb-4">Match all the pairs to win!</p>
                <p className="text-blue-200 text-sm mb-6">
                  Level {level}: Find {level + 1} pairs with fewer moves for higher earnings
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGame}
                  className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-bold text-lg flex items-center mx-auto"
                >
                  <Eye className="mr-2" size={20} />
                  Start Level {level}
                </motion.button>
              </div>
            )}

            {gameStatus === 'playing' && (
              <div className={`grid gap-3 mx-auto max-w-sm ${
                level <= 2 ? 'grid-cols-3' : level <= 4 ? 'grid-cols-4' : 'grid-cols-5'
              }`}>
                {cards.map((card) => (
                  <motion.div
                    key={card.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`aspect-square rounded-xl cursor-pointer transition-all duration-300 ${
                      card.isFlipped || card.isMatched
                        ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                        : 'bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-2 border-white/20'
                    }`}
                    onClick={() => handleCardClick(card.id)}
                  >
                    <div className="h-full flex items-center justify-center text-2xl">
                      {card.isFlipped || card.isMatched ? card.value : '?'}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {gameStatus === 'finished' && (
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="mb-6"
                >
                  <Trophy className="text-yellow-400 mx-auto mb-2" size={48} />
                  <p className="text-white font-bold text-xl">Level {level} Complete!</p>
                  <p className="text-purple-400">Moves: {moves}</p>
                  <p className="text-green-400 font-bold">Earned: ${earnings.toFixed(2)}</p>
                </motion.div>
                
                <div className="space-y-3">
                  {level < 5 && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={nextLevel}
                      className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl font-semibold transition-all duration-300"
                    >
                      Next Level
                    </motion.button>
                  )}
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={resetGame}
                    className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center"
                  >
                    <RotateCcw className="mr-2" size={18} />
                    Play Again
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MemoryGame;