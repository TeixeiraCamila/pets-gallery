// Liga galeria, formulário, detalhe da foto e login administrativo.
import { createRouter, createWebHistory } from 'vue-router';
import AdminView from '../views/AdminView.vue';
import AddPhotoView from '../views/AddPhotoView.vue';
import GalleryView from '../views/GalleryView.vue';
import NotFoundView from '../views/NotFoundView.vue';
import PhotoView from '../views/PhotoView.vue';
import { startLoading, stopLoading } from '../composables/useLoading';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'gallery', component: GalleryView },
    { path: '/add', name: 'add-photo', component: AddPhotoView },
    { path: '/photos/:id', name: 'photo', component: PhotoView },
    { path: '/admin', name: 'admin', component: AdminView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
});

// Abre o loading no início da navegação e fecha após a confirmação.
router.beforeEach(() => startLoading());
router.afterEach(() => stopLoading());

export default router;
