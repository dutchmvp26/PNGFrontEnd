import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';
import './CreateRoom.css';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(username, password);
      navigate(state?.from?.pathname ?? '/', { replace: true });
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="create-room">
      <h1 className="create-room-title">Log in</h1>

      {state?.registered && (
        <p className="room-success">Account created! You can log in now.</p>
      )}

      <form className="create-room-form" onSubmit={handleSubmit}>
        <label className="form-label">
          Username
          <input
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
        </label>

        <label className="form-label">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>

        {error && <p className="error-message">{error}</p>}

        <div className="form-buttons">
          <button type="submit" className="primary-button" disabled={loading}>
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </div>

        <p>
          No account yet? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;