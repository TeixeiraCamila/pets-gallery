<!-- Criada para mostrar as fotos salvas em uma grade, com avisos de carregamento e erro. -->
<script setup>
import { computed, onMounted, ref } from 'vue';
import PhotoCard from './PhotoCard.vue';
import { listPhotos } from '../services/photoService';

const photos = ref([]);
const loading = ref(false);
const error = ref('');

// Mostra as fotos mais recentes primeiro na listagem.
const sortedPhotos = computed(() => [...photos.value].sort((a, b) => {
  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
}));

// Busca as fotos no banco assim que a galeria abre.
async function loadPhotos() {
  loading.value = true;
  error.value = '';
  try {
    photos.value = await listPhotos();
  } catch (e) {
    error.value = e?.message || 'Falha ao carregar as fotos.';
  } finally {
    loading.value = false;
  }
}

// Permite atualizar a lista quando uma nova foto é cadastrada.
defineExpose({ loadPhotos });

onMounted(loadPhotos);
</script>

<template>
  <section class='gallery'>
    <div v-if='loading' class='gallery-status'>Carregando fotos...</div>
    <p v-else-if='error' class='error'>{{ error }}</p>
    <p v-else-if='sortedPhotos.length === 0' class='gallery-status'>Nenhuma foto cadastrada ainda.</p>
    <div v-else class='gallery-grid'>
      <PhotoCard v-for='photo in sortedPhotos' :key='photo.id' :photo='photo' />
    </div>
  </section>
</template>
