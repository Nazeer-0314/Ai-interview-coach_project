import { db } from './firebase';
import {
  collection,
  addDoc,
  getDocs,
  query,
  where
} from 'firebase/firestore';

// Add a single question to Firestore
export const addQuestion = async (question) => {
  try {
    await addDoc(collection(db, 'questions'), question);
  } catch (err) {
    console.error('Error adding question:', err);
  }
};

// Get all questions
export const getQuestions = async () => {
  try {
    const snapshot = await getDocs(collection(db, 'questions'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (err) {
    console.error('Error getting questions:', err);
    return [];
  }
};

// Get questions filtered by role
export const getQuestionsByRole = async (role) => {
  try {
    const q = query(collection(db, 'questions'), where('role', '==', role));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (err) {
    console.error('Error getting questions by role:', err);
    return [];
  }
};