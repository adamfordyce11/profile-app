import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSkills, createSkill, updateSkill, deleteSkill } from '../api';
import UserContext from '../context/UserContext';
import { Table, TextField, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Button, Collapse } from '@mui/material';
import { Edit, Delete, ExpandMore, ExpandLess } from '@mui/icons-material';
import ReusableDialogForm from '../components/ReusableDialogForm';
import '../components/ProfileSections.css';

const Skills = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [skills, setSkills] = useState([]);
  const [open, setOpen] = useState(false);
  const [expandedRows, setExpandedRows] = useState({});
  const [currentSkill, setCurrentSkill] = useState({
    skill_id: null,
    name: '',
    started_at: '',
    last_used: '',
    proficiency_level: '',
    description: ''
  });

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const data = await getSkills(user.userId);
        setSkills(data);
      } catch (error) {
        if (error.response && error.response.status === 401) {
          console.error('Unauthorized access, redirecting to login');
          navigate('/login'); // Redirect to login if unauthorized
        } else {
          console.error('Error fetching skills:', error);
        }
      }
    };
    fetchSkills();
  }, [user.userId, navigate]);

  const handleOpen = (skill = null) => {
    if (skill) {
      setCurrentSkill(skill);
    } else {
      setCurrentSkill({
        skill_id: null,
        name: '',
        started_at: '',
        last_used: '',
        proficiency_level: '',
        description: ''
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentSkill({
      skill_id: null,
      name: '',
      started_at: '',
      last_used: '',
      proficiency_level: '',
      description: ''
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentSkill((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      if (currentSkill.skill_id) {
        await updateSkill(user.userId, currentSkill.skill_id, currentSkill);
      } else {
        // Remove skill_id before sending to API
        const { skill_id, ...skillData } = currentSkill;
        await createSkill(user.userId, skillData);
      }
      const data = await getSkills(user.userId);
      setSkills(data);
      handleClose();
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.error('Unauthorized access, redirecting to login');
        navigate('/login');
      } else {
        console.error('Error saving skill:', error);
      }
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteSkill(user.userId, id);
      const data = await getSkills(user.userId);
      setSkills(data);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.error('Unauthorized access, redirecting to login');
        navigate('/login');
      } else {
        console.error('Error deleting skill:', error);
      }
    }
  };

  const toggleRow = (rowId) => {
    setExpandedRows((prev) => ({ ...prev, [rowId]: !prev[rowId] }));
  };

  const skillFields = [
    { name: 'name', label: 'Name', autoFocus: true },
    { name: 'proficiency_level', label: 'Proficiency Level' },
    { name: 'started_at', label: 'Started At', type: 'date', slotProps: { inputLabel: { shrink: true } } },
    { name: 'last_used', label: 'Last Used', type: 'date', slotProps: { inputLabel: { shrink: true } } },
    { name: 'description', label: 'Description', multiline: true, rows: 4 }
  ];

  return (
    <div>
      <Button variant="contained" color="primary" onClick={() => handleOpen()}>Add Skill</Button>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Proficiency Level</TableCell>
              <TableCell>Started At</TableCell>
              <TableCell>Last Used</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(skills || []).map((skill) => (
              <React.Fragment key={skill.skill_id}>
                <TableRow>
                  <TableCell>{skill.name}</TableCell>
                  <TableCell>{skill.proficiency_level}</TableCell>
                  <TableCell>{skill.started_at}</TableCell>
                  <TableCell>{skill.last_used}</TableCell>
                  <TableCell>
                    <IconButton onClick={() => handleOpen(skill)}>
                      <Edit />
                    </IconButton>
                    <IconButton onClick={() => handleDelete(skill.skill_id)}>
                      <Delete />
                    </IconButton>
                    <IconButton onClick={() => toggleRow(skill.skill_id)}>
                      {expandedRows[skill.skill_id] ? <ExpandLess /> : <ExpandMore />}
                    </IconButton>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={5}>
                    <Collapse in={expandedRows[skill.skill_id]} timeout="auto" unmountOnExit>
                      <div style={{ margin: 10 }}>
                        <TextField
                          label="Description"
                          fullWidth
                          multiline
                          rows={4}
                          margin="normal"
                          value={skill.description}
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
      </TableContainer>
      <ReusableDialogForm
        open={open}
        title={currentSkill.skill_id ? 'Edit Skill' : 'Add Skill'}
        fields={skillFields}
        values={currentSkill}
        onChange={handleChange}
        onClose={handleClose}
        onSubmit={handleSubmit}
        submitLabel={currentSkill.skill_id ? 'Update' : 'Add'}
      />
    </div>
  );
};

export default Skills;
