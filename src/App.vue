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
.gallery-screen {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ds-spacing-md);
  padding: var(--ds-spacing-lg);
}

.gallery-screen h1 {
  font-size: var(--ds-text-h1);
  font-weight: var(--ds-font-bold);
  color: var(--ds-primary);
}

.btn-primary {
  font: inherit;
  font-size: var(--ds-text-p1);
  font-weight: var(--ds-font-light);
  padding: 12px 16px;
  border: none;
  border-radius: var(--ds-radius-md);
  background:transparent;
  color: var(--ds-primary);
  cursor: pointer;
  box-shadow: -2px 2px var(--ds-dark-700);
}

.btn-primary:hover {
  box-shadow: -2px 2px var(--ds-dark-900);
}

.btn-primary:disabled {
  background: var(--ds-dark-400);
  color: var(--ds-secondary);
  cursor: not-allowed;
}

.gallery--header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: sticky;
  top: 0;
  z-index: 1;
  padding-bottom: var(--ds-spacing-md);
  background: var(--ds-secondary);
}

.gallery--header button {
  position: absolute;
  top: var(--ds-spacing-xs);
  right: var(--ds-spacing-xs);
}
</style>
