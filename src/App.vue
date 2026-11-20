<!-- Criada para abrir o app já na galeria, com o botão de adicionar uma foto. -->
<script setup>
import { ref } from 'vue';
import Gallery from './components/Gallery.vue';
import PhotoUpload from './components/PhotoUpload.vue';

const showUpload = ref(false);
const gallery = ref(null);

// Fecha o formulário e recarrega a lista com a foto recém-cadastrada.
function closeUpload() {
  showUpload.value = false;
  gallery.value?.loadPhotos();
}
</script>

<template>
  <main class='gallery-screen'>
    <div class='gallery--header'>
      <h1>Minhas fotos</h1>
      <button v-if='!showUpload' class='btn-primary' @click='showUpload = true'>
        Adicionar foto
      </button>
    </div>

    <PhotoUpload v-if='showUpload' @success='closeUpload' />
    <Gallery ref='gallery' />
  </main>
</template>

<style scoped>
.gallery--header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding-bottom: var(--ds-spacing-md);
}

.gallery--header button {
  position: absolute;
  top: var(--ds-spacing-xs);
  right: var(--ds-spacing-xs);
}
</style>
