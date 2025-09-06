import React, { createContext, useContext, ReactNode } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase configuration - Replace with your actual config
const firebaseConfig = {
  apiKey: "AIzaSyDPGajC60BtzxMs_h7dvPkOxYyBK2RAXNk",
  authDomain: "fastchatin.firebaseapp.com",
  projectId: "fastchatin",
  storageBucket: "fastchatin.firebasestorage.app",
  messagingSenderId: "773110724421",
  appId: "1:773110724421:web:9d1834e1a063d18378f02c"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

interface FirebaseContextType {
  auth: typeof auth;
  db: typeof db;
  storage: typeof storage;
}

const FirebaseContext = createContext<FirebaseContextType>({
  auth,
  db,
  storage
});

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};

interface FirebaseProviderProps {
  children: ReactNode;
}

export const FirebaseProvider: React.FC<FirebaseProviderProps> = ({ children }) => {
  return (
    <FirebaseContext.Provider value={{ auth, db, storage }}>
      {children}
    </FirebaseContext.Provider>
  );
};