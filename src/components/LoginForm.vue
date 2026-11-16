<script setup>
import { ref } from 'vue';
import { signIn } from '../services/authService';

const emit = defineEmits(['success']);
const email = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);

async function handleSubmit() {
  error.value = '';
  if (!email.value || !password.value) {
    error.value = 'Preencha e-mail e senha.';
    return;
  }
  loading.value = true;
  try {
    await signIn(email.value, password.value);
    emit('success');
  } catch (e) {
    error.value = e?.message || 'Falha no login.';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <form class='auth-form' @submit.prevent='handleSubmit'>
    <h2>Entrar</h2>
    <input v-model='email' type='email' placeholder='E-mail' required />
    <input v-model='password' type='password' placeholder='Senha' required />
    <p v-if='error' class='error'>{{ error }}</p>
    <button type='submit' :disabled='loading'>Entrar</button>
  </form>
</template>
