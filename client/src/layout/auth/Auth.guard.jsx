import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import LocalStorage from '@utils/localstorage';

const AuthGuard = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = LocalStorage.get('token');

  useEffect(() => {
    // If token exists, redirect to home
    if (token) {
      navigate('/', { replace: true });
      return;
    }

    // If current route is "/auth", redirect to "/auth/login"
    if (location.pathname === '/auth') {
      navigate('/auth/login', { replace: true });
    }
  }, [token, navigate, location.pathname]);

  // Don't render children if token exists (will redirect)
  if (token) {
    return null;
  }

  return <>{children}</>;
};

export default AuthGuard;

