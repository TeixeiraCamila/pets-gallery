<!-- Criada para mostrar uma foto e permitir exclusão ao administrador. -->
<script setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useCurrentUser } from 'vuefire';
import { deletePhoto, getPhotoById } from '../services/photoService';

const route = useRoute();
const router = useRouter();
const user = useCurrentUser();
const photo = ref(null);
const loading = ref(true);
const error = ref('');

// Busca a foto indicada na rota quando a view abre.
async function loadPhoto() {
  loading.value = true;
  error.value = '';
  try {
    photo.value = await getPhotoById(route.params.id);
  } catch (e) {
    error.value = e?.message || 'Falha ao carregar a foto.';
  } finally {
    loading.value = false;
  }
}

// Exclui a foto e volta para a galeria.
async function handleDelete() {
  if (!photo.value) return;

  error.value = '';
  try {
    await deletePhoto(photo.value.id);
    router.push('/');
  } catch (e) {
    error.value = e?.message || 'Falha ao excluir a foto.';
  }
}

onMounted(loadPhoto);
</script>

<template>
  <section class='photo-view'>
    <p v-if='loading' class='photo-status'>Carregando foto...</p>
    <p v-else-if='error' class='error'>{{ error }}</p>
    <p v-else-if='!photo' class='photo-status'>Foto não encontrada.</p>

    <article v-else class='photo-detail'>
      <img :src='photo.imageUrl' :alt='photo.title' />
      <h2>{{ photo.title }}</h2>
      <p v-if='photo.description'>{{ photo.description }}</p>
      <button v-if='user' type='button' @click='handleDelete'>Excluir foto</button>
    </article>
  </section>
</template>

<style scoped>
.photo-view {
  width: 100%;
  display: flex;
  justify-content: center;
}

.photo-status {
  color: var(--ds-dark-600);
  font-size: var(--ds-text-p2);
}

.photo-detail {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ds-spacing-md);
  text-align: center;
}

.photo-detail img {
  max-width: 100%;
  max-height: 70svh;
  object-fit: contain;
}

.photo-detail button {
  font: inherit;
  font-size: var(--ds-text-p1);
  padding: 8px 16px;
  border: none;
  border-radius: var(--ds-radius-md);
  background: var(--ds-primary);
  color: var(--ds-secondary);
  cursor: pointer;
}
</style>
