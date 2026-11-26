# Autenticação administrativa

O app implementa login com e-mail e senha para liberar a exclusão de fotos. A galeria e o envio permanecem públicos. O fluxo de autenticação atende administradores.

## Arquivos

| Arquivo | Função |
|---|---|
| `src/firebase.js` | Exporta a instância do Firebase Auth |
| `src/services/authService.js` | Chama `signIn`, `signOut` e traduz os erros |
| `src/views/AdminView.vue` | Mostra o formulário e o estado da sessão |
| `src/views/PhotoView.vue` | Mostra o botão de exclusão para o usuário autenticado |

## Fluxo

1. O usuário abre `/admin`.
2. `AdminView` envia e-mail e senha ao Firebase Authentication.
3. `router.push('/')` leva o usuário de volta à galeria.
4. `useCurrentUser()` expõe a sessão para `App.vue` e `PhotoView.vue`.
5. `DeletePhoto` aceita a chamada porque exige `@auth(level: USER)`.

## Erros

`authErrorMessage` traduz e-mail inválido, senha ausente, credenciais incorretas e excesso de tentativas. O formulário mostra a mensagem abaixo dos campos.
