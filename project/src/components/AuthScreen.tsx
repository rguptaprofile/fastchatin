import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Mic, MicOff, Eye, UserPlus, LogIn, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import FaceRecognition from './FaceRecognition';
import VoiceRecognition from './VoiceRecognition';

const AuthScreen = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showFaceAuth, setShowFaceAuth] = useState(false);
  const [showVoiceAuth, setShowVoiceAuth] = useState(false);
  const [faceData, setFaceData] = useState<string>('');
  const [voicePattern, setVoicePattern] = useState<string>('');
  
  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!isLogin && !displayName) {
      setError('Please enter your name');
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        await signIn(email, password);
      } else {
        await signUp(email, password, displayName);
      }
    } catch (error: any) {
      setError(error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleFaceCapture = useCallback((faceDataUrl: string) => {
    setFaceData(faceDataUrl);
    setShowFaceAuth(false);
  }, []);

  const handleVoiceCapture = useCallback((voicePattern: string) => {
    setVoicePattern(voicePattern);
    setShowVoiceAuth(false);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <AnimatePresence>
        {showFaceAuth && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <FaceRecognition
              onCapture={handleFaceCapture}
              onClose={() => setShowFaceAuth(false)}
            />
          </motion.div>
        )}
        
        {showVoiceAuth && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <VoiceRecognition
              onCapture={handleVoiceCapture}
              onClose={() => setShowVoiceAuth(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <Sparkles className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">FaceAuth AI</h1>
            <p className="text-blue-200">Secure authentication with AI technology</p>
          </motion.div>

          <div className="flex mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-l-xl transition-all duration-300 ${
                isLogin 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'bg-white/10 text-blue-200 hover:bg-white/20'
              }`}
            >
              <LogIn className="inline mr-2" size={18} />
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-r-xl transition-all duration-300 ${
                !isLogin 
                  ? 'bg-purple-600 text-white shadow-lg' 
                  : 'bg-white/10 text-blue-200 hover:bg-white/20'
              }`}
            >
              <UserPlus className="inline mr-2" size={18} />
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <input
                  type="text"
                  placeholder="Full Name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:border-blue-400 focus:bg-white/20 transition-all duration-300"
                />
              </motion.div>
            )}
            
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:border-blue-400 focus:bg-white/20 transition-all duration-300"
            />
            
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:border-blue-400 focus:bg-white/20 transition-all duration-300"
            />

            {!isLogin && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-2 gap-3"
              >
                <button
                  type="button"
                  onClick={() => setShowFaceAuth(true)}
                  className={`py-3 px-4 rounded-xl border transition-all duration-300 flex items-center justify-center ${
                    faceData 
                      ? 'bg-green-600 border-green-500 text-white' 
                      : 'bg-white/10 border-white/20 text-blue-200 hover:bg-white/20'
                  }`}
                >
                  <Camera size={18} className="mr-2" />
                  Face ID
                </button>
                
                <button
                  type="button"
                  onClick={() => setShowVoiceAuth(true)}
                  className={`py-3 px-4 rounded-xl border transition-all duration-300 flex items-center justify-center ${
                    voicePattern 
                      ? 'bg-green-600 border-green-500 text-white' 
                      : 'bg-white/10 border-white/20 text-blue-200 hover:bg-white/20'
                  }`}
                >
                  <Mic size={18} className="mr-2" />
                  Voice ID
                </button>
              </motion.div>
            )}

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-400 text-sm text-center"
              >
                {error}
              </motion.p>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  {isLogin ? 'Signing In...' : 'Creating Account...'}
                </div>
              ) : (
                <>
                  <Eye className="inline mr-2" size={18} />
                  {isLogin ? 'Sign In with AI' : 'Create AI Account'}
                </>
              )}
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthScreen;