<!-- Exibe aviso para rotas inexistentes e oferece o caminho de volta à galeria. -->
<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <section class='not-found'>
    <h2>404</h2>
    <p>Página não encontrada.</p>
    <RouterLink class='not-found-link' to='/'>Voltar para a galeria</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ds-spacing-md);
  text-align: center;
}

.not-found h2 {
  font-size: var(--ds-text-h2);
  font-weight: var(--ds-font-bold);
}

.not-found p {
  font-size: var(--ds-text-p2);
  color: var(--ds-dark-400);
}

.not-found-link {
  font: inherit;
  font-size: var(--ds-text-p1);
  padding: 12px 16px;
  border-radius: var(--ds-radius-md);
  background: var(--ds-primary);
  color: var(--ds-secondary);
  text-decoration: none;
}

.not-found-link:hover {
  box-shadow: -3px 3px var(--ds-dark-400);
}
</style>
