import { createContext, useContext, useEffect, useState } from 'react';
import * as authService from '../services/authService';
import { clearToken, setToken } from '../services/http';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true until we know if a saved token works

  // when the app loads (also after a refresh): is the saved token still valid?
  useEffect(() => {
    let ignore = false;

    authService.getCurrentUser().then((currentUser) => {
      if (!ignore) {
        setUser(currentUser);
        setLoading(false);
      }
    });

    return () => {
      ignore = true;
    };
  }, []);

  // apiFetch announces expired tokens, so log out in the UI too
  useEffect(() => {
    const onExpired = () => setUser(null);
    window.addEventListener('auth:expired', onExpired);
    return () => window.removeEventListener('auth:expired', onExpired);
  }, []);

  async function login(username, password) {
    const data = await authService.login(username, password);
    setToken(data.token);
    setUser({ username: data.username });
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}