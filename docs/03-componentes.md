# Componentes

Componentes, views, composables e serviços do My Pets.

## Views

| Arquivo | Rota | Função |
|---|---|---|
| `src/views/GalleryView.vue` | `/` | Mostra a galeria pública |
| `src/views/AddPhotoView.vue` | `/add` | Mostra o formulário e volta para a galeria após o envio |
| `src/views/PhotoView.vue` | `/photos/:id` | Mostra uma foto e exclui quando o administrador estiver logado |
| `src/views/AdminView.vue` | `/admin` | Faz login e logout do administrador |

## Componentes

| Arquivo | Função |
|---|---|
| `src/App.vue` | Mantém o cabeçalho, a navegação e o `RouterView` |
| `src/components/Gallery.vue` | Busca fotos, calcula vagas e embaralha cards |
| `src/components/PhotoCard.vue` | Mostra a imagem, o placeholder ou o estado de erro |
| `src/components/PhotoUpload.vue` | Envia a imagem e os metadados |
| `src/components/LoadingView.vue` | Anima a tela de carregamento com GSAP |

## Serviços e composables

| Arquivo | Função |
|---|---|
| `src/services/photoService.js` | Chama Cloudinary e Data Connect |
| `src/services/authService.js` | Chama login, logout e traduz erros do Firebase |
| `src/composables/useLoading.js` | Controla o loading global com contador de operações |
| `src/router/index.js` | Liga as rotas às views e aciona o loading nas navegações |
| `src/firebase.js` | Inicializa o Firebase e exporta `auth` |
