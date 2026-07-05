'use strict';

async function apiFetch(method, path, body) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body !== undefined) opts.body = JSON.stringify(body);
  const res = await fetch(path, opts);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

export const api = {
  join: (device_id, state, token) => apiFetch('POST', '/api/join', { device_id, state, token }),
  stats: () => apiFetch('GET', '/api/stats'),
  status: (device_id) => apiFetch('GET', `/api/status/${device_id}`),
};
