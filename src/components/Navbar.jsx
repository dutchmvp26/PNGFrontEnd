import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';
import './Navbar.css';

// These pages don't exist yet
const otherNavItems = ['Favourites', 'FAQ', 'Stats'];

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>

          {otherNavItems.map((item) => (
            <a
              key={item}
              href="#"
              className="nav-link"
              onClick={(event) => event.preventDefault()}
            >
              {item}
            </a>
          ))}
        </nav>

        {user ? (
          <button className="logout-button" onClick={handleLogout}>
            <span className="avatar">{user.username[0].toUpperCase()}</span>
            <span className="logout-text">Log Out</span>
          </button>
        ) : (
          <NavLink to="/login" className="nav-link">
            Log In
          </NavLink>
        )}
      </div>
    </header>
  );
}

export default Navbar;