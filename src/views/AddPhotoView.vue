<!-- Criada para servir a rota do formulário de envio de foto. -->
<script setup>
import { useRouter } from 'vue-router';
import PhotoUpload from '../components/PhotoUpload.vue';

const router = useRouter();

// Volta para a galeria depois que a foto é cadastrada.
function goToGallery() {
  router.push('/');
}
</script>

<template>
  <PhotoUpload @success='goToGallery' />
</template>
