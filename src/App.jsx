import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Home from './pages/Home.jsx';
import ChatAI from './pages/ChatAI.jsx';
import RestaurantDetail from './pages/RestaurantDetail.jsx';
import Profile from './pages/Profile.jsx';
import SpinDashboard from './pages/SpinDashboard.jsx';
import { currentUser } from './lib/storage.js';

function Protected({ children }) {
  return currentUser() ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const location = useLocation();
  const showNav = !['/', '/login', '/register'].includes(location.pathname);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      {showNav && <NavBar />}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Protected><Home /></Protected>} />
          <Route path="/chat" element={<Protected><ChatAI /></Protected>} />
          <Route path="/spin" element={<Protected><SpinDashboard /></Protected>} />
          <Route path="/restaurants/:id" element={<Protected><RestaurantDetail /></Protected>} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </div>
      {showNav && (
        <footer className="border-t border-slate-200 bg-white px-4 py-4 text-center text-sm text-slate-500">
          Copyright © 2026 A. All rights reserved.
        </footer>
      )}
    </div>
  );
}
