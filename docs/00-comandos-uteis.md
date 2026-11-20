## Aplicar as Mudanças no Banco de Dados - edite schema.gql

```
firebase dataconnect:sql:migrate
```

## Aplicar as alterações que você fez no seu arquivo schema.gql no banco de dados real,

Verificar as alterações

```
  firebase dataconnect:sql:diff
```

Migrar o Banco de Dados:
Atualize as tabelas do banco de dados Cloud SQL aplicando o novo esquema:

```
  firebase dataconnect:sql:migrate
```

Fazer o Deploy do Serviço:

```
  firebase deploy --only dataconnect
```
