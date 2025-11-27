# Users — Register Endpoint

This document describes the user registration endpoint used in this backend.

**Endpoint**: `POST /users/register`

**Description**: Creates a new user account. The endpoint validates input, hashes the password, saves the user, and returns a JSON Web Token (JWT) and the created user object (password is not returned).

**Headers**:
- `Content-Type: application/json`

**Request Body** (application/json):

- `fullname` (object)
  - `firstname` (string) — required, minimum 3 characters
  - `lastname` (string) — optional, minimum 3 characters if provided
- `email` (string) — required, must be a valid email
- `password` (string) — required, minimum 6 characters

Example request body:

```json
{
  "fullname": {
    "firstname": "Tushar",
    "lastname": "Patel"
  },
  "email": "tushar@example.com",
  "password": "secret123"
}
```

**Validation rules (as implemented)**:
- `body('email').isEmail()` — must be a valid email
- `body('fullname.firstname').isLength({ min: 3 })` — firstname minimum 3 chars
- `body('password').isLength({ min: 6 })` — password minimum 6 chars

**Responses**:
- `201 Created` — registration successful. Response JSON:

```json
{
  "token": "<jwt-token>",
  "user": { /* created user object (password excluded) */ }
}
```

- `400 Bad Request` — validation failed. Response JSON contains an `errors` array (from `express-validator`):

```json
{
  "errors": [
    { "msg": "invalid email", "param": "email", "location": "body" },
    ...
  ]
}
```

- `500 Internal Server Error` — unexpected server error. Response JSON typically contains an `error` message.

**Notes / Implementation details**:
- Passwords are hashed before saving using `bcrypt` (see `models/user.model.js` static `hashPassword`).
- A JWT is generated using `user.generateAuthToken()` and `process.env.JWT_SECRET`.
- The Mongoose schema sets `password` to `select: false`, so returned user objects will not include the password.

**Files involved**:
- `routes/user.routes.js` — defines the `POST /register` route (router is usually mounted at `/users`).
- `controllers/user.controller.js` — validates input and returns responses.
- `services/user.service.js` — handles creation logic.
- `models/user.model.js` — Mongoose schema, hashing and token helpers.

**Example cURL**:

```bash
curl -X POST "http://localhost:3000/users/register" \
  -H "Content-Type: application/json" \
  -d '{"fullname":{"firstname":"Tushar","lastname":"Patel"},"email":"tushar@example.com","password":"secret123"}'
```

If you intended a different path (for example `/users/registers`), confirm and I can add documentation for that route as well — the code currently defines `/register` on the user router.
