import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Card, CardContent, CardActions, Button, Grid2 } from '@mui/material';
import UserContext from '../context/UserContext';
import { getUserJournals } from '../api';
import './Journal.css';

const Journal = () => {
  const { user } = useContext(UserContext);
  const [journals, setJournals] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.userId) {
      const fetchJournals = async () => {
        try {
          const data = await getUserJournals(user.userId);
          setJournals(data);
        } catch (err) {
          if (err.response && err.response.status === 401) {
            console.error('Unauthorized access, redirecting to login');
            navigate('/login');
          } else {
            console.error('Failed to fetch journals:', err);
          }
        }
      };
      fetchJournals();
    } else {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleViewEntry = (journalId) => {
    navigate(`/dashboard/journal/${journalId}`);
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Journal Entries
      </Typography>
      <Grid2 container spacing={3}>
        {(journals || []).map((journal) => {
          const latestEntry = journal.entries[journal.entries.length - 1];
          return (
            <Grid2 item xs={12} sm={6} md={4} key={journal.journalID}>
              <Card className="journal-card">
                <CardContent>
                  <Typography variant="h5" component="div">
                    {latestEntry.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {new Date(journal.updatedAt).toLocaleDateString()}
                  </Typography>
                  <Typography variant="body1" component="p" className="journal-card-content" dangerouslySetInnerHTML={{ __html: latestEntry.content }} />
                </CardContent>
                <CardActions>
                  <Button size="small" onClick={() => handleViewEntry(journal.journalID)}>
                    View Entry
                  </Button>
                </CardActions>
              </Card>
            </Grid2>
          );
        })}
      </Grid2>
    </Container>
  );
};

export default Journal;
