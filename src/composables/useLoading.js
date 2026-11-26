// Unifica o loading de rotas e consultas para evitar flash na troca de tela.
import { computed, ref } from 'vue';

const MIN_LOADING_MS = 2000;

const pendingOperations = ref(0);
const isVisible = ref(false);
let startedAt = 0;
let hideTimer = null;

// Mostra o loading enquanto houver operação pendente.
export const isLoading = computed(() => isVisible.value);

// Registra o início de uma operação e abre o loading na primeira.
export function startLoading() {
  if (pendingOperations.value === 0) {
    clearTimeout(hideTimer);
    hideTimer = null;
    isVisible.value = true;
    startedAt = Date.now();
  }

  pendingOperations.value += 1;
}

// Registra o fim de uma operação e mantém o loading por 2 segundos.
export function stopLoading() {
  pendingOperations.value = Math.max(0, pendingOperations.value - 1);
  if (pendingOperations.value > 0) return;

  const remaining = Math.max(0, MIN_LOADING_MS - (Date.now() - startedAt));
  hideTimer = setTimeout(() => {
    isVisible.value = false;
    hideTimer = null;
  }, remaining);
}
