<!-- Criada para autenticar o administrador e liberar ações restritas. -->
<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useCurrentUser } from 'vuefire';
import { authErrorMessage, signIn, signOutUser } from '../services/authService';

const user = useCurrentUser();
const router = useRouter();
const email = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);

// Entra com e-mail e senha e volta para a galeria.
async function handleSubmit() {
  error.value = '';
  loading.value = true;
  try {
    await signIn(email.value, password.value);
    router.push('/');
  } catch (e) {
    error.value = authErrorMessage(e);
  } finally {
    loading.value = false;
  }
}

// Encerra a sessão do administrador.
async function handleSignOut() {
  await signOutUser();
}
</script>

<template>
  <section class='admin-view'>
    <h2>Admin</h2>

    <form v-if='!user' class='admin-form' @submit.prevent='handleSubmit'>
      <input v-model='email' type='email' placeholder='E-mail' required />
      <input v-model='password' type='password' placeholder='Senha' required />
      <p v-if='error' class='error'>{{ error }}</p>
      <button type='submit' :disabled='loading'>Entrar</button>
    </form>

    <div v-else class='admin-status'>
      <p>Logado como {{ user.email }}.</p>
      <button type='button' @click='handleSignOut'>Sair</button>
    </div>
  </section>
</template>

<style scoped>
.admin-view {
  width: 100%;
  max-width: 360px;
  display: flex;
  flex-direction: column;
  gap: var(--ds-spacing-md);
}

.admin-form {
  display: flex;
  flex-direction: column;
  gap: var(--ds-spacing-md);
}

.admin-form input {
  font: inherit;
  font-size: var(--ds-text-p1);
  padding: 12px 16px;
  border: var(--ds-border-width) solid var(--ds-border-color);
  border-radius: var(--ds-radius-md);
  background: var(--ds-secondary);
  color: var(--ds-primary);
}

.admin-form button,
.admin-status button {
  font: inherit;
  font-size: var(--ds-text-p1);
  padding: 8px 16px;
  border: none;
  border-radius: var(--ds-radius-md);
  background: var(--ds-primary);
  color: var(--ds-secondary);
  cursor: pointer;
}
</style>
