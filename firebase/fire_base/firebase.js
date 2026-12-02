
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCUzrdNtujyO7LGtGrUPpH27xkLS-IHahQ",
  authDomain: "ddm-cadastro-app.firebaseapp.com",
  projectId: "ddm-cadastro-app",
  storageBucket: "ddm-cadastro-app.firebasestorage.app",
  messagingSenderId: "37048356213",
  appId: "1:37048356213:web:ffa76d19b2e1815f53173c",
  measurementId: "G-CLZYWPP3N9"
};

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
