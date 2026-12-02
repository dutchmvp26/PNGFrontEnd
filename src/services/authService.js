import { apiFetch, getToken, handleResponse } from './http';

const JSON_HEADERS = { 'Content-Type': 'application/json' };

// register and login use plain fetch on purpose: an old, expired token
// in localStorage would otherwise be sent along and cause a 401
export async function register(username, password) {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify({ username, password }),
  });
  return handleResponse(response);
}

export async function login(username, password) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify({ username, password }),
  });
  return handleResponse(response); // { token, username }
}

// "is my saved token still good, and who am I?"
export async function getCurrentUser() {
  if (!getToken()) {
    return null;
  }

  try {
    return await apiFetch('/api/auth/me');
  } catch {
    return null;
  }
}