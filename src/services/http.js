const TOKEN_KEY = 'png_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

// moved here from roomService.js (same code)
export async function handleResponse(response) {
  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.errors?.[0]?.defaultMessage ||
      data.message ||
      'Something went wrong.'
    );
  }

  return data;
}

// like fetch, but adds the token automatically
export async function apiFetch(url, options = {}) {
  const token = getToken();
  const headers = { ...options.headers };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401 && token) {
    clearToken(); // the token expired or is invalid
    window.dispatchEvent(new Event('auth:expired'));
  }

  return handleResponse(response);
}