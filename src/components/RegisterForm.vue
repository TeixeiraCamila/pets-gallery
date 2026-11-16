<script setup>
import { ref } from 'vue';
import { signUp } from '../services/authService';

const emit = defineEmits(['success']);
const username = ref('');
const email = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);

async function handleSubmit() {
  error.value = '';
  if (!username.value || !email.value || !password.value) {
    error.value = 'Preencha todos os campos.';
    return;
  }
  loading.value = true;
  try {
    await signUp(email.value, password.value, username.value);
    emit('success');
  } catch (e) {
    error.value = e?.message || 'Falha no cadastro.';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <form class='auth-form' @submit.prevent='handleSubmit'>
    <h2>Criar conta</h2>
    <input v-model='username' type='text' placeholder='Username' required />
    <input v-model='email' type='email' placeholder='E-mail' required />
    <input v-model='password' type='password' placeholder='Senha' required />
    <p v-if='error' class='error'>{{ error }}</p>
    <button type='submit' :disabled='loading'>Cadastrar</button>
  </form>
</template>
