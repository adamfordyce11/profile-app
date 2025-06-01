import React, { useState, useContext } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import 'react-quill/dist/quill.snow.css'; // Import Quill styles
import ReactQuill from 'react-quill';
import UserContext from '../context/UserContext';
import { createJournalEntry } from '../api';
import './NewJournalEntry.css'; // Import your custom CSS for additional styling
import { useNavigate } from 'react-router-dom';

const NewJournalEntry = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [attachments, setAttachments] = useState([]);

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    setAttachments(files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Upload files if necessary and get URLs
    const uploadedAttachments = attachments.map(file => {
      // Upload file and return its URL or ID
      return file.name; // Replace with actual upload logic
    });

    const entry = {
      title,
      content,
      attachments: uploadedAttachments
    };

    try {
      const response = await createJournalEntry(entry);
      console.log('Journal entry created:', response);
      // Optionally redirect or clear form here
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.error('Unauthorized access, redirecting to login');
        navigate('/login');
      } else {
        console.error('Error creating journal entry:', error);
      }
    }
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        New Journal Entry
      </Typography>
      <Box component="form" noValidate autoComplete="off" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Title"
          variant="outlined"
          margin="normal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <ReactQuill
          value={content}
          onChange={setContent}
          modules={{
            toolbar: [
              [{ 'header': '1'}, {'header': '2'}, { 'font': [] }],
              [{size: []}],
              ['bold', 'italic', 'underline', 'strike', 'blockquote'],
              [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
              ['link', 'image'],
              ['clean']
            ],
          }}
          formats={[
            'header', 'font', 'size',
            'bold', 'italic', 'underline', 'strike', 'blockquote',
            'list', 'bullet', 'indent',
            'link', 'image'
          ]}
          placeholder="Write your journal entry here..."
        />
        <Button
          variant="contained"
          component="label"
          margin="normal"
          style={{ marginTop: '16px', marginRight: '16px' }}
        >
          Upload Files
          <input
            type="file"
            hidden
            multiple
            onChange={handleFileChange}
          />
        </Button>
        <Button
          variant="contained"
          color="primary"
          style={{ marginTop: '16px' }}
          type="submit"
        >
          Submit
        </Button>
      </Box>
    </Container>
  );
};

export default NewJournalEntry;
