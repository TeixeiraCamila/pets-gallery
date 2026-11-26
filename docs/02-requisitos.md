# Requisitos

Requisitos funcionais e não funcionais da galeria do My Pets.

## Funcionais

| ID | Requisito |
|---|---|
| RF-01 | Listar as fotos em `/` e preencher as vagas livres com cards brancos |
| RF-02 | Abrir o formulário de envio em `/add` |
| RF-03 | Enviar a imagem ao Cloudinary e salvar metadados no Data Connect |
| RF-04 | Abrir o detalhe da foto em `/photos/:id` |
| RF-05 | Autenticar o administrador em `/admin` com e-mail e senha |
| RF-06 | Excluir uma foto no detalhe quando o administrador estiver logado |
| RF-07 | Mostrar a tela de loading animada durante navegação e consultas |

## Não funcionais

| ID | Requisito |
|---|---|
| RNF-01 | Usar `loading="lazy"` nas imagens da galeria |
| RNF-02 | Manter cards de 100px × 140px e layout responsivo |
| RNF-03 | Traduzir erros do Firebase para português |
| RNF-04 | Manter tokens de cor, tipografia e espaçamento em `src/style.css` |
| RNF-05 | Proteger `DeletePhoto` com `@auth(level: USER)` |
| RNF-06 | Guardar a configuração do Cloudinary em variáveis `VITE_*` |
