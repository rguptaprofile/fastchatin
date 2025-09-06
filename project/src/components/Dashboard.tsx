import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  MessageCircle, 
  Gamepad2, 
  Wallet, 
  Settings, 
  LogOut,
  User,
  TrendingUp,
  Trophy,
  Zap
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import ChatBot from './ChatBot';
import GamingHub from './GamingHub';
import WalletManager from './WalletManager';
import MoodAnalyzer from './MoodAnalyzer';

type TabType = 'home' | 'chat' | 'games' | 'wallet' | 'settings';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const { userProfile, logout } = useAuth();

  const tabs = [
    { id: 'home' as TabType, label: 'Home', icon: Home },
    { id: 'chat' as TabType, label: 'AI Chat', icon: MessageCircle },
    { id: 'games' as TabType, label: 'Games', icon: Gamepad2 },
    { id: 'wallet' as TabType, label: 'Wallet', icon: Wallet },
    { id: 'settings' as TabType, label: 'Settings', icon: Settings }
  ];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'chat':
        return <ChatBot />;
      case 'games':
        return <GamingHub />;
      case 'wallet':
        return <WalletManager />;
      case 'settings':
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Settings</h2>
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <h3 className="text-white font-semibold mb-2">Account Settings</h3>
                <p className="text-blue-200 text-sm">Manage your account preferences</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-colors flex items-center justify-center"
              >
                <LogOut className="mr-2" size={18} />
                Sign Out
              </button>
            </div>
          </div>
        );
      default:
        return (
          <div className="p-6">
            {/* Header */}
            <div className="mb-8">
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-white mb-2"
              >
                Welcome back, {userProfile?.displayName}!
              </motion.h1>
              <p className="text-blue-200">Your AI-powered gaming dashboard</p>
            </div>

            {/* Mood Analyzer */}
            <MoodAnalyzer />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-xl p-6 border border-green-500/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <Wallet className="text-green-400" size={24} />
                  <span className="text-green-400 text-sm font-medium">Balance</span>
                </div>
                <p className="text-2xl font-bold text-white">${userProfile?.balance?.toFixed(2) || '0.00'}</p>
                <p className="text-green-300 text-sm">Available to withdraw</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <TrendingUp className="text-blue-400" size={24} />
                  <span className="text-blue-400 text-sm font-medium">Earnings</span>
                </div>
                <p className="text-2xl font-bold text-white">${userProfile?.totalEarnings?.toFixed(2) || '0.00'}</p>
                <p className="text-blue-300 text-sm">Total earned</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <Gamepad2 className="text-purple-400" size={24} />
                  <span className="text-purple-400 text-sm font-medium">Games</span>
                </div>
                <p className="text-2xl font-bold text-white">{userProfile?.gamesPlayed || 0}</p>
                <p className="text-purple-300 text-sm">Games played</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-r from-orange-500/20 to-yellow-500/20 backdrop-blur-sm rounded-xl p-6 border border-orange-500/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <Trophy className="text-orange-400" size={24} />
                  <span className="text-orange-400 text-sm font-medium">Level</span>
                </div>
                <p className="text-2xl font-bold text-white">{userProfile?.level || 1}</p>
                <p className="text-orange-300 text-sm">Current level</p>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6"
            >
              <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => setActiveTab('chat')}
                  className="p-4 bg-blue-600/20 hover:bg-blue-600/30 rounded-xl transition-colors text-left"
                >
                  <MessageCircle className="text-blue-400 mb-2" size={24} />
                  <p className="text-white font-medium">Start AI Chat</p>
                  <p className="text-blue-200 text-sm">Chat with Gemini AI</p>
                </button>
                
                <button
                  onClick={() => setActiveTab('games')}
                  className="p-4 bg-purple-600/20 hover:bg-purple-600/30 rounded-xl transition-colors text-left"
                >
                  <Gamepad2 className="text-purple-400 mb-2" size={24} />
                  <p className="text-white font-medium">Play Games</p>
                  <p className="text-purple-200 text-sm">Earn while you play</p>
                </button>
                
                <button
                  onClick={() => setActiveTab('wallet')}
                  className="p-4 bg-green-600/20 hover:bg-green-600/30 rounded-xl transition-colors text-left"
                >
                  <Wallet className="text-green-400 mb-2" size={24} />
                  <p className="text-white font-medium">Manage Wallet</p>
                  <p className="text-green-200 text-sm">Withdraw earnings</p>
                </button>
              </div>
            </motion.div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex">
      {/* Sidebar */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-20 lg:w-64 bg-black/20 backdrop-blur-lg border-r border-white/10"
      >
        <div className="p-4 lg:p-6">
          {/* Logo */}
          <div className="flex items-center mb-8">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
              <Zap className="text-white" size={20} />
            </div>
            <span className="text-white font-bold text-lg hidden lg:block">FaceAuth AI</span>
          </div>

          {/* User Profile */}
          <div className="mb-8 hidden lg:block">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="text-white" size={20} />
              </div>
              <div>
                <p className="text-white font-medium text-sm">{userProfile?.displayName}</p>
                <p className="text-blue-200 text-xs">Level {userProfile?.level}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-3 lg:px-4 py-3 rounded-xl transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white shadow-lg'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <tab.icon size={20} />
                <span className="hidden lg:block">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full overflow-y-auto"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Dashboard;