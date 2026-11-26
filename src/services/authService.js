// Reúne login, logout e mensagens de erro do Firebase Auth.
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../firebase';

// Envia e-mail e senha ao Firebase Auth.
export function signIn(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// Encerra a sessão do administrador.
export function signOutUser() {
  return signOut(auth);
}

// Traduz erros do Firebase para português.
export function authErrorMessage(error) {
  const messages = {
    'auth/invalid-email': 'E-mail inválido.',
    'auth/missing-password': 'Informe a senha.',
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/user-not-found': 'E-mail ou senha incorretos.',
    'auth/wrong-password': 'E-mail ou senha incorretos.',
    'auth/too-many-requests': 'Muitas tentativas. Tente novamente depois.',
  };

  return messages[error?.code] || error?.message || 'Falha ao entrar.';
}
