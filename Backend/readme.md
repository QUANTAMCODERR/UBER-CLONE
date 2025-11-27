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

## Login Endpoint

**Endpoint**: `POST /users/login`

**Description**: Authenticates a user using email and password. On successful login the endpoint returns a JWT and the authenticated user object (password is not returned).

**Headers**:
- `Content-Type: application/json`

**Request Body** (application/json):

- `email` (string) — required, must be a valid email
- `password` (string) — required, minimum 6 characters

Example request body:

```json
{
  "email": "tushar@example.com",
  "password": "secret123"
}
```

**Validation rules (as implemented)**:
- `body('email').isEmail()` — must be a valid email
- `body('password').isLength({ min: 6 })` — password minimum 6 chars

**Responses**:
- `200 OK` — authentication successful. Response JSON:

```json
{
  "token": "<jwt-token>",
  "user": { /* authenticated user object (password excluded) */ }
}
```

- `400 Bad Request` — validation failed. Response contains `errors` array from `express-validator`.
- `401 Unauthorized` — invalid email or password.
- `500 Internal Server Error` — unexpected server error.

**Notes / Implementation details**:
- During login the controller fetches the user with `.select('+password')` to compare the hashed password.
- After successful password verification a JWT is created with `user.generateAuthToken()`.
- Returned `user` objects exclude the password field because the schema sets `password: { select: false }`.

**Example cURL**:

```bash
curl -X POST "http://localhost:3000/users/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"tushar@example.com","password":"secret123"}'
```

## Profile Endpoint

**Endpoint**: `GET /users/profile`

**Description**: Returns the authenticated user's profile. This route is protected and requires a valid JWT (sent via cookie or `Authorization: Bearer <token>` header). The middleware attaches the user object to `req.user`.

**Headers**:
- `Authorization: Bearer <jwt-token>` (or the `token` cookie if cookies are used)

**Request**: No body required.

**Responses**:
- `200 OK` — returns the authenticated user object:

```json
{
  "user": { /* user object without password */ }
}
```

- `401 Unauthorized` — missing or invalid token.
- `500 Internal Server Error` — unexpected server error.

**Notes**:
- The route uses the auth middleware (`authMiddleware.authUser`) to validate the JWT and load the user.

**Example cURL**:

```bash
curl -X GET "http://localhost:3000/users/profile" \
  -H "Authorization: Bearer <jwt-token>"
```

## Logout Endpoint

**Endpoint**: `GET /users/logout`

**Description**: Logs the user out by clearing the `token` cookie (if present) and adding the token to a blacklist collection so it cannot be reused. This route is protected — the request must include a valid JWT.

**Headers**:
- `Authorization: Bearer <jwt-token>` (or `token` cookie)

**Request**: No body required.

**Responses**:
- `200 OK` — logout successful. Response JSON:

```json
{
  "message": "Logged out successfully"
}
```

- `401 Unauthorized` — missing or invalid token.
- `500 Internal Server Error` — unexpected server error.

**Notes**:
- The controller clears the `token` cookie and creates a record in `blacklistToken` so the token can no longer be used.

**Example cURL**:

```bash
curl -X GET "http://localhost:3000/users/logout" \
  -H "Authorization: Bearer <jwt-token>"
```

## Captain Routes

### Register Captain

**Endpoint**: `POST /captain/register`

**Description**: Registers a new captain (driver). Validates input, hashes the password, saves the captain document and returns a JWT and the created captain object.

**Headers**:
- `Content-Type: application/json`

**Request Body** (application/json):

- `fullname` (object)
  - `firstname` (string) — required, minimum 3 characters
  - `lastname` (string) — required, minimum 3 characters
- `email` (string) — required, valid email, stored lowercase and unique
- `password` (string) — required, minimum 6 characters
- `vehicle` (object) — required
  - `color` (string) — required, minimum 3 characters
  - `plate` (string) — required, minimum 10 characters
  - `capacity` (number) — required, integer, minimum 1
  - `vehicleType` (string) — required, one of: `car`, `motorcycle`, `auto`

Example request body:

```json
{
  "fullname": { "firstname": "Amit", "lastname": "Kumar" },
  "email": "amit@example.com",
  "password": "captain123",
  "vehicle": {
    "color": "White",
    "plate": "MH12AB1234",
    "capacity": 4,
    "vehicleType": "car"
  }
}
```

**Validation rules (as implemented)**:
- `body('email').isEmail()` — must be a valid email
- `body('fullname.firstname').isLength({ min: 3 })` — firstname minimum 3 chars
- `body('password').isLength({ min: 6 })` — password minimum 6 chars
- `body('vehicle.color').isLength({ min: 3 })` — vehicle color minimum 3 chars
- `body('vehicle.plate').isLength({ min: 10 })` — vehicle plate minimum 10 chars
- `body('vehicle.capacity').isInt({ min: 1 })` — capacity minimum 1
- `body('vehicle.vehicleType').isIn(['car','motorcycle','auto'])` — vehicle type must be one of allowed values

**Responses**:
- `201 Created` — captain registered successfully. Response JSON:

```json
{
  "message": "Captain registered successfully",
  "captain": { /* created captain object (password excluded) */ },
  "token": "<jwt-token>"
}
```

- `400 Bad Request` — validation failed. Response includes `errors` array from `express-validator`.
- `409 Conflict` — captain with this email already exists.
- `500 Internal Server Error` — unexpected server error.

**Notes / Implementation details**:
- Passwords are hashed (bcrypt) before saving; model sets `password: { select: false }` so responses exclude it.
- Email is stored lowercase and must be unique (see `captain.model.js`).
- A JWT is generated by `captain.generateAuthToken()` and the model sets the token expiry to 24 hours.
- Vehicle details are stored under the `vehicle` field in the captain document.

**Files involved**:
- `routes/captain.routes.js` — defines the `POST /register` route (router is usually mounted at `/captain`).
- `controllers/captain.controller.js` — request validation, service calls and response handling.
- `services/captain.service.js` — business logic for creating and searching captains.
- `models/captain.model.js` — Mongoose schema, hashing and token helpers.

**Example cURL**:

```bash
curl -X POST "http://localhost:3000/captain/register" \
  -H "Content-Type: application/json" \
  -d '{"fullname":{"firstname":"Amit","lastname":"Kumar"},"email":"amit@example.com","password":"captain123","vehicle":{"color":"White","plate":"MH12AB1234","capacity":4,"vehicleType":"car"}}'
```

