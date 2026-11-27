<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRouter } from "vue-router";
import gsap from "gsap";
import PhotoCard from "./PhotoCard.vue";
import { listPhotos } from "../services/photoService";
import { startLoading, stopLoading, isLoading } from "../composables/useLoading";

const CARD_WIDTH = 100;
const CARD_HEIGHT = 140;

const router = useRouter();
const photos = ref([]);
const error = ref("");
const gridElement = ref(null);
const capacity = ref(0);
const cardsVisible = ref(false);
let resizeObserver = null;
let entranceAnimation = null;
let cardTimeline = null;
let hasAnimated = false;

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

// Empilha os cards no centro e os move para as posições finais.
function animateCards() {
  const grid = gridElement.value;
  if (!grid) return false;

  const elements = [...grid.querySelectorAll(".photo-card")];
  if (elements.length < 2) return false;

  const area = grid.getBoundingClientRect();
  const centerX = area.left + area.width / 2;
  const centerY = area.top + area.height / 2;

  gsap.set(elements, { transition: "none" });

  elements.forEach((element, index) => {
    const rect = element.getBoundingClientRect();
    gsap.set(element, {
      x: centerX - (rect.left + rect.width / 2),
      y: centerY - (rect.top + rect.height / 2),
      rotation: (index % 5) * 2 - 4,
      scale: 0.9,
    });
  });

  cardsVisible.value = true;

  entranceAnimation = gsap.to(elements, {
    x: 0,
    y: 0,
    rotation: 0,
    scale: 1,
    duration: 2,
    ease: "power3.out",
    stagger: 0.05,
    clearProps: "transform,transition",
  });

  return true;
}

// Apaga os outros cards, amplia o escolhido e só então abre a foto.
function handleCardSelect({ event, id }) {
  if (cardTimeline) return;

  const grid = gridElement.value;
  const clicked = event.currentTarget.closest(".photo-card");
  if (!grid || !clicked) return;

  entranceAnimation?.kill();

  const elements = [...grid.querySelectorAll(".photo-card")];
  const others = elements.filter((element) => element !== clicked);
  const rect = clicked.getBoundingClientRect();
  const image = clicked.querySelector(".photo-card-img");
  const ratio =
    image?.naturalHeight && image?.naturalWidth
      ? image.naturalHeight / image.naturalWidth
      : 1.4;
  const targetHeight = Math.min(
    window.innerHeight * 0.7,
    (window.innerWidth - 32) * ratio,
  );
  const scale = targetHeight / rect.height;
  const area = grid.getBoundingClientRect();
  const x = area.left + area.width / 2 - (rect.left + rect.width / 2);
  const y = area.top + area.height / 2 - (rect.top + rect.height / 2);

  gsap.set(elements, { transition: "none" });
  gsap.set(clicked, { zIndex: 2 });

  cardTimeline = gsap.timeline({
    onComplete: () => router.push(`/photos/${id}`),
  });

  if (others.length) {
    cardTimeline.to(others, {
      opacity: 0,
      scale: 0.9,
      duration: 0.3,
      ease: "power2.out",
    });
  }

  cardTimeline.to(clicked, {
    x,
    y,
    scale,
    duration: 0.65,
    ease: "power3.inOut",
  });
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

// Anima a entrada dos cards quando o loading deixa a tela.
watch(
  isLoading,
  (loading) => {
    if (loading || hasAnimated) return;

    if (cards.value.length < 2 || !animateCards()) {
      cardsVisible.value = true;
      return;
    }

    hasAnimated = true;
  },
  { flush: "post" },
);

onMounted(() => {
  loadPhotos();
  updateCapacity();
  resizeObserver = new ResizeObserver(updateCapacity);
  if (gridElement.value) resizeObserver.observe(gridElement.value);
});

onBeforeUnmount(() => {
  entranceAnimation?.kill();
  cardTimeline?.kill();
  resizeObserver?.disconnect();
});
</script>

<template>
  <section class="gallery">
    <p v-if="error" class="error">{{ error }}</p>
    <div
      v-else
      ref="gridElement"
      class="gallery-grid"
      :class="{ 'is-visible': cardsVisible }"
    >
      <PhotoCard
        v-for="card in cards"
        :key="card.id"
        :photo="card.photo"
        @select="handleCardSelect"
      />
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

.gallery-grid:not(.is-visible) .photo-card {
  visibility: hidden;
}
</style>
