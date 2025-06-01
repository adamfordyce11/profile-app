import React, { useContext, useEffect, useState } from 'react';
import { getProfile, updateProfile, updateImage } from '../api';
import UserContext from '../context/UserContext';
import { TextField, Button, Box, Typography, Avatar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import '../components/ProfileSections.css';

const Summary = () => {
  const { user } = useContext(UserContext);
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [imageUploading, setImageUploading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile(user.userId);
        setProfile(data);
      } catch (error) {
        if (error.response && error.response.status === 401) {
          console.error('Unauthorized access, redirecting to login');
          navigate('/login');
        } else {
          console.error('Error fetching profile:', error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user, navigate]);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageUploading(true);
    try {
      const data = await updateImage(user.userId, file);
      setProfile((prev) => ({ ...prev, profile_img: data.profile_img }));
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.error('Unauthorized access, redirecting to login');
        navigate('/login');
      } else {
        console.error('Error updating profile image:', error);
      }
    } finally {
      setImageUploading(false);
    }
  };

  const handleUpdate = async () => {
    setLoading(true);
    try {
      await updateProfile(user.userId, profile);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.error('Unauthorized access, redirecting to login');
        navigate('/login');
      } else {
        console.error('Error updating profile:', error);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <Box sx={{ maxWidth: '600px', margin: 'auto' }}>
      <Typography variant="h5">Profile Summary</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Avatar
          src={profile.profile_img}
          alt={profile.name}
          sx={{ width: 80, height: 80, mr: 2 }}
        />
        <Button
          variant="contained"
          component="label"
          disabled={imageUploading}
        >
          {imageUploading ? 'Uploading...' : 'Upload Photo'}
          <input
            type="file"
            accept="image/*"
            value={profile.profile_img || ''}
            onChange={handleImageChange}
            hidden
          />
        </Button>
      </Box>
      <TextField
        label="Full Name"
        fullWidth
        margin="normal"
        value={profile.name || ''}
        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
      />
      <TextField
        label="Email"
        fullWidth
        margin="normal"
        value={profile.email || ''}
        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
      />
      <TextField
        label="Phone Number"
        fullWidth
        margin="normal"
        value={profile.number || ''}
        onChange={(e) => setProfile({ ...profile, number: e.target.value })}
      />
      <TextField
        label="Domain"
        fullWidth
        margin="normal"
        value={profile.domain || ''}
        onChange={(e) => setProfile({ ...profile, domain: e.target.value })}
      />
      <TextField
        label="Bio"
        fullWidth
        multiline
        rows={4}
        margin="normal"
        value={profile.bio || ''}
        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
      />
      <TextField
        label="Interests"
        fullWidth
        multiline
        rows={4}
        margin="normal"
        value={profile.interests || ''}
        onChange={(e) => setProfile({ ...profile, interests: e.target.value })}
      />
      <Button variant="contained" color="primary" onClick={handleUpdate} sx={{ mt: 2 }}>
        Update Profile
      </Button>
    </Box>
  );
};

export default Summary;
