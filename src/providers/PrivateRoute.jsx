import React, { useContext } from 'react';
import { AuthContext } from './AuthContext';
import { Navigate } from 'react-router';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <p>LOADING....</p>;
  }
  if (!user || !user?.email) {
    return <Navigate to="/authentication/login" />;
  }
  if (user && user.email) {
    return children;
  }
};

export default PrivateRoute;
