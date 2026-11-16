import { auth } from '../firebase.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';

export async function signUp(email, password, username) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  // TODO: persistir perfil no Data Connect (User) em etapa futura
  return cred.user;
}

export async function signIn(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function logout() {
  await signOut(auth);
}
