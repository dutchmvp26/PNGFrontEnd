import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import CreateRoom from './pages/CreateRoom';
import Room from './pages/Room';
import EditRoom from './pages/EditRoom';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <>
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/rooms/new" element={<CreateRoom />} />
            <Route path="/rooms/:roomCode" element={<Room />} />
            <Route path="/rooms/:roomCode/edit" element={<EditRoom />} />
          </Route>
        </Routes>
      </main>
    </>
  );
}

export default App;