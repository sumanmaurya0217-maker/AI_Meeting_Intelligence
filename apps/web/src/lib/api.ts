const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    ...init,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || 'Request failed');
  }

  return response.json() as Promise<T>;
}

export const api = {
  health: () => request<{ status: string }>(`/health`),
  register: (payload: Record<string, unknown>) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload: Record<string, unknown>) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
};
