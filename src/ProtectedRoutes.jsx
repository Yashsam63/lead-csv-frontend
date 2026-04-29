// src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');

  // Agar token nahi hai, toh sidha Login page par redirect kar do
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Agar token hai, toh jo mang raha hai wo dikhao
  return children;
};

export default ProtectedRoute;