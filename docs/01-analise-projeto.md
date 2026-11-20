# 📋 Análise do Projeto — Galeria de Fotos com Firebase

> Documento de análise inicial do repositório `my-dogs`.

## 1. Stack

| Camada | Tecnologia | Versão |
|---|---|---|
| Framework UI | Vue | 3.5 |
| Build | Vite | 8.3 |
| Firebase (SDK) | firebase | 12.19 |
| Integração Vue ↔ Firebase | vuefire | 3.2 |
| Plugin Vue para Vite | @vitejs/plugin-vue | 6.0 |

## 2. Estrutura de Pastas (atual)

```
my-dogs/
├── docs/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── HelloWorld.vue   → Template padrão do Vite (ainda não refatorado)
│   ├── App.vue               → Renderiza HelloWorld (ainda não refatorado)
│   ├── firebase.js           → Inicialização do Firebase
│   ├── main.js               → Registro do VueFire
│   └── style.css             → Estilos globais
├── index.html
├── package.json
└── vite.config.js
```

## 3. Estado Atual da Implementação

### Já configurado (`src/firebase.js`)

- ✅ `initializeApp` com Firebase config do projeto `my-dog-ss`
- ✅ `getFirestore` → exporta `db`
- ✅ `getAuth` → exporta `auth`

### Configuração de Auth (concluída pelo usuário)

- ✅ Provedor **Email/Senha** habilitado no Firebase Console

### Pendências identificadas

- ❌ `getStorage` não inicializado (`src/firebase.js`)
- ❌ VueFire registrado apenas com `VueFireAuth` — faltam `VueFireFirestore` e `VueFireStorage`
- ❌ `App.vue` ainda aponta para o `HelloWorld.vue` — a galeria ainda não existe
- ❌ Sem regras de segurança configuradas (Firestore e Storage)
- ❌ Sem variáveis de ambiente para a configuração do Firebase

---

**Próximo documento:** [02 — Requisitos](02-requisitos.md)
**Voltar ao índice:** `docs/README.md`
