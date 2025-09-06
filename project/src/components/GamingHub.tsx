import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gamepad2, 
  Trophy, 
  Star, 
  Play, 
  Pause,
  RotateCcw,
  Zap,
  Target,
  Timer,
  Award
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import NumberGuessingGame from './games/NumberGuessingGame';
import ClickerGame from './games/ClickerGame';
import MemoryGame from './games/MemoryGame';
import ReactionGame from './games/ReactionGame';

type GameType = 'number-guessing' | 'clicker' | 'memory' | 'reaction';

interface Game {
  id: GameType;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  bgColor: string;
  earnings: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

const games: Game[] = [
  {
    id: 'number-guessing',
    title: 'Number Guessing',
    description: 'Guess the number and earn coins',
    icon: Target,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/20',
    earnings: '$0.10 - $2.00',
    difficulty: 'Easy'
  },
  {
    id: 'clicker',
    title: 'Speed Clicker',
    description: 'Click as fast as you can!',
    icon: Zap,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/20',
    earnings: '$0.05 - $1.50',
    difficulty: 'Easy'
  },
  {
    id: 'memory',
    title: 'Memory Master',
    description: 'Test your memory skills',
    icon: Star,
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/20',
    earnings: '$0.20 - $5.00',
    difficulty: 'Medium'
  },
  {
    id: 'reaction',
    title: 'Reaction Time',
    description: 'How fast are your reflexes?',
    icon: Timer,
    color: 'text-green-400',
    bgColor: 'bg-green-500/20',
    earnings: '$0.15 - $3.00',
    difficulty: 'Medium'
  }
];

const GamingHub = () => {
  const [selectedGame, setSelectedGame] = useState<GameType | null>(null);
  const { userProfile, updateUserProfile } = useAuth();

  const handleGameComplete = async (earnings: number, gameType: GameType) => {
    if (userProfile) {
      const newBalance = userProfile.balance + earnings;
      const newTotalEarnings = userProfile.totalEarnings + earnings;
      const newGamesPlayed = userProfile.gamesPlayed + 1;
      const newLevel = Math.floor(newGamesPlayed / 10) + 1;

      await updateUserProfile({
        balance: newBalance,
        totalEarnings: newTotalEarnings,
        gamesPlayed: newGamesPlayed,
        level: newLevel
      });
    }
  };

  const renderGame = () => {
    switch (selectedGame) {
      case 'number-guessing':
        return (
          <NumberGuessingGame
            onGameComplete={(earnings) => handleGameComplete(earnings, 'number-guessing')}
            onBack={() => setSelectedGame(null)}
          />
        );
      case 'clicker':
        return (
          <ClickerGame
            onGameComplete={(earnings) => handleGameComplete(earnings, 'clicker')}
            onBack={() => setSelectedGame(null)}
          />
        );
      case 'memory':
        return (
          <MemoryGame
            onGameComplete={(earnings) => handleGameComplete(earnings, 'memory')}
            onBack={() => setSelectedGame(null)}
          />
        );
      case 'reaction':
        return (
          <ReactionGame
            onGameComplete={(earnings) => handleGameComplete(earnings, 'reaction')}
            onBack={() => setSelectedGame(null)}
          />
        );
      default:
        return null;
    }
  };

  if (selectedGame) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedGame}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="h-full"
        >
          {renderGame()}
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-white mb-2"
        >
          Gaming Hub
        </motion.h1>
        <p className="text-blue-200">Play games and earn real money!</p>
      </div>

      {/* Player Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
      >
        <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-xl p-6 border border-green-500/20">
          <div className="flex items-center justify-between mb-2">
            <Award className="text-green-400" size={24} />
            <span className="text-green-400 text-sm font-medium">Current Balance</span>
          </div>
          <p className="text-2xl font-bold text-white">${userProfile?.balance?.toFixed(2) || '0.00'}</p>
        </div>

        <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20">
          <div className="flex items-center justify-between mb-2">
            <Gamepad2 className="text-blue-400" size={24} />
            <span className="text-blue-400 text-sm font-medium">Games Played</span>
          </div>
          <p className="text-2xl font-bold text-white">{userProfile?.gamesPlayed || 0}</p>
        </div>

        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20">
          <div className="flex items-center justify-between mb-2">
            <Trophy className="text-purple-400" size={24} />
            <span className="text-purple-400 text-sm font-medium">Player Level</span>
          </div>
          <p className="text-2xl font-bold text-white">{userProfile?.level || 1}</p>
        </div>
      </motion.div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {games.map((game, index) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-white/30 transition-all duration-300 cursor-pointer"
            onClick={() => setSelectedGame(game.id)}
          >
            <div className={`w-12 h-12 ${game.bgColor} rounded-xl flex items-center justify-center mb-4`}>
              <game.icon className={game.color} size={24} />
            </div>
            
            <h3 className="text-lg font-semibold text-white mb-2">{game.title}</h3>
            <p className="text-blue-200 text-sm mb-4">{game.description}</p>
            
            <div className="flex justify-between items-center mb-3">
              <span className="text-green-400 font-medium text-sm">{game.earnings}</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                game.difficulty === 'Easy' 
                  ? 'bg-green-500/20 text-green-400' 
                  : game.difficulty === 'Medium'
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {game.difficulty}
              </span>
            </div>
            
            <button className="w-full py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all duration-300 flex items-center justify-center">
              <Play className="mr-2" size={16} />
              Play Now
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default GamingHub;