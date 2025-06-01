// frontend/src/pages/Certifications.js

import React, { useEffect, useState } from 'react';
import { getCertificates, createCertificate, updateCertificate, deleteCertificate } from '../api';
import { useContext } from 'react';
import UserContext from '../context/UserContext';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, TextField, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Collapse } from '@mui/material';
import { ExpandMore, ExpandLess } from '@mui/icons-material';
import '../components/ProfileSections.css';
import { useNavigate } from 'react-router-dom';

const Certifications = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [expandedRows, setExpandedRows] = useState({});
  const [currentCertificate, setCurrentCertificate] = useState({
    certificate_id: '',
    title: '',
    institution: '',
    start: '',
    end: '',
    description: ''
  });

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const data = await getCertificates(user.userId);
        setCertificates(data);
      } catch (error) {
        if (error.response && error.response.status === 401) {
          console.error('Unauthorized access, redirecting to login');
          navigate('/login');
        } else {
          console.error('Error fetching certificates:', error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, [user, navigate]);

  const handleClickOpen = (certificate = { title: '', institution: '', start: '', end: '', description: '' }) => {
    setCurrentCertificate(certificate);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentCertificate({
      certificate_id: '',
      title: '',
      institution: '',
      start: '',
      end: '',
      description: ''
    });
  };

  const handleSave = async () => {
    try {
      if (currentCertificate.certificate_id) {
        await updateCertificate(
          user.userId,
          currentCertificate.certificate_id,
          currentCertificate.title,
          currentCertificate.institution,
          currentCertificate.start,
          currentCertificate.end,
          currentCertificate.description
        );
      } else {
        await createCertificate(
          user.userId,
          currentCertificate.title,
          currentCertificate.institution,
          currentCertificate.start,
          currentCertificate.end,
          currentCertificate.description
        );
      }
      handleClose();
      setLoading(true);
      const data = await getCertificates(user.userId);
      setCertificates(data);
      setLoading(false);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.error('Unauthorized access, redirecting to login');
        navigate('/login');
      } else {
        console.error('Error saving certificate:', error);
      }
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteCertificate(user.userId, id);
      setLoading(true);
      const data = await getCertificates(user.userId);
      setCertificates(data);
      setLoading(false);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.error('Unauthorized access, redirecting to login');
        navigate('/login');
      } else {
        console.error('Error deleting certificate:', error);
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
        Add Certificate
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
          {(certificates || []).map((certificate) => (
            <React.Fragment key={certificate.certificate_id}>
              <TableRow>
                <TableCell>{certificate.title}</TableCell>
                <TableCell>{certificate.institution}</TableCell>
                <TableCell>{certificate.start}</TableCell>
                <TableCell>{certificate.end}</TableCell>
                <TableCell>
                  <Button variant="contained" color="primary" onClick={() => handleClickOpen(certificate)}>
                    Edit
                  </Button>
                  <Button variant="contained" color="secondary" onClick={() => handleDelete(certificate.certificate_id)}>
                    Delete
                  </Button>
                  <IconButton onClick={() => toggleRow(certificate.certificate_id)}>
                    {expandedRows[certificate.certificate_id] ? <ExpandLess /> : <ExpandMore />}
                  </IconButton>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
                  <Collapse in={expandedRows[certificate.certificate_id]} timeout="auto" unmountOnExit>
                    <div style={{ margin: 10 }}>
                      <TextField
                        label="Description"
                        fullWidth
                        multiline
                        rows={4}
                        margin="normal"
                        value={certificate.description}
                        variant="outlined"
                        slotProps={{
                          input: {
                            readOnly: true,
                          },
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
        <DialogTitle>{currentCertificate.certificate_id ? 'Edit Certificate' : 'Add Certificate'}</DialogTitle>
        <DialogContent>
          <TextField
            label="Title"
            fullWidth
            margin="normal"
            value={currentCertificate.title}
            onChange={(e) => setCurrentCertificate({ ...currentCertificate, title: e.target.value })}
          />
          <TextField
            label="Institution"
            fullWidth
            margin="normal"
            value={currentCertificate.institution}
            onChange={(e) => setCurrentCertificate({ ...currentCertificate, institution: e.target.value })}
          />
          <TextField
            label="Start Date"
            type="date"
            fullWidth
            margin="normal"
            slotProps={{
              inputLabel: { shrink: true },
            }}
            value={currentCertificate.start}
            onChange={(e) => setCurrentCertificate({ ...currentCertificate, start: e.target.value })}
          />
          <TextField
            label="End Date"
            type="date"
            fullWidth
            margin="normal"
            slotProps={{
              inputLabel: { shrink: true },
            }}
            value={currentCertificate.end}
            onChange={(e) => setCurrentCertificate({ ...currentCertificate, end: e.target.value })}
          />
          <TextField
            label="Description"
            fullWidth
            multiline
            rows={4}
            margin="normal"
            value={currentCertificate.description}
            onChange={(e) => setCurrentCertificate({ ...currentCertificate, description: e.target.value })}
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

export default Certifications;
