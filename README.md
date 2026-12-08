# EUA Afora — Back-end (web_project_around_express)

Projeto do curso de Desenvolvimento Web da TripleTen (Sprints 15 e 16).

API RESTful do projeto "EUA Afora", construída com **Node.js**, **Express** e **MongoDB** (via **Mongoose**). Os dados de usuários e cartões agora ficam salvos no banco de dados `aroundb`.

## Rotas

### Usuários

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/users` | Retorna todos os usuários |
| `GET` | `/users/:userId` | Retorna um usuário pelo `_id` |
| `POST` | `/users` | Cria um usuário (`name`, `about`, `avatar` no corpo JSON) |
| `PATCH` | `/users/me` | Atualiza o perfil (`name`, `about`) |
| `PATCH` | `/users/me/avatar` | Atualiza o avatar (`avatar`) |

### Cartões

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/cards` | Retorna todos os cartões |
| `POST` | `/cards` | Cria um cartão (`name`, `link` no corpo JSON) |
| `DELETE` | `/cards/:cardId` | Deleta um cartão pelo `_id` |
| `PUT` | `/cards/:cardId/likes` | Curte um cartão |
| `DELETE` | `/cards/:cardId/likes` | Remove a curtida de um cartão |

Qualquer outra rota responde com status `404` e `{ "message": "A solicitação não foi encontrada" }`.

## Tratamento de erros

| Código | Quando acontece |
| --- | --- |
| `400` | Dados inválidos ao criar cartão/usuário ou atualizar perfil/avatar, ou `_id` em formato inválido |
| `404` | Cartão ou usuário não encontrado (usando `orFail()`) |
| `500` | Erro padrão do servidor |

## Validação

- `name` e `about`: strings de 2 a 30 caracteres, obrigatórias.
- `avatar` (usuário) e `link` (cartão): validados com uma expressão regular própria, que aceita links que começam com `http://` ou `https://`, com `www.` opcional e caminho opcional (por exemplo `https://www.example.com/` ou `http://example.com/go/even/deeper/`).

## Autorização temporária

Por enquanto, um middleware em `app.js` adiciona `req.user._id` em todas as solicitações, com o `_id` de um usuário de teste. Para testar localmente, crie um usuário com `POST /users` (pelo Postman) e cole o `_id` dele nesse middleware. Isso será substituído por uma autenticação de verdade no próximo sprint.

## Tecnologias

- Node.js e Express.js (`express.Router()`, `express.json()`)
- MongoDB e Mongoose (esquemas, modelos, validadores personalizados, `orFail()`, `$addToSet` e `$pull`)
- Nodemon para recarga automática durante o desenvolvimento
- ESLint com o guia de estilo do Airbnb e EditorConfig

## Estrutura

```
app.js              ponto de entrada: conecta ao MongoDB, middlewares e rotas
controllers/
  users.js          lógica das rotas de usuários
  cards.js          lógica das rotas de cartões
models/
  user.js           esquema e modelo "user"
  card.js           esquema e modelo "card"
routes/
  users.js
  cards.js
utils/
  constants.js      códigos de status e expressão regular de URL
  errors.js         tratamento centralizado de erros
```

## Como executar

Com o MongoDB rodando em `mongodb://localhost:27017`:

```bash
npm install
npm run start   # inicia o servidor em http://localhost:3000
npm run dev     # inicia com recarga automática (nodemon)
npm run lint    # verifica o código com o ESLint
```
