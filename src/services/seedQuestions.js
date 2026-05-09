import { db } from './firebase';
import { collection, addDoc, getDocs } from 'firebase/firestore';

const sampleQuestions = [
  {
    text: 'Explain the useEffect hook in React and when you would use it over useLayoutEffect.',
    role: 'Frontend',
    difficulty: 'Medium',
    idealAnswer: 'useEffect runs asynchronously after the browser paints. Use it for data fetching, subscriptions, and DOM manipulation. useLayoutEffect runs synchronously before paint — use it when you need to measure DOM elements or prevent visual flicker.'
  },
  {
    text: 'What is the difference between REST and GraphQL? When would you choose one over the other?',
    role: 'Backend',
    difficulty: 'Medium',
    idealAnswer: 'REST uses fixed endpoints for resources while GraphQL uses a single endpoint with flexible queries. Choose REST for simple CRUD APIs and GraphQL when clients need flexible data fetching or when bandwidth is a concern.'
  },
  {
    text: 'What is Big-O notation? Give examples of O(n) and O(n²) algorithms.',
    role: 'DSA',
    difficulty: 'Easy',
    idealAnswer: 'Big-O describes algorithm time/space complexity. O(n) example: linear search. O(n²) example: bubble sort — nested loops that compare every element with every other element.'
  },
  {
    text: 'Explain the concept of database indexing and when you would use it.',
    role: 'Backend',
    difficulty: 'Hard',
    idealAnswer: 'Indexes speed up data retrieval by creating a separate data structure pointing to rows. Use them on frequently queried columns. Avoid over-indexing as they slow down writes and use extra storage.'
  },
  {
    text: 'What are React keys and why are they important in lists?',
    role: 'Frontend',
    difficulty: 'Easy',
    idealAnswer: 'Keys help React identify which items changed in a list. They should be unique and stable. Using array index as key can cause bugs when list order changes.'
  },
  {
    text: 'What is the difference between == and === in JavaScript?',
    role: 'Frontend',
    difficulty: 'Easy',
    idealAnswer: '== compares values with type coercion (1 == "1" is true). === compares values AND types strictly (1 === "1" is false). Always prefer === to avoid unexpected bugs.'
  },
  {
    text: 'Explain how promises and async/await work in JavaScript.',
    role: 'Frontend',
    difficulty: 'Medium',
    idealAnswer: 'Promises represent future values with .then()/.catch() chaining. async/await is syntactic sugar over promises making async code look synchronous. await pauses execution until the promise resolves.'
  },
  {
    text: 'What is the difference between SQL and NoSQL databases?',
    role: 'Backend',
    difficulty: 'Medium',
    idealAnswer: 'SQL databases are relational with fixed schemas (MySQL, PostgreSQL). NoSQL databases are flexible with dynamic schemas (MongoDB, Firestore). Use SQL for structured data with relationships, NoSQL for flexible or rapidly changing data.'
  },
  {
    text: 'What is a binary search tree and what is its time complexity?',
    role: 'DSA',
    difficulty: 'Medium',
    idealAnswer: 'A BST is a tree where left children are smaller and right children are larger than the parent. Search, insert, delete are O(log n) average case but O(n) worst case when unbalanced.'
  },
  {
    text: 'Explain CSS flexbox and when you would use it over CSS grid.',
    role: 'Frontend',
    difficulty: 'Easy',
    idealAnswer: 'Flexbox is one-dimensional layout (row or column). Grid is two-dimensional (rows and columns). Use flexbox for navigation bars, centering items. Use grid for full page layouts with rows and columns.'
  },
];

export const seedQuestions = async () => {
  try {
    const existing = await getDocs(collection(db, 'questions'));
    if (!existing.empty) {
      console.log('Questions already seeded');
      return;
    }
    for (const q of sampleQuestions) {
      await addDoc(collection(db, 'questions'), q);
    }
    console.log('✅ Questions seeded successfully!');
  } catch (err) {
    console.error('Error seeding questions:', err);
  }
};