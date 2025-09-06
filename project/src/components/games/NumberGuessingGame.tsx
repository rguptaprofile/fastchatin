import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Target, Trophy, RotateCcw } from 'lucide-react';

interface NumberGuessingGameProps {
  onGameComplete: (earnings: number) => void;
  onBack: () => void;
}

const NumberGuessingGame: React.FC<NumberGuessingGameProps> = ({ onGameComplete, onBack }) => {
  const [targetNumber, setTargetNumber] = useState(0);
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [feedback, setFeedback] = useState('');
  const [earnings, setEarnings] = useState(0);
  const [range, setRange] = useState({ min: 1, max: 100 });

  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const newTarget = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
    setTargetNumber(newTarget);
    setGuess('');
    setAttempts(0);
    setGameStatus('playing');
    setFeedback(`Guess a number between ${range.min} and ${range.max}!`);
    setEarnings(0);
  };

  const makeGuess = () => {
    const guessNumber = parseInt(guess);
    
    if (isNaN(guessNumber) || guessNumber < range.min || guessNumber > range.max) {
      setFeedback(`Please enter a number between ${range.min} and ${range.max}`);
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (guessNumber === targetNumber) {
      setGameStatus('won');
      const maxEarnings = 2.0;
      const calculatedEarnings = Math.max(0.1, maxEarnings - (newAttempts - 1) * 0.2);
      setEarnings(calculatedEarnings);
      setFeedback(`🎉 Correct! You earned $${calculatedEarnings.toFixed(2)}!`);
      onGameComplete(calculatedEarnings);
    } else if (newAttempts >= 7) {
      setGameStatus('lost');
      setFeedback(`💔 Game over! The number was ${targetNumber}`);
    } else {
      const hint = guessNumber < targetNumber ? 'higher' : 'lower';
      setFeedback(`Try ${hint}! Attempts: ${newAttempts}/7`);
    }

    setGuess('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && gameStatus === 'playing') {
      makeGuess();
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
            <Target className="text-blue-400 mr-2" size={24} />
            <h2 className="text-xl font-bold text-white">Number Guessing</h2>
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
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <Target className="text-white" size={32} />
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-500/20 rounded-xl p-3">
                <p className="text-blue-400 text-sm">Attempts</p>
                <p className="text-white font-bold text-xl">{attempts}/7</p>
              </div>
              <div className="bg-green-500/20 rounded-xl p-3">
                <p className="text-green-400 text-sm">Potential Earnings</p>
                <p className="text-white font-bold text-xl">
                  ${Math.max(0.1, 2.0 - attempts * 0.2).toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* Feedback */}
          <motion.div
            key={feedback}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-6"
          >
            <p className="text-white text-lg font-medium">{feedback}</p>
          </motion.div>

          {/* Input and Actions */}
          {gameStatus === 'playing' ? (
            <div className="space-y-4">
              <input
                type="number"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter your guess"
                min={range.min}
                max={range.max}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white text-center text-xl placeholder-blue-200 focus:outline-none focus:border-blue-400 focus:bg-white/20 transition-all duration-300"
              />
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={makeGuess}
                disabled={!guess}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all duration-300"
              >
                Make Guess
              </motion.button>
            </div>
          ) : (
            <div className="space-y-4">
              {gameStatus === 'won' && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-center"
                >
                  <Trophy className="text-yellow-400 mx-auto mb-2" size={48} />
                  <p className="text-green-400 font-bold text-xl">Congratulations!</p>
                  <p className="text-white">You earned ${earnings.toFixed(2)}!</p>
                </motion.div>
              )}
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={startNewGame}
                className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center"
              >
                <RotateCcw className="mr-2" size={18} />
                Play Again
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default NumberGuessingGame;