import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyBbPbYdAb6pDYOmuGv4fXxDPOvKRv1e_9M',
  authDomain: 'recipe-book-e0224.firebaseapp.com',
  projectId: 'recipe-book-e0224',
  storageBucket: 'recipe-book-e0224.firebasestorage.app',
  messagingSenderId: '815889352240',
  appId: '1:815889352240:web:eca85cd76eb2c1b263cff5',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
