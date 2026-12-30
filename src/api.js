const API = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000') + '/api';

export async function api(path, body) {
  const token = localStorage.getItem('token');
  const res = await fetch(API + path, {
    method: body ? 'POST' : 'GET',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}


