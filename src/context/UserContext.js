import React, { createContext, useState, useEffect } from 'react';
import { getProfile } from '../api';
import { getUserIdFromToken } from '../jwtUtils';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const token = window.localStorage.getItem('token');
    if (token) {
      const userId = getUserIdFromToken(token);
      setUser({ token, userId });
      fetchUserProfile(userId);
    }
  }, []);

  const fetchUserProfile = async (userId) => {
    try {
      const profileData = await getProfile(userId);
      setProfile(profileData);
    } catch (err) {
      console.error('Failed to fetch profile:', err);
      window.localStorage.removeItem('token');
      setUser(null);
    }
  };

  return (
    <UserContext.Provider value={{ user, setUser, profile, setProfile, fetchUserProfile }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;
