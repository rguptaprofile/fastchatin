import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Zap, Timer, Trophy, RotateCcw } from 'lucide-react';

interface ClickerGameProps {
  onGameComplete: (earnings: number) => void;
  onBack: () => void;
}

const ClickerGame: React.FC<ClickerGameProps> = ({ onGameComplete, onBack }) => {
  const [clicks, setClicks] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [gameStatus, setGameStatus] = useState<'ready' | 'playing' | 'finished'>('ready');
  const [earnings, setEarnings] = useState(0);
  const [clickEffects, setClickEffects] = useState<Array<{ id: number, x: number, y: number }>>([]);
  const timerRef = useRef<NodeJS.Timeout>();
  const gameAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gameStatus === 'playing' && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameStatus === 'playing') {
      finishGame();
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [timeLeft, gameStatus]);

  const startGame = () => {
    setClicks(0);
    setTimeLeft(10);
    setGameStatus('playing');
    setEarnings(0);
    setClickEffects([]);
  };

  const finishGame = () => {
    setGameStatus('finished');
    // Calculate earnings based on clicks
    const baseEarning = 0.05;
    const bonusEarning = Math.floor(clicks / 10) * 0.1;
    const totalEarnings = Math.min(baseEarning + bonusEarning + (clicks * 0.01), 1.5);
    setEarnings(totalEarnings);
    onGameComplete(totalEarnings);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (gameStatus !== 'playing') return;
    
    setClicks(prev => prev + 1);
    
    // Add visual effect
    const rect = gameAreaRef.current?.getBoundingClientRect();
    if (rect) {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const effectId = Date.now();
      
      setClickEffects(prev => [...prev, { id: effectId, x, y }]);
      
      // Remove effect after animation
      setTimeout(() => {
        setClickEffects(prev => prev.filter(effect => effect.id !== effectId));
      }, 1000);
    }
  };

  const resetGame = () => {
    setClicks(0);
    setTimeLeft(10);
    setGameStatus('ready');
    setEarnings(0);
    setClickEffects([]);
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
            <Zap className="text-yellow-400 mr-2" size={24} />
            <h2 className="text-xl font-bold text-white">Speed Clicker</h2>
          </div>
        </div>
      </div>

      {/* Game Content */}
      <div className="flex-1 p-6 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full border border-white/20"
        >
          {/* Game Stats */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <Zap className="text-white" size={32} />
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-yellow-500/20 rounded-xl p-3">
                <p className="text-yellow-400 text-sm">Clicks</p>
                <p className="text-white font-bold text-xl">{clicks}</p>
              </div>
              <div className="bg-blue-500/20 rounded-xl p-3">
                <p className="text-blue-400 text-sm">Time Left</p>
                <p className="text-white font-bold text-xl">{timeLeft}s</p>
              </div>
            </div>
          </div>

          {/* Game Area */}
          <div className="mb-6">
            {gameStatus === 'ready' && (
              <div className="text-center">
                <p className="text-white mb-4">Click as fast as you can for 10 seconds!</p>
                <p className="text-blue-200 text-sm mb-6">Earn more with faster clicking</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGame}
                  className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-xl font-bold text-lg"
                >
                  Start Game
                </motion.button>
              </div>
            )}

            {gameStatus === 'playing' && (
              <div className="text-center">
                <div 
                  ref={gameAreaRef}
                  className="relative w-48 h-48 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-full mx-auto mb-4 cursor-pointer border-4 border-yellow-400/30 hover:border-yellow-400/50 transition-colors flex items-center justify-center"
                  onClick={handleClick}
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.1 }}
                    key={clicks}
                    className="text-white font-bold text-2xl"
                  >
                    CLICK!
                  </motion.div>
                  
                  {/* Click effects */}
                  {clickEffects.map((effect) => (
                    <motion.div
                      key={effect.id}
                      initial={{ scale: 0, opacity: 1 }}
                      animate={{ scale: 1.5, opacity: 0, y: -50 }}
                      transition={{ duration: 1 }}
                      className="absolute text-yellow-400 font-bold pointer-events-none"
                      style={{ left: effect.x, top: effect.y }}
                    >
                      +1
                    </motion.div>
                  ))}
                </div>
                <p className="text-yellow-400">Keep clicking! CPS: {(clicks / Math.max(1, 10 - timeLeft)).toFixed(1)}</p>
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
                  <p className="text-white font-bold text-xl">Game Complete!</p>
                  <p className="text-yellow-400">Total Clicks: {clicks}</p>
                  <p className="text-green-400 font-bold">Earned: ${earnings.toFixed(2)}</p>
                </motion.div>
                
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
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ClickerGame;