const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
const tokenKey = 'nngx_access_token';

export function getAccessToken() {
  return localStorage.getItem(tokenKey);
}

export function saveSession({ token, user }) {
  localStorage.setItem(tokenKey, token);
  return user;
}

export function clearSession() {
  localStorage.removeItem(tokenKey);
}

export async function apiRequest(path, { method = 'GET', body, authenticated = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getAccessToken();
  if (authenticated && token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${apiBase}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.error || `Yêu cầu thất bại (HTTP ${response.status}).`);
    error.status = response.status;
    throw error;
  }
  return result;
}
