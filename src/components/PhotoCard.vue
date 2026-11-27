<!-- Mostra a imagem da foto ou um card branco na vaga livre. -->
<script setup>
import { computed, ref } from "vue";

const props = defineProps({
  photo: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(["select"]);

const imageLoaded = ref(false);
const imageFailed = ref(false);

// Verifica se o card tem imagem para mostrar.
const hasPhoto = computed(() => Boolean(props.photo?.imageUrl));

// Segura a navegação para a galeria animar a saída do card.
function onSelect(event, navigate) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
    navigate(event);
    return;
  }

  event.preventDefault();
  emit("select", { event, id: props.photo.id });
}

// Marca o carregamento da imagem para esconder o aviso.
function onImageLoad() {
  imageLoaded.value = true;
}

// Mostra o aviso de imagem indisponível.
function onImageError() {
  imageLoaded.value = true;
  imageFailed.value = true;
}
</script>

<template>
  <article class="photo-card">
    <div class="photo-card-image">
      <template v-if="hasPhoto">
        <RouterLink v-slot="{ href, navigate }" custom :to="`/photos/${photo.id}`">
          <a
            class="photo-card-link"
            :href="href"
            @click="onSelect($event, navigate)"
          >
            <img
              v-if="!imageFailed"
              class="photo-card-img"
              :src="photo.imageUrl"
              :alt="photo.title"
              loading="lazy"
              width="300"
              height="500"
              @load="onImageLoad"
              @error="onImageError"
            />
            <span v-if="!imageLoaded && !imageFailed" class="photo-card-status"
              >Carregando imagem...</span
            >
            <span v-else-if="imageFailed" class="photo-card-status"
              >Imagem indisponível</span
            >
          </a>
        </RouterLink>
      </template>
      <div v-else class="photo-card-placeholder" aria-hidden="true"></div>
    </div>
  </article>
</template>

<style scoped>
/* Borda picotada no card; o hover amplia a imagem. */
.photo-card {
  --stamp-hole: 4px;
  --stamp-step: 12px;

  position: relative;
  width: 100%;
  max-width: 100px;
  height: 140px;
  padding: 6px;
  background: var(--ds-light-100);
  filter: drop-shadow(0 1px 1px rgb(10 10 11 / 12%));
  -webkit-mask:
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
  -webkit-mask-composite: source-in;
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
  mask-composite: intersect;
  transition: transform 180ms ease;
}

.photo-card-image {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: var(--ds-secondary);
}

.photo-card-link {
  display: block;
  width: 100%;
  height: 100%;
}

.photo-card-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-card:hover {
  transform: scale(1.06);
}

.photo-card-status {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--ds-spacing-sm);
  background: var(--ds-secondary);
  color: var(--ds-dark-500);
  font-size: var(--ds-text-p3);
  text-align: center;
}

.photo-card-placeholder {
  width: 100%;
  height: 100%;
  background: var(--ds-dark-800);
}
</style>
