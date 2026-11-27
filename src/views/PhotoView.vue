<!-- Mostra uma foto e permite a exclusão pelo administrador. -->
<script setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useCurrentUser } from "vuefire";
import { deletePhoto, getPhotoById } from "../services/photoService";
import { startLoading, stopLoading } from "../composables/useLoading";

const route = useRoute();
const router = useRouter();
const user = useCurrentUser();
const photo = ref(null);
const loaded = ref(false);
const error = ref("");

// Busca a foto indicada na rota ao abrir a view.
async function loadPhoto() {
  loaded.value = false;
  error.value = "";
  startLoading();
  try {
    photo.value = await getPhotoById(route.params.id);
  } catch (e) {
    error.value = e?.message || "Falha ao carregar a foto.";
  } finally {
    loaded.value = true;
    stopLoading();
  }
}

// Exclui a foto e retorna à galeria.
async function handleDelete() {
  if (!photo.value) return;

  error.value = "";
  try {
    await deletePhoto(photo.value.id);
    router.push("/");
  } catch (e) {
    error.value = e?.message || "Falha ao excluir a foto.";
  }
}

onMounted(loadPhoto);
</script>

<template>
  <section class="photo-view">
    <template v-if="loaded">
      <p v-if="error" class="error">{{ error }}</p>
      <p v-else-if="!photo" class="photo-status">Foto não encontrada.</p>

      <article v-else class="photo-detail">
        <img :src="photo.imageUrl" :alt="photo.title" />
        <p>{{ photo.createdAt }}</p>
        <h2>{{ photo.title }}</h2>
        <p v-if="photo.description">{{ photo.description }}</p>
        <button v-if="user" type="button" @click="handleDelete">
          Excluir foto
        </button>
      </article>
    </template>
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
  --stamp-hole: 8px;
  --stamp-step: 24px;
  max-height: 70svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ds-spacing-md);
  text-align: center;
  background: var(--ds-light-100);
  filter: drop-shadow(0 1px 1px rgb(10 10 11 / 12%));
  mask:
    radial-gradient(
        circle at 50% 0,
        transparent var(--stamp-hole),
        #000 calc(var(--stamp-hole) + 0.5px)
      )
      0 0 / var(--stamp-step) 100% repeat-x,
    radial-gradient(
        circle at 50% 100%,
        transparent var(--stamp-hole),
        #000 calc(var(--stamp-hole) + 0.5px)
      )
      0 0 / var(--stamp-step) 100% repeat-x,
    radial-gradient(
        circle at 0 50%,
        transparent var(--stamp-hole),
        #000 calc(var(--stamp-hole) + 0.5px)
      )
      0 0 / 100% var(--stamp-step) repeat-y,
    radial-gradient(
        circle at 100% 50%,
        transparent var(--stamp-hole),
        #000 calc(var(--stamp-hole) + 0.5px)
      )
      0 0 / 100% var(--stamp-step) repeat-y;

  position: relative;
  mask-composite: intersect;
}

.photo-detail img {
  max-width: 100%;
  max-height: 70svh;
  object-fit: contain;
  padding: 6px;
}

.photo-detail p {
  color: var(--ds-dark-900);
  font-size: var(--ds-spacing-xl);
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
