# My Pets

Galeria de fotos de cães. Vue 3, Vite, Firebase Data Connect e Cloudinary.

## Rotas

| Rota | Função |
|---|---|
| `/` | Galeria com fotos e cards vazios |
| `/add` | Formulário de envio de foto |
| `/photos/:id` | Detalhe da foto; exclusão exige login |
| `/admin` | Login do administrador |

A galeria e o envio são públicos. O login usa Firebase Authentication e habilita a exclusão na view da foto.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
```

O envio de fotos usa três variáveis: `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET` e `VITE_CLOUDINARY_FOLDER`.

## Documentação

| Arquivo | Conteúdo |
|---|---|
| [00 Comandos úteis](docs/00-comandos-uteis.md) | Comandos do Firebase Data Connect |
| [01 Análise do projeto](docs/01-analise-projeto.md) | Stack, estrutura e estado atual |
| [02 Requisitos](docs/02-requisitos.md) | Requisitos funcionais e não funcionais |
| [03 Componentes](docs/03-componentes.md) | Views, componentes e serviços |
| [04 Modelo de dados](docs/04-modelo_dados.md) | Schema e operações do Data Connect |
| [05 Autenticação](docs/05_plano_tela_login-cadastro.md) | Login administrativo e exclusão de fotos |
| [06 Design system](docs/06-design-system.md) | Cores, tipografia, espaçamento e componentes |
