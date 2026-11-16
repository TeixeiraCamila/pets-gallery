import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { DataConnect } from "@firebase/data-connect";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDfe7xMEIDvNQoor5qjpAUA8mL8Ze6jo4I",

  authDomain: "my-dog-ss.firebaseapp.com",

  projectId: "my-dog-ss",

  storageBucket: "my-dog-ss.firebasestorage.app",

  messagingSenderId: "752896752558",

  appId: "1:752896752558:web:8c74be1d89243b2d79a63f",

  measurementId: "G-J6V7GT2J02",
};

// 1. Inicialize o App primeiro
export const firebaseApp = initializeApp(firebaseConfig);

// 2. Inicialize os serviços passando a instância criada
export const db = getFirestore(firebaseApp);
export const auth = getAuth(firebaseApp);
export const dataConnect = DataConnect.getInstance({ app: firebaseApp });

