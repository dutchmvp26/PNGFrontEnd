import { apiFetch, getToken, handleResponse } from './http';

const JSON_HEADERS = { 'Content-Type': 'application/json' };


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
  return handleResponse(response); 
}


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