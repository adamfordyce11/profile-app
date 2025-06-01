import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Container, Typography, Breadcrumbs } from '@mui/material';
import UserContext from '../context/UserContext';
import { getJournal } from '../api';
import './ViewJournalEntry.css';

const ViewJournalEntry = () => {
  const { journalId } = useParams();
  const { user } = useContext(UserContext);
  const [journalEntry, setJournalEntry] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJournalEntry = async () => {
      try {
        const entry = await getJournal(journalId);
        setJournalEntry(entry);
      } catch (err) {
        if (err.response && err.response.status === 401) {
          console.error('Unauthorized access, redirecting to login');
          navigate('/login');
        } else {
          console.error('Error fetching journal entry:', err);
          setError(err.message);
        }
      }
    };

    if (journalId) {
      fetchJournalEntry();
    } else {
      setError("Unable to fetchJournalEntry");
    }
  }, [journalId, navigate]);

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!journalEntry) {
    return <div>Loading...</div>;
  }

  const entries = Array.isArray(journalEntry?.entries) ? journalEntry.entries : [];
  const latestEntry = entries.length > 0 ? entries[0] : null;

  if (!latestEntry) {
    return <div>No journal entries found.</div>;
  }

  return (
    <Container className="container">
      <Breadcrumbs className="breadcrumbs" aria-label="breadcrumb">
        <Link to="/dashboard/journal">Journal Entries</Link>
        <Typography color="textPrimary">{latestEntry.title}</Typography>
      </Breadcrumbs>
      <Typography className="typography-h4" variant="h4" gutterBottom>
        {latestEntry.title}
      </Typography>
      <Typography className="typography-body2" variant="body2" color="textSecondary">
        {new Date(journalEntry.updatedAt).toLocaleDateString()}
      </Typography>
      <Typography className="typography-body1" variant="body1" component="div" dangerouslySetInnerHTML={{ __html: latestEntry.content }} />
    </Container>
  );
};

export default ViewJournalEntry;
