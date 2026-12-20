export class StaffModel {
  constructor() {
    this.apiBase = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
  }

  async request(path, options = {}) {
    const token = localStorage.getItem('nngx_access_token');
    if (!token) throw new Error('Vui lòng đăng nhập để tiếp tục.');

    const response = await fetch(`${this.apiBase}${path}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || `Yêu cầu thất bại (HTTP ${response.status}).`);
    return result;
  }

  listUsers({ page, query }) {
    const params = new URLSearchParams({ page: String(page), perPage: '20', q: query });
    return this.request(`/staff/users?${params}`);
  }

  setUserBanned(userId, banned) {
    return this.request(`/staff/users/${encodeURIComponent(userId)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ banned }),
    });
  }
}
