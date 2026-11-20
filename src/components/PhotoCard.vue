<!-- Criada para exibir a imagem de uma foto com estados de carregamento. -->
<script setup>
import { ref } from 'vue';

const props = defineProps({
  photo: {
    type: Object,
    required: true,
  },
});

const imageLoaded = ref(false);
const imageFailed = ref(false);

// Marca a imagem como carregada para esconder o aviso de espera.
function onImageLoad() {
  imageLoaded.value = true;
}

// Mostra um aviso simples quando a imagem não pode ser exibida.
function onImageError() {
  imageLoaded.value = true;
  imageFailed.value = true;
}
</script>

<template>
  <article class='photo-card'>
    <div class='photo-card-image'>
      <img
        v-if='!imageFailed'
        class='photo-card-img'
        :src='photo.imageUrl'
        :alt='photo.title'
        loading='lazy'
        width='300'
        height='500'
        @load='onImageLoad'
        @error='onImageError'
      />
      <span v-if='!imageLoaded && !imageFailed' class='photo-card-status'>Carregando imagem...</span>
      <span v-else-if='imageFailed' class='photo-card-status'>Imagem indisponível</span>
    </div>
  </article>
</template>

<style scoped>
.photo-card {
  isolation: isolate;
  padding: var(--ds-spacing-sm);
  position: relative;
  width: 180px;
  margin: 0 auto;
}

.photo-card::after {
  content: '';
  position: absolute;
  inset: -10px -10px -9px -8px;
  background-image: radial-gradient(
    circle at 9px 9px,
    transparent 6px,
    var(--ds-primary) 7px
  );
  background-size: 22px 22px;
  z-index: -1;
}
</style>
