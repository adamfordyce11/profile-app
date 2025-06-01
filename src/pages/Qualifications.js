// frontend/src/pages/Qualifications.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getQualifications, createQualification, updateQualification, deleteQualification } from '../api';
import { useContext } from 'react';
import UserContext from '../context/UserContext';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, TextField, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Collapse } from '@mui/material';
import { ExpandMore, ExpandLess } from '@mui/icons-material';
import '../components/ProfileSections.css';

const Qualifications = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [qualifications, setQualifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [expandedRows, setExpandedRows] = useState({});
  const [currentQualification, setCurrentQualification] = useState({
    qualification_id: '',
    title: '',
    institution: '',
    start: '',
    end: '',
    description: ''
  });

  useEffect(() => {
    const fetchQualifications = async () => {
      try {
        const data = await getQualifications(user.userId);
        setQualifications(data);
      } catch (error) {
        if (error.response && error.response.status === 401) {
          console.error('Unauthorized access, redirecting to login');
          navigate('/login');
        } else {
          console.error('Error fetching qualifications:', error);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchQualifications();
  }, [user, navigate]);

  const handleClickOpen = (qualification = { title: '', institution: '', start: '', end: '', description: '' }) => {
    setCurrentQualification(qualification);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentQualification({
      qualification_id: '',
      title: '',
      institution: '',
      start: '',
      end: '',
      description: ''
    });
  };

  const handleSave = async () => {
    try {
      if (currentQualification.qualification_id) {
        await updateQualification(
          user.userId,
          currentQualification.qualification_id,
          currentQualification.title,
          currentQualification.institution,
          currentQualification.start,
          currentQualification.end,
          currentQualification.description
        );
      } else {
        await createQualification(
          user.userId,
          currentQualification.title,
          currentQualification.institution,
          currentQualification.start,
          currentQualification.end,
          currentQualification.description
        );
      }
      handleClose();
      setLoading(true);
      const data = await getQualifications(user.userId);
      setQualifications(data);
      setLoading(false);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.error('Error saving qualification:', error);
        navigate('/login');
      } else {
        console.error('Error saving qualification:', error);
      }
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteQualification(user.userId, id);
      setLoading(true);
      const data = await getQualifications(user.userId);
      setQualifications(data);
      setLoading(false);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.error('Error deleting qualification:', error);
        navigate('/login');
      } else {
        console.error('Error deleting qualification:', error);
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
        Add Qualification
      </Button>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Institution</TableCell>
            <TableCell>Start</TableCell>
            <TableCell>End</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(qualifications || []).map((qualification) => (
            <React.Fragment key={qualification.qualification_id}>
              <TableRow>
                <TableCell>{qualification.title}</TableCell>
                <TableCell>{qualification.institution}</TableCell>
                <TableCell>{qualification.start}</TableCell>
                <TableCell>{qualification.end}</TableCell>
                <TableCell>
                  <Button variant="contained" color="primary" onClick={() => handleClickOpen(qualification)}>
                    Edit
                  </Button>
                  <Button variant="contained" color="secondary" onClick={() => handleDelete(qualification.qualification_id)}>
                    Delete
                  </Button>
                  <IconButton onClick={() => toggleRow(qualification.qualification_id)}>
                    {expandedRows[qualification.qualification_id] ? <ExpandLess /> : <ExpandMore />}
                  </IconButton>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
                  <Collapse in={expandedRows[qualification.qualification_id]} timeout="auto" unmountOnExit>
                    <div style={{ margin: 10 }}>
                      <TextField
                        label="Description"
                        fullWidth
                        multiline
                        rows={4}
                        margin="normal"
                        value={qualification.description}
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
        <DialogTitle>{currentQualification.qualification_id ? 'Edit Qualification' : 'Add Qualification'}</DialogTitle>
        <DialogContent>
          <TextField
            label="Title"
            fullWidth
            margin="normal"
            value={currentQualification.title}
            onChange={(e) => setCurrentQualification({ ...currentQualification, title: e.target.value })}
          />
          <TextField
            label="Institution"
            fullWidth
            margin="normal"
            value={currentQualification.institution}
            onChange={(e) => setCurrentQualification({ ...currentQualification, institution: e.target.value })}
          />
          <TextField
            label="Start Date"
            type="date"
            fullWidth
            margin="normal"
            slotProps={{
              inputLabel: { shrink: true },
            }}
            value={currentQualification.start}
            onChange={(e) => setCurrentQualification({ ...currentQualification, start: e.target.value })}
          />
          <TextField
            label="End Date"
            type="date"
            fullWidth
            margin="normal"
            slotProps={{
              inputLabel: { shrink: true },
            }}
            value={currentQualification.end}
            onChange={(e) => setCurrentQualification({ ...currentQualification, end: e.target.value })}
          />
          <TextField
            label="Description"
            fullWidth
            multiline
            rows={4}
            margin="normal"
            value={currentQualification.description}
            onChange={(e) => setCurrentQualification({ ...currentQualification, description: e.target.value })}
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

export default Qualifications;
