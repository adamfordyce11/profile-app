import React, { useContext, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import UserContext from '../context/UserContext';
import { getUserIdFromToken } from '../jwtUtils';

const PrivateRoute = ({ element }) => {
  const { user, setUser, fetchUserProfile } = useContext(UserContext);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const token = window.localStorage.getItem('token');
    if (token && !user) {
      const userId = getUserIdFromToken(token);
      setUser({ token, userId });
      fetchUserProfile(userId, token).then(() => setIsChecking(false));
    } else {
      setIsChecking(false);
    }
  }, [user, setUser, fetchUserProfile]);

  if (isChecking) {
    return <div>Loading...</div>;
  }

  return user ? element : <Navigate to="/login" />;
};

export default PrivateRoute;
