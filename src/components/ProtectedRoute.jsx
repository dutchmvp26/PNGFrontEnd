import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';

function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p className="room-loading">Loading...</p>;
  }

  if (!user) {
    // not logged in: go to /login, and remember where the user wanted to go
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />; // logged in: show the requested page
}

export default ProtectedRoute;