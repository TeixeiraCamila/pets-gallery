<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import PhotoCard from "./PhotoCard.vue";
import { listPhotos } from "../services/photoService";
import { startLoading, stopLoading } from "../composables/useLoading";

const CARD_WIDTH = 100;
const CARD_HEIGHT = 140;

const photos = ref([]);
const error = ref("");
const galleryElement = ref(null);
const capacity = ref(0);
let resizeObserver = null;

// Calcula quantas vagas ficam sem foto.
const placeholderCount = computed(() =>
  Math.max(0, capacity.value - photos.value.length),
);

// Junta fotos e vagas livres em uma lista e embaralha.
const cards = computed(() => {
  const photoCards = photos.value.map((photo) => ({ id: photo.id, photo }));
  const blankCards = Array.from({ length: placeholderCount.value }, (_, index) => ({
    id: `placeholder-${index}`,
    photo: null,
  }));

  return shuffleCards([...photoCards, ...blankCards]);
});

// Embaralha uma cópia dos cards com Fisher-Yates.
function shuffleCards(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

// Calcula a capacidade da galeria em largura e altura.
function updateCapacity() {
  const element = galleryElement.value;
  if (!element) return;

  const gap = parseFloat(getComputedStyle(element).rowGap) || 16;
  const columns = Math.max(
    1,
    Math.floor((element.clientWidth + gap) / (CARD_WIDTH + gap)),
  );
  const rows = Math.max(
    1,
    Math.floor((element.clientHeight + gap) / (CARD_HEIGHT + gap)),
  );
  capacity.value = columns * rows;
}

// Busca as fotos no Data Connect ao abrir a galeria.
async function loadPhotos() {
  startLoading();
  error.value = "";
  try {
    photos.value = await listPhotos();
  } catch (e) {
    error.value = e?.message || "Falha ao carregar as fotos.";
  } finally {
    stopLoading();
  }
}

// Expõe a busca para recarregar a galeria após o envio.
defineExpose({ loadPhotos });

onMounted(() => {
  loadPhotos();
  updateCapacity();
  resizeObserver = new ResizeObserver(updateCapacity);
  if (galleryElement.value) resizeObserver.observe(galleryElement.value);
});

onBeforeUnmount(() => resizeObserver?.disconnect());
</script>

<template>
  <section ref="galleryElement" class="gallery">
    <p v-if="error" class="error">{{ error }}</p>
    <div v-else class="gallery-grid">
      <PhotoCard v-for="card in cards" :key="card.id" :photo="card.photo" />
    </div>
  </section>
</template>

<style scoped>
.gallery {
  width: 100%;
  min-height: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 0 var(--ds-spacing-lg);;
  gap: var(--ds-spacing-md);
}

.gallery-grid {
  min-height: 0;
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  justify-content: center;
  gap: var(--ds-spacing-md);
  /* overflow: auto; */
}
</style>
