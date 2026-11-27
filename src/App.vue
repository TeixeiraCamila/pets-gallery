<!-- Mantém a navegação entre galeria, envio e administração. -->
<script setup>
import { RouterLink, RouterView } from "vue-router";
import { useCurrentUser } from "vuefire";
import LoadingView from "./components/LoadingView.vue";
import { isLoading } from "./composables/useLoading";

const user = useCurrentUser();
const year = new Date().getFullYear();
</script>

<template>
  <main class="gallery-screen">
    <header class="gallery--header">
      <h1>Pet's</h1>
      <nav class="header-nav">
        <RouterLink to="/add">Adicione o seu</RouterLink>
        <template v-if="user">
          <RouterLink to="/">Galeria</RouterLink>
          <RouterLink to="/admin">Admin</RouterLink>
        </template>
      </nav>
    </header>

    <RouterView />
    <footer class="gallery-footer">
      <p>© {{ year }} My Pets</p>
    </footer>
    <!-- <LoadingView v-if="isLoading" /> -->
  </main>
</template>

<style scoped>
.gallery-screen {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ds-spacing-xl);
}

.gallery-screen h1 {
  font-size: var(--ds-text-h1);
  font-weight: var(--ds-font-bold);
  color: var(--ds-primary);
}

.btn-primary {
  font: inherit;
  font-size: var(--ds-text-p1);
  font-weight: var(--ds-font-light);
  padding: 12px 16px;
  border: none;
  border-radius: var(--ds-radius-md);
  background: transparent;
  color: var(--ds-primary);
  cursor: pointer;
  box-shadow: -2px 2px var(--ds-dark-400);
  text-decoration: none;
}

.btn-primary:hover {
  box-shadow: -3px 3px var(--ds-dark-400);
}

.btn-primary:disabled {
  background: var(--ds-dark-400);
  color: var(--ds-secondary);
  cursor: not-allowed;
}

.gallery--header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: sticky;
  top: 0;
  z-index: 1;
  padding-bottom: var(--ds-spacing-md);
  background: var(--ds-secondary);
  padding: 0 var(--ds-spacing-lg);
}

.header-nav {
  position: absolute;
  top: var(--ds-spacing-md);
  right: var(--ds-spacing-lg);
  display: flex;
  gap: var(--ds-spacing-sm);
}

.header-nav a {
  color: var(--ds-primary);
  text-decoration: none;
}
.gallery-footer {
  width: 100%;
  margin-top: auto;
  padding: 0 var(--ds-spacing-lg) var(--ds-spacing-md);
  color: var(--ds-dark-400);
  font-size: var(--ds-text-p3);
  text-align: center;
}
</style>
