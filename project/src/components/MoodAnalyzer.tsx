import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, Smile, Frown, Meh, Heart, Zap } from 'lucide-react';

const moods = [
  { id: 'happy', label: 'Happy', icon: Smile, color: 'text-yellow-400', bg: 'bg-yellow-400/20' },
  { id: 'sad', label: 'Sad', icon: Frown, color: 'text-blue-400', bg: 'bg-blue-400/20' },
  { id: 'neutral', label: 'Neutral', icon: Meh, color: 'text-gray-400', bg: 'bg-gray-400/20' },
  { id: 'excited', label: 'Excited', icon: Zap, color: 'text-orange-400', bg: 'bg-orange-400/20' },
  { id: 'calm', label: 'Calm', icon: Heart, color: 'text-green-400', bg: 'bg-green-400/20' }
];

const MoodAnalyzer = () => {
  const [showAnalyzer, setShowAnalyzer] = useState(false);
  const [currentMood, setCurrentMood] = useState(moods[0]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startAnalysis = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 }
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setShowAnalyzer(true);
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  const analyzeMood = async () => {
    setIsAnalyzing(true);
    
    // Simulate mood analysis
    setTimeout(() => {
      const randomMood = moods[Math.floor(Math.random() * moods.length)];
      setCurrentMood(randomMood);
      setIsAnalyzing(false);
      
      setTimeout(() => {
        setShowAnalyzer(false);
        if (stream) {
          stream.getTracks().forEach(track => track.stop());
        }
      }, 2000);
    }, 3000);
  };

  return (
    <div className="mb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white">Mood Analysis</h3>
          <button
            onClick={startAnalysis}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors flex items-center"
          >
            <Camera className="mr-2" size={16} />
            Analyze Mood
          </button>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-xl ${currentMood.bg}`}>
            <currentMood.icon className={currentMood.color} size={24} />
          </div>
          <div>
            <p className="text-white font-medium">Current Mood: {currentMood.label}</p>
            <p className="text-blue-200 text-sm">Games recommended based on your mood</p>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {showAnalyzer && (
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
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 max-w-md w-full"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-white">Mood Analysis</h3>
                <button
                  onClick={() => setShowAnalyzer(false)}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="relative mb-6">
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  className="w-full rounded-2xl bg-black/20"
                />
                
                {isAnalyzing && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full"
                    />
                  </div>
                )}
              </div>

              {!isAnalyzing ? (
                <button
                  onClick={analyzeMood}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Start Analysis
                </button>
              ) : (
                <div className="text-center">
                  <p className="text-purple-400 mb-2">Analyzing your mood...</p>
                  <p className="text-blue-200 text-sm">This may take a few seconds</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MoodAnalyzer;