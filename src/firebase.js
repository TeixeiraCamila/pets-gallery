// Inicializa o Firebase e exporta a instância de autenticação.
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDx_dOjaExGFnRDplCMa_JzSRiek4gaSAo",
  authDomain: "my-pet-s.firebaseapp.com",
  projectId: "my-pet-s",
  storageBucket: "my-pet-s.firebasestorage.app",
  messagingSenderId: "55638214395",
  appId: "1:55638214395:web:73bad06c4c494079a3125e",
  measurementId: "G-071MS4KNPW"
};

export const firebaseApp = initializeApp(firebaseConfig);

// Auth usado no login do administrador.
export const auth = getAuth(firebaseApp);