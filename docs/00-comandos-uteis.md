# Comandos do Data Connect

Edite `dataconnect/schema/schema.gql` e aplique as mudanças no banco.

| Comando | Função |
|---|---|
| `firebase dataconnect:sql:diff` | Mostra as alterações pendentes no esquema |
| `firebase dataconnect:sql:migrate` | Aplica o esquema novo no Cloud SQL |
| `firebase deploy --only dataconnect` | Publica o conector e as operações |
