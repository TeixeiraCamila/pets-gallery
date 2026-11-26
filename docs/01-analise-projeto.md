# Análise do Projeto

Stack, estrutura e estado atual do My Pets.

## Stack

| Camada | Tecnologia | Versão |
|---|---|---|
| Interface | Vue | 3.5 |
| Build | Vite | 8.3 |
| Rotas | vue-router | 5.5 |
| Persistência | Firebase Data Connect | 0.7 |
| SDK Firebase | firebase | 12.19 |
| Integração Vue e Firebase | vuefire | 3.2 |
| Animação | GSAP | 3.15 |
| Imagens | Cloudinary | upload unsigned |

## Estrutura

```text
docs/
src/
├── assets/
├── components/
├── composables/
├── dataconnect-generated/
├── router/
├── services/
├── views/
├── App.vue
├── firebase.js
├── main.js
└── style.css
dataconnect/
├── example/
└── schema/
```

## Estado atual

- `src/firebase.js` inicializa o app e exporta `auth`.
- `src/services/photoService.js` cria o cliente Data Connect e chama `ListPhotos`, `CreatePhoto` e `DeletePhoto`.
- A galeria abre em `/`, o envio em `/add` e o detalhe em `/photos/:id`.
- `/admin` autentica o administrador com e-mail e senha.
- `LoadingView` usa GSAP e aparece nas trocas de rota e nas consultas.
- Cloudinary recebe os arquivos; o Data Connect guarda a URL e os metadados.
- `src/style.css` mantém os tokens e os estilos globais.
