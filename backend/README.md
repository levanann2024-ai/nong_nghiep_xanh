# Nông Nghiệp Xanh API

Node.js + Express API, PostgreSQL on Neon (`pg`), bcrypt password hashing, and signed JWT access tokens.

## Start locally

1. Copy `.env.example` to `.env`.
2. Set `DATABASE_URL` to the pooled PostgreSQL connection string from Neon. Keep `sslmode=require` in the URL.
3. Generate a random `JWT_SECRET` of at least 32 characters (for example, `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"`) and set a server-side `GEMINI_API_KEY`.
4. Install and start the API:

   ```powershell
   npm install
   npm run dev
   ```

The server creates `users` and `chat_history` (and their indexes) at startup. It exits on startup if database configuration or table initialization fails.

Set `VITE_API_URL=http://localhost:3001/api` in `frontend/.env.local` when the API is hosted elsewhere. The frontend defaults to this local API URL. Configure the frontend host to serve `index.html` for `/staff`.

## API

- `POST /api/auth/register` — `{ "username", "email", "password", "birthDate" }`; returns `{ "token", "user" }`.
- `POST /api/auth/login` — `{ "email", "password" }`; returns `{ "token", "user" }`.
- `GET /api/auth/me` — authenticated account.
- `POST /api/chat` — authenticated `{ "message", "history", "sessionId?" }`; calls Gemini server-side and stores the exchange in a chat session. A missing `sessionId` starts a new session.
- `GET /api/chat/sessions?limit=30&offset=0` — authenticated user's own chat sessions, pinned first and then newest.
- `PATCH /api/chat/sessions/:id/pin` — set authenticated user's session pin state with `{ "isPinned": true|false }`.
- `DELETE /api/chat/sessions/:id` — delete one of the authenticated user's sessions and its exchanges.
- `DELETE /api/chat/sessions` — delete all chat sessions belonging to the authenticated user.
- `GET /api/chat/history?limit=30&offset=0` — backward-compatible alias for the user's chat session list.
- `GET /api/chat/history/:id` — authenticated user's chat session and all its question/response messages.
- `GET /api/staff/users?page=1&perPage=20&q=` — staff/admin only.
- `PATCH /api/staff/users/:id/status` — admin only; `{ "banned": true|false }`.

All protected routes require `Authorization: Bearer <JWT>`. Chat queries are scoped to the JWT subject. Password hashes are never returned by the API. The frontend stores the access token in localStorage; use HTTPS in deployment and apply a strict Content Security Policy.

## Grant staff access

Only a trusted database owner should set a role. Run this in the Neon SQL editor after replacing the email:

```sql
UPDATE users SET role = 'admin' WHERE email = 'trusted-admin@example.com';
```

Roles are read from the database on each protected request. `staff` can view the user list; only `admin` can lock/unlock non-admin accounts. Public registration always creates a `student` role.

## MVC layout

- `src/routes` maps URLs to controllers.
- `src/controllers` validates request data and coordinates work.
- `src/models` contains parameterized PostgreSQL queries.
- `src/middleware` verifies JWTs and checks user roles.
- `src/services` integrates Gemini without exposing its API key to browsers.
- `src/config` initializes the Neon connection pool and database schema.

Database initialization creates `chat_sessions` (including `is_pinned`) and adds `chat_history.session_id`. Existing standalone question/response rows are migrated into individual sessions so no saved history is lost.
