<!-- Anima a tela de carregamento com GSAP. -->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import gsap from 'gsap';

const loadingElement = ref(null);
let animationContext = null;

// Anima moldura e pontos durante o carregamento.
onMounted(() => {
  animationContext = gsap.context(() => {
    gsap.to('.loading-frame', {
      scale: 1.08,
      opacity: 0.6,
      duration: 0.7,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });

    gsap.to('.loading-dot', {
      y: -6,
      opacity: 1,
      duration: 0.45,
      ease: 'sine.out',
      stagger: 0.12,
      yoyo: true,
      repeat: -1,
    });
  }, loadingElement.value);
});

// Encerra a animação ao remover o loading.
onBeforeUnmount(() => animationContext?.revert());
</script>

<template>
  <div
    ref='loadingElement'
    class='loading-view'
    role='status'
    aria-live='polite'
    aria-label='Carregando'
  >
    <div class='loading-frame'>
      <span class='loading-dot'></span>
      <span class='loading-dot'></span>
      <span class='loading-dot'></span>
    </div>
    <p class='loading-label'>Carregando...</p>
  </div>
</template>

<style scoped>
.loading-view {
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--ds-spacing-lg);
  background: var(--ds-secondary);
}

.loading-frame {
  width: 104px;
  height: 104px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--ds-spacing-sm);
  border: var(--ds-border-width) solid var(--ds-light-300);
  border-radius: var(--ds-radius-lg);
}

.loading-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--ds-primary);
  opacity: 0.35;
}

.loading-label {
  font-size: var(--ds-text-p2);
  color: var(--ds-dark-400);
}
</style>
