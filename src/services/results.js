import { db } from './firebase';
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy
} from 'firebase/firestore';

// Save a result after each question
export const saveResult = async (userId, data) => {
  try {
    await addDoc(collection(db, 'results'), {
      userId,
      questionId: data.questionId,
      questionText: data.questionText,
      role: data.role,
      difficulty: data.difficulty,
      answer: data.answer,
      score: data.score,
      strengths: data.strengths,
      improvements: data.improvements,
      idealAnswer: data.idealAnswer,
      createdAt: new Date().toISOString()
    });
  } catch (err) {
    console.error('Error saving result:', err);
  }
};

// Get all results for a user
export const getUserResults = async (userId) => {
  try {
    const q = query(
      collection(db, 'results'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (err) {
    console.error('Error getting results:', err);
    return [];
  }
};