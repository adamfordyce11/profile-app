import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getExperience, createExperience, updateExperience, deleteExperience } from '../api';
import { useContext } from 'react';
import UserContext from '../context/UserContext';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, TextField, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Collapse } from '@mui/material';
import { ExpandMore, ExpandLess } from '@mui/icons-material';
import '../components/ProfileSections.css';

const Experience = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [expandedRows, setExpandedRows] = useState({});
  const [currentExperience, setCurrentExperience] = useState({
    experience_id: '',
    company: '',
    position: '',
    start: '',
    end: '',
    description: '',
    notes: ''
  });

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        if (!user || !user.userId) {
          console.error('User not found, redirecting to login');
          navigate('/login'); // Redirect to login if user is not found
          return;
        }
        console.log('Fetching experiences for user:', user.userId);
        const data = await getExperience(user.userId);
        console.log('Fetched experiences:', data);
        if (!data || data.length === 0) {
          console.warn('No experiences found for user:', user.userId);
        }
        setExperiences(data);
      } catch (error) {
        if (error.response && error.response.status === 401) {
          // Handle unauthorized access, e.g., redirect to login
          console.error('Unauthorized access, redirecting to login');
          navigate('/login'); // Redirect to login if unauthorized
        }
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, [user, navigate]);

  const handleClickOpen = (experience = { company: '', position: '', start: '', end: '', description: '', notes: '' }) => {
    setCurrentExperience(experience);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentExperience({
      experience_id: '',
      company: '',
      position: '',
      start: '',
      end: '',
      description: '',
      notes: ''
    });
  };

  const handleSave = async () => {
    try {
      if (currentExperience.experience_id) {
        await updateExperience(
          user.userId,
          currentExperience.experience_id,
          currentExperience.company,
          currentExperience.position,
          currentExperience.start,
          currentExperience.end,
          currentExperience.description,
          currentExperience.notes
        );
      } else {
        await createExperience(
          user.userId,
          currentExperience.company,
          currentExperience.position,
          currentExperience.start,
          currentExperience.end,
          currentExperience.description,
          currentExperience.notes
        );
      }
      handleClose();
      setLoading(true);
      const data = await getExperience(user.userId);
      setExperiences(data);
      setLoading(false);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.error('Unauthorized access, redirecting to login');
        navigate('/login');
      } else {
        console.error('Error saving experience:', error);
      }
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteExperience(user.userId, id);
      setLoading(true);
      const data = await getExperience(user.userId);
      setExperiences(data);
      setLoading(false);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.error('Unauthorized access, redirecting to login');
        navigate('/login');
      } else {
        console.error('Error deleting experience:', error);
      }
      setLoading(false);
    }
  };

  const toggleRow = (rowId) => {
    setExpandedRows((prev) => ({ ...prev, [rowId]: !prev[rowId] }));
  };

  if (loading) return <div>Loading...</div>;

  return (
    <TableContainer component={Paper}>
      <Button variant="contained" color="primary" onClick={() => handleClickOpen()}>
        Add Experience
      </Button>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Company</TableCell>
            <TableCell>Position</TableCell>
            <TableCell>Start</TableCell>
            <TableCell>End</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(experiences || []).map((experience) => (
            <React.Fragment key={experience.experience_id}>
              <TableRow>
                <TableCell>{experience.company}</TableCell>
                <TableCell>{experience.position}</TableCell>
                <TableCell>{experience.start}</TableCell>
                <TableCell>{experience.end}</TableCell>
                <TableCell>
                  <Button variant="contained" color="primary" onClick={() => handleClickOpen(experience)}>
                    Edit
                  </Button>
                  <Button variant="contained" color="secondary" onClick={() => handleDelete(experience.experience_id)}>
                    Delete
                  </Button>
                  <IconButton onClick={() => toggleRow(experience.experience_id)}>
                    {expandedRows[experience.experience_id] ? <ExpandLess /> : <ExpandMore />}
                  </IconButton>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
                  <Collapse in={expandedRows[experience.experience_id]} timeout="auto" unmountOnExit>
                    <div style={{ margin: 10 }}>
                      <TextField
                        label="Description"
                        fullWidth
                        multiline
                        rows={4}
                        margin="normal"
                        value={experience.description}
                        variant="outlined"
                        slotProps={{
                          input: { readOnly: true },
                        }}
                      />
                    </div>
                  </Collapse>
                </TableCell>
              </TableRow>
            </React.Fragment>
          ))}
        </TableBody>
      </Table>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{currentExperience.experience_id ? 'Edit Experience' : 'Add Experience'}</DialogTitle>
        <DialogContent>
          <TextField
            label="Company"
            fullWidth
            margin="normal"
            value={currentExperience.company}
            onChange={(e) => setCurrentExperience({ ...currentExperience, company: e.target.value })}
          />
          <TextField
            label="Position"
            fullWidth
            margin="normal"
            value={currentExperience.position}
            onChange={(e) => setCurrentExperience({ ...currentExperience, position: e.target.value })}
          />
          <TextField
            label="Start Date"
            type="date"
            fullWidth
            margin="normal"
            slotProps={{
              inputLabel: { shrink: true },
            }}
            value={currentExperience.start}
            onChange={(e) => setCurrentExperience({ ...currentExperience, start: e.target.value })}
          />
          <TextField
            label="End Date"
            type="date"
            fullWidth
            margin="normal"
            slotProps={{
              inputLabel: { shrink: true },
            }}
            value={currentExperience.end}
            onChange={(e) => setCurrentExperience({ ...currentExperience, end: e.target.value })}
          />
          <TextField
            label="Description"
            fullWidth
            multiline
            rows={4}
            margin="normal"
            value={currentExperience.description}
            onChange={(e) => setCurrentExperience({ ...currentExperience, description: e.target.value })}
          />
          <TextField
            label="Notes"
            fullWidth
            multiline
            rows={4}
            margin="normal"
            value={currentExperience.notes}
            onChange={(e) => setCurrentExperience({ ...currentExperience, notes: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleSave} color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </TableContainer>
  );
};

export default Experience;
