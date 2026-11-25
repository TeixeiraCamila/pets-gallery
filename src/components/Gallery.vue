<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import PhotoCard from "./PhotoCard.vue";
import { listPhotos } from "../services/photoService";

const CARD_WIDTH = 100;
const CARD_HEIGHT = 140;

const photos = ref([]);
const loading = ref(false);
const error = ref("");
const galleryElement = ref(null);
const capacity = ref(0);
let resizeObserver = null;

// Preenche as vagas restantes com cards brancos.
const placeholderCount = computed(() =>
  Math.max(0, capacity.value - photos.value.length),
);

// Junta fotos e cards brancos em uma lista única e aleatória.
const cards = computed(() => {
  const photoCards = photos.value.map((photo) => ({ id: photo.id, photo }));
  const blankCards = Array.from({ length: placeholderCount.value }, (_, index) => ({
    id: `placeholder-${index}`,
    photo: null,
  }));

  return shuffleCards([...photoCards, ...blankCards]);
});

// Embaralha os cards com Fisher-Yates, sem alterar o array original.
function shuffleCards(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

// Calcula quantas vagas de card cabem na área disponível da galeria.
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

// Busca as fotos no banco assim que a galeria abre.
async function loadPhotos() {
  loading.value = true;
  error.value = "";
  try {
    photos.value = await listPhotos();
  } catch (e) {
    error.value = e?.message || "Falha ao carregar as fotos.";
  } finally {
    loading.value = false;
  }
}

// Permite atualizar a lista quando uma nova foto é cadastrada.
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
    <div v-if="loading" class="gallery-status">Carregando fotos...</div>
    <p v-else-if="error" class="error">{{ error }}</p>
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
  overflow: auto;
}

.gallery-status {
  font-size: var(--ds-text-p2);
  color: var(--ds-dark-600);
  text-align: center;
  padding: var(--ds-spacing-lg) 0;
}
</style>
