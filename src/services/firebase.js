import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAR08Z9PWz1YWMJKfh0HtFRzvztRCDASTY",
  authDomain: "ai-interview-coach-13641.firebaseapp.com",
  projectId: "ai-interview-coach-13641",
  storageBucket: "ai-interview-coach-13641.firebasestorage.app",
  messagingSenderId: "580210634354",
  appId: "1:580210634354:web:67ffa8f72c43e24d1f1ceb"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;