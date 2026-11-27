<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import PhotoCard from "./PhotoCard.vue";
import { listPhotos } from "../services/photoService";
import { startLoading, stopLoading } from "../composables/useLoading";

const CARD_WIDTH = 100;
const CARD_HEIGHT = 140;

const photos = ref([]);
const error = ref("");
const gridElement = ref(null);
const capacity = ref(0);
let resizeObserver = null;

// Calcula quantas vagas ficam sem foto.
const placeholderCount = computed(() =>
  Math.max(0, capacity.value - photos.value.length),
);

// Junta fotos e vagas livres em uma lista e embaralha.
const cards = computed(() => {
  const photoCards = photos.value.map((photo) => ({ id: photo.id, photo }));

  if (photoCards.length >= capacity.value) return shuffleCards(photoCards);

  const blankCards = Array.from(
    { length: placeholderCount.value },
    (_, index) => ({
      id: `placeholder-${index}`,
      photo: null,
    }),
  );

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

// Calcula quantos cards cabem na área livre da grade.
function updateCapacity() {
  const grid = gridElement.value;
  if (!grid) return;

  const styles = getComputedStyle(grid);
  const columnGap = parseFloat(styles.columnGap);
  const rowGap = parseFloat(styles.rowGap);
  const gapX = Number.isNaN(columnGap) ? 16 : columnGap;
  const gapY = Number.isNaN(rowGap) ? 16 : rowGap;
  const { clientWidth: width, clientHeight: height } = grid;

  if (width <= 0 || height <= 0) {
    capacity.value = 0;
    return;
  }

  const columns = Math.floor((width + gapX) / (CARD_WIDTH + gapX));
  const rows = Math.floor((height + gapY) / (CARD_HEIGHT + gapY));
  capacity.value = Math.max(0, columns) * Math.max(0, rows);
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
  if (gridElement.value) resizeObserver.observe(gridElement.value);
});

onBeforeUnmount(() => resizeObserver?.disconnect());
</script>

<template>
  <section class="gallery">
    <p v-if="error" class="error">{{ error }}</p>
    <div v-else ref="gridElement" class="gallery-grid">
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
  padding: 0 var(--ds-spacing-lg);
  gap: var(--ds-spacing-md);
}

.gallery-grid {
  min-height: 0;
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  align-content: center;
  justify-content: space-between;
  gap: var(--ds-spacing-md);
  overflow-y: auto;
}
</style>
