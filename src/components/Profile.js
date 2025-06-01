// frontend/src/components/Profile.js

import React, { useEffect, useState, useContext } from 'react';
import { getProfile, updateProfile } from '../api';
import UserContext from '../context/UserContext';

const Profile = () => {
  const { user } = useContext(UserContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profileData = await getProfile(user.userId);
        setProfile(profileData);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user.userId]);

  const handleUpdateProfile = async (updatedProfile) => {
    try {
      const updatedData = await updateProfile(user.userId, updatedProfile);
      setProfile(updatedData);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const handleEdit = () => setEditing(true);
  const handleSave = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedProfile = Object.fromEntries(formData.entries());
    handleUpdateProfile(updatedProfile);
  };

  return (
    <div>
      <h1>Profile</h1>
      {editing ? (
        <form onSubmit={handleSave}>
          <div>
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" name="name" defaultValue={profile.name} required />
          </div>
          <div>
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" defaultValue={profile.email} required />
          </div>
          {/* Add other fields as needed */}
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditing(false)}>Cancel</button>
        </form>
      ) : (
        <div>
          <p>Name: {profile.name}</p>
          <p>Email: {profile.email}</p>
          {/* Display other profile information */}
          <button onClick={handleEdit}>Edit Profile</button>
        </div>
      )}
    </div>
  );
};

export default Profile;
