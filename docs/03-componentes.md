# 🧩 Componentes — Galeria de Fotos com Firebase

> Lista de componentes (Vue SFCs) e serviços necessários.

## 1. Componentes Vue (SFCs)

| Componente                   | Tipo      | Responsabilidades                                 |
| ---------------------------- | --------- | ------------------------------------------------- |
| `App.vue`                    | Raiz      | Orquestra a tela (header + galeria)               |
| `components/Gallery.vue`     | Container | Grid de fotos via `useCollection` (vuefire)       |
| `components/PhotoCard.vue`   | Item      | Thumbnail + ações (editar/excluir)                |
| `components/Lightbox.vue`    | Modal     | Foto em grande, anterior/seguinte, fechar         |
| `components/UploadModal.vue` | Modal     | Selecionar arquivo(s), preview, enviar ao Storage |
| `components/Header.vue`      | Barra     | Título, botão upload, logout                      |
| `components/LoadingGrid.vue` | Estado    | Skeletons durante o carregamento                  |
| `components/EmptyState.vue`  | Estado    | CTA "Adicionar primeira foto"                     |

## 2. Serviços / Infraestrutura

- `src/firebase.js`
  - Firebase App
  - **Firestore** → `db`
  - **Auth** → `auth`
  - **Storage** → `storage` (a adicionar)
- VueFire
  - `VueFireAuth` ✅ (registrado)
  - `VueFireFirestore` (a adicionar)
  - `VueFireStorage` (a adicionar)
- Composables sugeridos: `useAuthUser`, `useGallery` (lista de fotos)

---

**Próximo documento:** [04 — Modelo de Dados](04-modelo-dados.md)
**Voltar ao índice:** `docs/README.md`
