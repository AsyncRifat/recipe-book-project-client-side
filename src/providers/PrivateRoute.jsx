import React, { useContext } from 'react';
import { AuthContext } from './AuthContext';
import { Navigate } from 'react-router';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="flex items-center justify-center space-x-2 mt-10">
        <div className="w-4 h-4 rounded-full animate-pulse bg-[#D2B48C]"></div>
        <div className="w-4 h-4 rounded-full animate-pulse bg-[#D2B48C]"></div>
        <div className="w-4 h-4 rounded-full animate-pulse bg-[#D2B48C]"></div>
      </div>
    );
  }
  if (!user || !user?.email) {
    return <Navigate to="/authentication/login" />;
  }
  if (user && user.email) {
    return children;
  }
};

export default PrivateRoute;
