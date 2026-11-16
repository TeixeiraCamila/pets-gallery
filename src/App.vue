<script setup>
import { onUnmounted, ref } from 'vue';
import { auth } from './firebase.js';
import { onAuthStateChanged } from 'firebase/auth';
import AuthView from './components/AuthView.vue';
import { logout } from './services/authService';

const user = ref(null);
console.log("🚀 ~ user:", user)
const unsubscribe = onAuthStateChanged(auth, (u) => {
  user.value = u;
});

onUnmounted(() => {
  unsubscribe();
});

async function handleLogout() {
  await logout();
}
</script>

<template>
  <AuthView v-if='!user' />

  <main v-else class='authed'>
    <h1>Olá!</h1>
    <p>{{ user.email }}</p>
    <button @click='handleLogout'>Sair</button>
  </main>
</template>
