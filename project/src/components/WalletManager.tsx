import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wallet, 
  CreditCard, 
  TrendingUp, 
  Download, 
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Transaction {
  id: string;
  type: 'earning' | 'withdrawal' | 'deposit';
  amount: number;
  description: string;
  timestamp: Date;
  status: 'completed' | 'pending' | 'failed';
}

const WalletManager = () => {
  const { userProfile } = useAuth();
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawMethod, setWithdrawMethod] = useState<'paypal' | 'bank' | 'crypto'>('paypal');
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock transaction history
  const [transactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'earning',
      amount: 2.50,
      description: 'Memory Game - Level 3',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      status: 'completed'
    },
    {
      id: '2',
      type: 'earning',
      amount: 1.20,
      description: 'Speed Clicker Game',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      status: 'completed'
    },
    {
      id: '3',
      type: 'withdrawal',
      amount: -5.00,
      description: 'PayPal Withdrawal',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      status: 'completed'
    },
    {
      id: '4',
      type: 'earning',
      amount: 0.80,
      description: 'Reaction Time Game',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
      status: 'completed'
    }
  ]);

  const handleWithdraw = async () => {
    const amount = parseFloat(withdrawAmount);
    
    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    
    if (!userProfile || amount > userProfile.balance) {
      alert('Insufficient balance');
      return;
    }
    
    if (amount < 1.0) {
      alert('Minimum withdrawal amount is $1.00');
      return;
    }

    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setShowWithdrawModal(false);
      setWithdrawAmount('');
      alert(`Withdrawal of $${amount.toFixed(2)} via ${withdrawMethod} has been processed!`);
    }, 2000);
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'earning':
        return <ArrowDownLeft className="text-green-400" size={16} />;
      case 'withdrawal':
        return <ArrowUpRight className="text-red-400" size={16} />;
      case 'deposit':
        return <ArrowDownLeft className="text-blue-400" size={16} />;
      default:
        return <DollarSign className="text-gray-400" size={16} />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-400" size={16} />;
      case 'pending':
        return <Clock className="text-yellow-400" size={16} />;
      case 'failed':
        return <AlertCircle className="text-red-400" size={16} />;
      default:
        return null;
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-white mb-2"
        >
          Wallet Manager
        </motion.h1>
        <p className="text-blue-200">Manage your earnings and withdrawals</p>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-xl p-6 border border-green-500/20"
        >
          <div className="flex items-center justify-between mb-4">
            <Wallet className="text-green-400" size={28} />
            <span className="text-green-400 text-sm font-medium">Available Balance</span>
          </div>
          <p className="text-3xl font-bold text-white mb-2">
            ${userProfile?.balance?.toFixed(2) || '0.00'}
          </p>
          <p className="text-green-300 text-sm">Ready to withdraw</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20"
        >
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="text-blue-400" size={28} />
            <span className="text-blue-400 text-sm font-medium">Total Earned</span>
          </div>
          <p className="text-3xl font-bold text-white mb-2">
            ${userProfile?.totalEarnings?.toFixed(2) || '0.00'}
          </p>
          <p className="text-blue-300 text-sm">Lifetime earnings</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20"
        >
          <div className="flex items-center justify-between mb-4">
            <Download className="text-purple-400" size={28} />
            <span className="text-purple-400 text-sm font-medium">This Month</span>
          </div>
          <p className="text-3xl font-bold text-white mb-2">
            ${(userProfile?.totalEarnings || 0 * 0.3).toFixed(2)}
          </p>
          <p className="text-purple-300 text-sm">Current month</p>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-4 mb-8"
      >
        <button
          onClick={() => setShowWithdrawModal(true)}
          disabled={!userProfile?.balance || userProfile.balance < 1.0}
          className="flex-1 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center"
        >
          <Download className="mr-2" size={20} />
          Withdraw Funds
        </button>
        
        <button className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center">
          <CreditCard className="mr-2" size={20} />
          Payment Methods
        </button>
      </motion.div>

      {/* Transaction History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20"
      >
        <div className="p-6 border-b border-white/10">
          <h3 className="text-xl font-semibold text-white">Recent Transactions</h3>
        </div>
        
        <div className="p-6">
          {transactions.length === 0 ? (
            <div className="text-center py-8">
              <DollarSign className="text-white/30 mx-auto mb-3" size={48} />
              <p className="text-white/70">No transactions yet</p>
              <p className="text-white/50 text-sm">Start playing games to earn!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                      {getTransactionIcon(transaction.type)}
                    </div>
                    <div>
                      <p className="text-white font-medium">{transaction.description}</p>
                      <p className="text-white/60 text-sm">
                        {transaction.timestamp.toLocaleDateString()} at{' '}
                        {transaction.timestamp.toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right flex items-center space-x-2">
                    <div>
                      <p className={`font-bold ${
                        transaction.amount > 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                      </p>
                    </div>
                    {getStatusIcon(transaction.status)}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>

      {/* Withdrawal Modal */}
      <AnimatePresence>
        {showWithdrawModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 max-w-md w-full border border-white/20"
            >
              <h3 className="text-xl font-semibold text-white mb-6">Withdraw Funds</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white/70 text-sm mb-2">Amount to withdraw</label>
                  <input
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="0.00"
                    min="1"
                    max={userProfile?.balance}
                    step="0.01"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:border-blue-400 focus:bg-white/20 transition-all duration-300"
                  />
                  <p className="text-white/50 text-sm mt-1">
                    Available: ${userProfile?.balance?.toFixed(2) || '0.00'} • Min: $1.00
                  </p>
                </div>
                
                <div>
                  <label className="block text-white/70 text-sm mb-2">Withdrawal method</label>
                  <select
                    value={withdrawMethod}
                    onChange={(e) => setWithdrawMethod(e.target.value as any)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-blue-400 focus:bg-white/20 transition-all duration-300"
                  >
                    <option value="paypal" className="bg-gray-800">PayPal</option>
                    <option value="bank" className="bg-gray-800">Bank Transfer</option>
                    <option value="crypto" className="bg-gray-800">Cryptocurrency</option>
                  </select>
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setShowWithdrawModal(false)}
                    className="flex-1 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  
                  <button
                    onClick={handleWithdraw}
                    disabled={isProcessing || !withdrawAmount}
                    className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all duration-300"
                  >
                    {isProcessing ? (
                      <div className="flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      'Withdraw'
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WalletManager;