import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mic, X, Check, Volume2, Square } from 'lucide-react';

interface VoiceRecognitionProps {
  onCapture: (voicePattern: string) => void;
  onClose: () => void;
}

const VoiceRecognition: React.FC<VoiceRecognitionProps> = ({ onCapture, onClose }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [voiceCaptured, setVoiceCaptured] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationRef = useRef<number>();

  const phrases = [
    "Hello, this is my voice authentication",
    "I am setting up voice recognition",
    "My voice is my password"
  ];
  const [currentPhrase] = useState(phrases[Math.floor(Math.random() * phrases.length)]);

  useEffect(() => {
    return () => {
      stopRecording();
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Set up audio analysis
      audioContextRef.current = new AudioContext();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      analyserRef.current = audioContextRef.current.createAnalyser();
      source.connect(analyserRef.current);
      
      // Set up media recorder
      mediaRecorderRef.current = new MediaRecorder(stream);
      const audioChunks: BlobPart[] = [];
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };
      
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        const reader = new FileReader();
        reader.onloadend = () => {
          const voicePattern = reader.result as string;
          analyzeVoice(voicePattern);
        };
        reader.readAsDataURL(audioBlob);
      };
      
      mediaRecorderRef.current.start();
      setIsRecording(true);
      
      // Start audio level monitoring
      monitorAudioLevel();
      
      // Start recording timer
      const timer = setInterval(() => {
        setRecordingTime(prev => {
          if (prev >= 5) {
            stopRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
      
      // Auto-stop after 5 seconds
      setTimeout(() => {
        clearInterval(timer);
        stopRecording();
      }, 5000);
      
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
    
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    
    setIsRecording(false);
    setRecordingTime(0);
    
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const monitorAudioLevel = () => {
    if (!analyserRef.current) return;
    
    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    
    const updateLevel = () => {
      if (!analyserRef.current) return;
      
      analyserRef.current.getByteFrequencyData(dataArray);
      const average = dataArray.reduce((sum, value) => sum + value) / dataArray.length;
      setAudioLevel(average / 255);
      
      if (isRecording) {
        animationRef.current = requestAnimationFrame(updateLevel);
      }
    };
    
    updateLevel();
  };

  const analyzeVoice = (voicePattern: string) => {
    setIsAnalyzing(true);
    
    // Simulate voice analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setVoiceCaptured(true);
      
      setTimeout(() => {
        onCapture(voicePattern);
      }, 1000);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 max-w-md w-full mx-4"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-white">Voice Recognition</h3>
        <button
          onClick={onClose}
          className="text-white/70 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {/* Voice visualization */}
      <div className="relative mb-6 h-32 bg-black/20 rounded-2xl flex items-center justify-center overflow-hidden">
        {isRecording ? (
          <div className="flex space-x-1">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  height: [20, 60 + audioLevel * 40, 20]
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  delay: i * 0.05
                }}
                className="w-2 bg-gradient-to-t from-blue-500 to-purple-500 rounded-full"
              />
            ))}
          </div>
        ) : isAnalyzing ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full"
          />
        ) : voiceCaptured ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center"
          >
            <Check size={48} className="text-green-400 mx-auto mb-2" />
            <p className="text-green-400 font-semibold">Voice Captured!</p>
          </motion.div>
        ) : (
          <Volume2 size={48} className="text-white/50" />
        )}
      </div>

      {/* Instructions */}
      <div className="mb-6">
        <p className="text-blue-200 text-sm text-center mb-2">Please say:</p>
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-white font-medium text-center italic">"{currentPhrase}"</p>
        </div>
      </div>

      {/* Recording time */}
      {isRecording && (
        <div className="text-center mb-4">
          <p className="text-white text-sm">Recording: {recordingTime}/5 seconds</p>
        </div>
      )}

      {/* Status messages */}
      {isAnalyzing && (
        <div className="text-center mb-4">
          <p className="text-blue-400 text-sm">Analyzing voice pattern...</p>
        </div>
      )}

      <button
        onClick={isRecording ? stopRecording : startRecording}
        disabled={isAnalyzing || voiceCaptured}
        className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isRecording ? (
          <>
            <Square className="mr-2" size={18} />
            Stop Recording
          </>
        ) : (
          <>
            <Mic className="mr-2" size={18} />
            {isAnalyzing ? 'Analyzing...' : voiceCaptured ? 'Voice Captured!' : 'Start Recording'}
          </>
        )}
      </button>
    </motion.div>
  );
};

export default VoiceRecognition;