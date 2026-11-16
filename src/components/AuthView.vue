<script setup>
import { computed, ref } from 'vue';
import LoginForm from './LoginForm.vue';
import RegisterForm from './RegisterForm.vue';

const mode = ref('login');
const loginActive = computed(() => mode.value === 'login');

function switchMode() {
  mode.value = mode.value === 'login' ? 'register' : 'login';
}

function onAuthSuccess() {
  mode.value = 'login';
}
</script>

<template>
  <div class='auth-screen'>
    <h1>{{ mode === 'login' ? 'Bem-vindo' : 'Criar conta' }}</h1>

    <LoginForm v-if='loginActive' @success='onAuthSuccess' />
    <RegisterForm v-else @success='onAuthSuccess' />

    <button class='toggle' @click='switchMode'>
      {{ mode === 'login' ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Entrar' }}
    </button>
  </div>
</template>
