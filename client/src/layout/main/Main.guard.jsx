import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LocalStorage from '@utils/localstorage';

const MainGuard = ({ children }) => {
  const navigate = useNavigate();
  const token = LocalStorage.get('token');

  useEffect(() => {
    // If token doesn't exist, redirect to login
    if (!token) {
      navigate('/auth/login', { replace: true });
    }
  }, [token, navigate]);

  // Don't render children if no token (will redirect)
  if (!token) {
    return null;
  }

  return <>{children}</>;
};

export default MainGuard;

