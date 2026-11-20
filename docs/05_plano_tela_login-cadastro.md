# 🚀 Tutorial: Implementando a Tela de Login/Cadastro

> **Objetivo:** Implementar a primeira tela funcional da galeria — autenticação com Email/Senha — e direcionar o usuário autenticado à galeria.

---

## 📌 Princípios do Projeto (@AGENTS.md) aplicados

- **Simplicidade:** funcionalidade antes de complexidade; telas e lógicas simples.
- **Arquitetura:** seguir estrutura existente (`services/`, `components/`), sem criar pastas sem necessidade.
- **Vue:** Composition API + `<script setup>`, componentes pequenos e com responsabilidade única.
- **Firebase:** operações no layer de `services`, loading/success/error states, regras de segurança respeitadas.

---

## 🎯 Passo 0 — Preparação

- CLI Data Connect: `firebase dataconnect:sql:migrate`, `firebase dataconnect:sql:diff`, `firebase deploy --only dataconnect`.
- Arquivos: `dataconnect/schema/schema.gql`, `dataconnect/dataconnect.yaml`, `dataconnect/example/connector.yaml`.

---

## 🧩 Passo 1 — Instalar o SDK do Firebase Data Connect

```bash
npm install @firebase/data-connect
```

---

## 🔧 Passo 2 — Inicializar o Cliente Data Connect

```js
// src/firebase.js
import { DataConnect } from "@firebase/data-connect";
export const dataConnect = DataConnect.getInstance({ app: firebaseApp });
```

---

## 🔐 Passo 3 — Criar o Serviço de Autenticação

Operações no layer de `services` (`src/services/authService.js`):

```js
signUp(email, password, username)      // createUserWithEmailAndPassword (+ mutation createUser no Data Connect)
signIn(email, password)                 // signInWithEmailAndPassword
signOut()                              // signOut
```

---

## 🖼️ Passo 4 — Criar os Componentes de Auth

- `AuthView.vue` — container com toggle (Login ↔ Cadastro)
- `LoginForm.vue` — e-mail + senha
- `RegisterForm.vue` — username, e-mail, senha

---

## 🔗 Passo 5 — Integrar no App

```vue
<AuthView v-if="!user" />
<main v-else class="authed">...</main>
```

---

## ✅ Passo 6 — Testar

- Cadastro válido/inválido · Login válido/inválido · Logout.

---

## 📚 Resumo

Tutorial concluído seguindo os princípios de simplicidade e arquitetura do projeto.
