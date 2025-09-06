import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Timer, Trophy, RotateCcw, Zap } from 'lucide-react';

interface ReactionGameProps {
  onGameComplete: (earnings: number) => void;
  onBack: () => void;
}

const ReactionGame: React.FC<ReactionGameProps> = ({ onGameComplete, onBack }) => {
  const [gameStatus, setGameStatus] = useState<'ready' | 'waiting' | 'react' | 'early' | 'finished'>('ready');
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [round, setRound] = useState(1);
  const [totalReactionTime, setTotalReactionTime] = useState(0);
  const [earnings, setEarnings] = useState(0);
  const [attempts, setAttempts] = useState<number[]>([]);
  
  const timeoutRef = useRef<NodeJS.Timeout>();
  const startTimeRef = useRef<number>();

  const maxRounds = 5;

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const startGame = () => {
    setGameStatus('ready');
    setRound(1);
    setAttempts([]);
    setTotalReactionTime(0);
    setEarnings(0);
    startRound();
  };

  const startRound = () => {
    setGameStatus('waiting');
    setReactionTime(null);
    
    // Random delay between 2-5 seconds
    const delay = Math.random() * 3000 + 2000;
    
    timeoutRef.current = setTimeout(() => {
      setGameStatus('react');
      startTimeRef.current = Date.now();
    }, delay);
  };

  const handleClick = () => {
    if (gameStatus === 'waiting') {
      // Clicked too early
      setGameStatus('early');
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      setTimeout(() => {
        if (round < maxRounds) {
          setRound(prev => prev + 1);
          startRound();
        } else {
          finishGame();
        }
      }, 2000);
    } else if (gameStatus === 'react') {
      // Valid reaction
      const endTime = Date.now();
      const reactionMs = endTime - (startTimeRef.current || endTime);
      setReactionTime(reactionMs);
      setTotalReactionTime(prev => prev + reactionMs);
      setAttempts(prev => [...prev, reactionMs]);
      
      setTimeout(() => {
        if (round < maxRounds) {
          setRound(prev => prev + 1);
          startRound();
        } else {
          finishGame();
        }
      }, 2000);
    }
  };

  const finishGame = () => {
    setGameStatus('finished');
    
    // Calculate earnings based on average reaction time
    const validAttempts = attempts.filter(time => time > 0);
    if (validAttempts.length === 0) {
      setEarnings(0);
      onGameComplete(0);
      return;
    }
    
    const averageTime = validAttempts.reduce((sum, time) => sum + time, 0) / validAttempts.length;
    
    // Better reaction time = higher earnings
    let multiplier = 1;
    if (averageTime < 200) multiplier = 3;
    else if (averageTime < 300) multiplier = 2.5;
    else if (averageTime < 400) multiplier = 2;
    else if (averageTime < 500) multiplier = 1.5;
    
    const baseEarning = 0.15;
    const totalEarnings = Math.min(baseEarning * multiplier * (validAttempts.length / maxRounds), 3.0);
    
    setEarnings(totalEarnings);
    onGameComplete(totalEarnings);
  };

  const resetGame = () => {
    setGameStatus('ready');
    setRound(1);
    setAttempts([]);
    setTotalReactionTime(0);
    setReactionTime(null);
    setEarnings(0);
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const getStatusColor = () => {
    switch (gameStatus) {
      case 'waiting':
        return 'from-red-500 to-orange-500';
      case 'react':
        return 'from-green-500 to-emerald-500';
      case 'early':
        return 'from-red-600 to-red-700';
      default:
        return 'from-blue-500 to-purple-500';
    }
  };

  const getStatusText = () => {
    switch (gameStatus) {
      case 'waiting':
        return 'Wait...';
      case 'react':
        return 'CLICK NOW!';
      case 'early':
        return 'Too early!';
      case 'finished':
        return 'Game Complete';
      default:
        return 'Ready to start';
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
            <Timer className="text-green-400 mr-2" size={24} />
            <h2 className="text-xl font-bold text-white">Reaction Time</h2>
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
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <Timer className="text-white" size={32} />
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-green-500/20 rounded-xl p-3">
                <p className="text-green-400 text-sm">Round</p>
                <p className="text-white font-bold text-xl">{round}/{maxRounds}</p>
              </div>
              <div className="bg-blue-500/20 rounded-xl p-3">
                <p className="text-blue-400 text-sm">Best Time</p>
                <p className="text-white font-bold text-xl">
                  {attempts.length > 0 ? `${Math.min(...attempts)}ms` : '-'}
                </p>
              </div>
            </div>
          </div>

          {/* Game Area */}
          <div className="mb-6">
            {gameStatus === 'ready' && (
              <div className="text-center">
                <p className="text-white mb-4">Test your reaction time!</p>
                <p className="text-blue-200 text-sm mb-6">
                  Click when the screen turns green. 5 rounds total.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGame}
                  className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold text-lg flex items-center mx-auto"
                >
                  <Zap className="mr-2" size={20} />
                  Start Test
                </motion.button>
              </div>
            )}

            {(gameStatus === 'waiting' || gameStatus === 'react' || gameStatus === 'early') && (
              <div className="text-center">
                <motion.div
                  className={`w-48 h-48 rounded-full mx-auto mb-4 cursor-pointer bg-gradient-to-r ${getStatusColor()} flex items-center justify-center`}
                  onClick={handleClick}
                  animate={{ scale: gameStatus === 'react' ? [1, 1.1, 1] : 1 }}
                  transition={{ duration: 0.2, repeat: gameStatus === 'react' ? Infinity : 0 }}
                >
                  <div className="text-white font-bold text-xl">
                    {getStatusText()}
                  </div>
                </motion.div>
                
                {reactionTime && gameStatus !== 'early' && (
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-green-400 font-bold text-lg"
                  >
                    {reactionTime}ms
                  </motion.p>
                )}
                
                {gameStatus === 'early' && (
                  <p className="text-red-400 font-bold">Wait for green!</p>
                )}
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
                  <p className="text-white font-bold text-xl">Test Complete!</p>
                  <p className="text-green-400">
                    Average: {attempts.length > 0 ? Math.round(attempts.reduce((sum, time) => sum + time, 0) / attempts.length) : 0}ms
                  </p>
                  <p className="text-blue-400 font-bold">Earned: ${earnings.toFixed(2)}</p>
                </motion.div>

                {/* Results breakdown */}
                <div className="bg-white/10 rounded-xl p-4 mb-6">
                  <h4 className="text-white font-semibold mb-2">Results:</h4>
                  {attempts.map((time, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="text-blue-200">Round {index + 1}:</span>
                      <span className="text-white">{time}ms</span>
                    </div>
                  ))}
                </div>
                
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

export default ReactionGame;