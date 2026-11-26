# Modelo de Dados

Fonte da verdade: `dataconnect/schema/schema.gql`.

## Serviços

| Serviço | Função |
|---|---|
| Firebase Data Connect | Guarda os metadados das fotos no Cloud SQL |
| Firebase Authentication | Autentica o administrador e habilita a exclusão |
| Cloudinary | Recebe os arquivos de imagem |

## Schema

```graphql
type Photo @table {
  id: UUID! @default(expr: "uuidV4()")
  imageUrl: String!
  title: String!
  description: String
  createdAt: Timestamp! @default(expr: "request.time")
}
```

## Operações

| Operação | Tipo | Auth | Função |
|---|---|---|---|
| `ListPhotos` | query | `PUBLIC` | Lista as fotos da galeria |
| `CreatePhoto` | mutation | `PUBLIC` | Cria o registro depois do upload |
| `DeletePhoto` | mutation | `USER` | Exclui uma foto |

`insecureReason` registra no deploy a decisão de manter leitura e escrita públicas. As operações usam o modelo sem vínculo de proprietário.

## Envio de imagem

`src/services/photoService.js` envia o arquivo para o Cloudinary com um upload preset. O servidor devolve `secure_url`, e o app grava essa URL no Data Connect.

O upload usa `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET` e `VITE_CLOUDINARY_FOLDER`.
