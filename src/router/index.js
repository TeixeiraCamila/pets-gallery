// Criado para mapear as telas públicas, o formulário e o login administrativo.
import { createRouter, createWebHistory } from 'vue-router';
import AdminView from '../views/AdminView.vue';
import AddPhotoView from '../views/AddPhotoView.vue';
import GalleryView from '../views/GalleryView.vue';
import PhotoView from '../views/PhotoView.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'gallery', component: GalleryView },
    { path: '/add', name: 'add-photo', component: AddPhotoView },
    { path: '/photos/:id', name: 'photo', component: PhotoView },
    { path: '/admin', name: 'admin', component: AdminView },
  ],
});

export default router;
