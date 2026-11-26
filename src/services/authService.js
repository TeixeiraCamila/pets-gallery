// Criado para concentrar as operações de login do administrador.
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../firebase';

// Entra com e-mail e senha no Firebase Authentication.
export function signIn(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// Encerra a sessão atual do Firebase Authentication.
export function signOutUser() {
  return signOut(auth);
}

// Traduz erros comuns do Firebase para mensagens em pt-BR.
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
