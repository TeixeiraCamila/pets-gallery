// Ativa VueFire, roteador e monta o app.
import { createApp } from 'vue';
import './assets/css/reset.css';
import './style.css';
import darkFavicon from './assets/dark.jpg';
import lightFavicon from './assets/light.jpg';

import { VueFire, VueFireAuth } from 'vuefire';
import { firebaseApp } from './firebase.js';
import router from './router';
import App from './App.vue';

// Troca o ícone da aba conforme o tema do sistema.
function updateFavicon(event) {
  const icon = document.querySelector('link[rel="icon"]');
  if (!icon) return;

  icon.href = event.matches ? darkFavicon : lightFavicon;
  icon.type = 'image/jpeg';
}

const themeQuery = window.matchMedia('(prefers-color-scheme: dark)');
updateFavicon(themeQuery);
themeQuery.addEventListener('change', updateFavicon);

const app = createApp(App);

app.use(VueFire, {
  firebaseApp,
  modules: [VueFireAuth()],
});
app.use(router);

app.mount('#app');
