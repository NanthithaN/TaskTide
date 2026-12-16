import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router';

export function ProtectedRoute() {
  const navigate = useNavigate();
  const hasToken = false; // temporary placeholder until Step 2

  useEffect(() => {
    if (!hasToken) {
      navigate('/login', { replace: true });
    }
  }, [hasToken, navigate]);

  return <Outlet />;
}
