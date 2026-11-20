<!-- Criada para exibir uma foto cadastrada com seus dados e estados de carregamento. -->
<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
  photo: {
    type: Object,
    required: true,
  },
});

const imageLoaded = ref(false);
const imageFailed = ref(false);

// Deixa a data de criação legível para a pessoa que visita a galeria.
const createdAtLabel = computed(() => {
  if (!props.photo.createdAt) return '';
  const date = new Date(props.photo.createdAt);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short' }).format(date);
});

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
        @load='onImageLoad'
        @error='onImageError'
      />
      <span v-if='!imageLoaded && !imageFailed' class='photo-card-status'>Carregando imagem...</span>
      <span v-else-if='imageFailed' class='photo-card-status'>Imagem indisponível</span>
    </div>

    <div class='photo-card-info'>
      <h3 class='photo-card-title'>{{ photo.title }}</h3>
      <p v-if='photo.description' class='photo-card-description'>{{ photo.description }}</p>
      <p v-if='createdAtLabel' class='photo-card-date'>{{ createdAtLabel }}</p>
    </div>
  </article>
</template>
