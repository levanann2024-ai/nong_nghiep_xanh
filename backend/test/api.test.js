import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';

process.env.DATABASE_URL = 'postgresql://test:test@127.0.0.1:5432/test?sslmode=require';
process.env.JWT_SECRET = 'test-only-secret-that-is-at-least-32-characters-long';
process.env.FRONTEND_ORIGIN = 'http://localhost:5173';

const [{ default: app }, { pool }] = await Promise.all([
  import('../src/app.js'),
  import('../src/config/db.js'),
]);

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  await pool.end();
});

test('health endpoint responds without a database connection', async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
});

test('auth endpoints validate payloads before accessing Neon', async () => {
  const login = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  assert.equal(login.status, 400);

  const registration = await fetch(`${baseUrl}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'A', email: 'invalid', password: 'short' }),
  });
  assert.equal(registration.status, 400);
});

test('chat history and staff routes reject requests without a JWT', async () => {
  const [history, staff] = await Promise.all([
    fetch(`${baseUrl}/api/chat/history`),
    fetch(`${baseUrl}/api/staff/users`),
  ]);
  assert.equal(history.status, 401);
  assert.equal(staff.status, 401);
});

test('CORS preflight allows authenticated POST requests from the frontend', async () => {
  const response = await fetch(`${baseUrl}/api/chat`, {
    method: 'OPTIONS',
    headers: {
      Origin: 'http://localhost:5173',
      'Access-Control-Request-Method': 'POST',
      'Access-Control-Request-Headers': 'authorization,content-type',
    },
  });
  assert.equal(response.status, 204);
  assert.match(response.headers.get('access-control-allow-methods'), /POST/);
});

test('CORS preflight allows session deletion and the supported API methods', async () => {
  const response = await fetch(`${baseUrl}/api/chat/sessions`, {
    method: 'OPTIONS',
    headers: {
      Origin: 'http://localhost:5173',
      'Access-Control-Request-Method': 'DELETE',
      'Access-Control-Request-Headers': 'authorization',
    },
  });
  assert.equal(response.status, 204);
  assert.deepEqual(
    response.headers.get('access-control-allow-methods').split(',').map((method) => method.trim()),
    ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  );
});
