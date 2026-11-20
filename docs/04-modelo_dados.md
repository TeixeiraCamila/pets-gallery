# 🗄️ Modelo de Dados — Galeria de Fotos com Firebase

> Fonte da verdade: `dataconnect/schema/schema.gql`

## 1. Serviços Firebase Utilizados

1. **Firebase SQL Connect (Data Connect)** — persistência em PostgreSQL (Cloud SQL)
2. **Firebase Authentication** — disponível apenas para operações futuras que exigem login (ex.: editar/excluir foto)
3. **Cloudinary** — armazenamento das imagens (upload unsigned)

> Não há mais cadastro de usuário na aplicação, nem tabela `User` no banco.

## 2. Schema — Firebase Data Connect

```graphql
type Photo @table {
  imageUrl: String!
  title: String!
  description: String
  createdAt: Timestamp!
}
```

## 3. Operações do conector `example`

| Operação     | Tipo     | Auth                    | Descrição                                   |
| ------------ | -------- | ----------------------- | ------------------------------------------- |
| `ListPhotos` | query    | `PUBLIC`                | Lista todas as fotos para a galeria         |
| `CreatePhoto`| mutation | `PUBLIC`                | Cria o registro da foto após upload          |
| `DeletePhoto`| mutation | `USER`                  | Exclui uma foto (exige login)                |

## 4. Mapeamento para PostgreSQL

| Tipo GraphQL | Tabela | Observações |
|---|---|---|
| `Photo` | `photo` | `imageUrl`, `title` e `createdAt` obrigatórios; `description` opcional |

## 5. Observações

- A anotação `@table` indica que o tipo está mapeado para uma tabela do PostgreSQL.
- `createdAt` é enviado pelo cliente como string ISO 8601 (formato `TimestampString` do SDK gerado).
- O upload de arquivos é feito direto no Cloudinary (preset `my_dogs`, pasta `dogs`); o Data Connect armazena apenas a `secure_url`.
- Operações públicas e sem vínculo de proprietário usam `insecureReason` para documentar a decisão no deploy.

## 6. Próximos passos

- Implementar a edição de fotos com `@auth(level: USER)` e uma tela de login (sem cadastro).
