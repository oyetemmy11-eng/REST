# REST API with Express and Mongoose

This project implements a simple REST API to manage users using Express and Mongoose.

Setup

1. Install dependencies:

```bash
npm install
```

2. Update the MongoDB connection string in `config/.env` if you want to use Atlas.

3. Start the server:

```bash
npm start
```

Default server: http://localhost:5000

Routes

- `GET /users` - return all users
- `POST /users` - create a new user (send JSON body)
- `PUT /users/:id` - update a user by id (send JSON body)
- `DELETE /users/:id` - delete a user by id

Sample POST body

```json
{
  "name": "Alice",
  "email": "alice@example.com",
  "age": 30
}
```

Testing

Use Postman or curl to call the endpoints. For example, create a user:

```bash
curl -X POST http://localhost:5000/users -H "Content-Type: application/json" -d '{"name":"Bob","email":"bob@example.com","age":25}'
```
