// Inicializa o Firebase e deixa o login pronto para ações futuras, como editar fotos.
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

// Disponível para operações futuras que exigem login (ex.: editar foto).
export const auth = getAuth(firebaseApp);