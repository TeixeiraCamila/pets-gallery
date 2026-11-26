// Ponto de entrada do app: ativa o VueFire e mostra a aplicação na tela.
import { createApp } from 'vue';
import './assets/css/reset.css';
import './style.css';

import { VueFire, VueFireAuth } from 'vuefire';
import { firebaseApp } from './firebase.js';
import router from './router';
import App from './App.vue';

const app = createApp(App);

app.use(VueFire, {
  firebaseApp,
  modules: [VueFireAuth()],
});
app.use(router);

app.mount('#app');
