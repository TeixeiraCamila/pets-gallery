<!-- Serve a rota do formulário de envio de foto. -->
<script setup>
import { useRouter } from 'vue-router';
import PhotoUpload from '../components/PhotoUpload.vue';

const router = useRouter();

// Retorna à galeria após o cadastro da foto.
function goToGallery() {
  router.push('/');
}
</script>

<template>
  <PhotoUpload @success='goToGallery' />
</template>
