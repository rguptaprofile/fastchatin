import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, X, Check, AlertCircle } from 'lucide-react';

interface FaceRecognitionProps {
  onCapture: (faceData: string) => void;
  onClose: () => void;
}

const FaceRecognition: React.FC<FaceRecognitionProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [faceDetected, setFaceDetected] = useState(false);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 }
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const captureFace = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setIsCapturing(true);
    setCountdown(3);

    // Countdown
    for (let i = 3; i > 0; i--) {
      setCountdown(i);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    // Capture the image
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext('2d');

    if (context) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0);
      
      // Convert to data URL
      const faceData = canvas.toDataURL('image/jpeg', 0.8);
      
      // Simulate face detection
      setTimeout(() => {
        setFaceDetected(true);
        setTimeout(() => {
          onCapture(faceData);
        }, 1000);
      }, 500);
    }

    setIsCapturing(false);
    setCountdown(0);
  };

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 max-w-md w-full mx-4"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-white">Face Recognition</h3>
        <button
          onClick={onClose}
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
        
        {/* Face detection overlay */}
        <div className="absolute inset-4 border-2 border-blue-400/50 rounded-2xl">
          <motion.div
            animate={faceDetected ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.5 }}
            className={`absolute inset-0 border-2 rounded-2xl transition-colors duration-500 ${
              faceDetected ? 'border-green-400' : 'border-blue-400'
            }`}
          />
        </div>

        {/* Countdown overlay */}
        {countdown > 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl">
            <motion.div
              key={countdown}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="text-6xl font-bold text-white"
            >
              {countdown}
            </motion.div>
          </div>
        )}

        {/* Success overlay */}
        {faceDetected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center bg-green-600/20 rounded-2xl"
          >
            <div className="text-center">
              <Check size={48} className="text-green-400 mx-auto mb-2" />
              <p className="text-green-400 font-semibold">Face Captured!</p>
            </div>
          </motion.div>
        )}
      </div>

      <div className="text-center mb-6">
        <div className="flex items-center justify-center text-blue-200 mb-2">
          <AlertCircle size={16} className="mr-2" />
          <span className="text-sm">Position your face in the frame</span>
        </div>
      </div>

      <button
        onClick={captureFace}
        disabled={isCapturing || faceDetected}
        className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
      >
        <Camera className="mr-2" size={18} />
        {isCapturing ? 'Capturing...' : faceDetected ? 'Face Captured!' : 'Capture Face'}
      </button>

      <canvas ref={canvasRef} className="hidden" />
    </motion.div>
  );
};

export default FaceRecognition;