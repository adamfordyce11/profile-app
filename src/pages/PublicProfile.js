import React, { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { Container, Typography, Avatar, Box, Paper, List, ListItem, Button } from '@mui/material';
import {
  getProfile,
  getQualifications,
  getCertificates,
  getExperience,
  getSkills,
  getUserJournals,
  isAuthenticated,
} from '../api';
import './PublicProfile.css';

const PublicProfile = () => {
  const { profileId } = useParams();
  const [profile, setProfile] = useState(null);
  const [qualifications, setQualifications] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [experience, setExperience] = useState([]);
  const [skills, setSkills] = useState([]);
  const [journal, setJournal] = useState([]);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileData = await getProfile(profileId);
        setProfile(profileData);

        const qualificationsData = await getQualifications(profileId);
        setQualifications(qualificationsData);

        const certificatesData = await getCertificates(profileId);
        setCertificates(certificatesData);

        const experienceData = await getExperience(profileId);
        setExperience(experienceData);

        const skillsData = await getSkills(profileId);
        setSkills(skillsData);

        const journalData = await getUserJournals(profileId);
        setJournal(journalData);
      } catch (error) {
        console.error('Error fetching profile data:', error);
      }
    };

    fetchData();
  }, [profileId]);

  useEffect(() => {
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  const isLoggedIn = isAuthenticated();
  const buttonText = isLoggedIn ? 'DASHBOARD' : 'LOGIN';
  const buttonLink = isLoggedIn ? '/dashboard' : '/login';

  if (!profile) {
    return <div>Loading...</div>;
  }

  return (
    <div className="public-profile">
      <Box className="sidebar">
        <Box className="profile-header">
          <Avatar src={profile.profilePicture} className="profile-picture" />
          <Typography variant="h6">{profile.name}</Typography>
          <Typography variant="body2">{profile.email}</Typography>
          <Typography variant="body2">{profile.contactNumber}</Typography>
        </Box>
        <List component="nav">
          {['bio', 'experience', 'qualifications', 'skills', 'certificates', 'journal'].map((section) => (
            <ListItem key={section} button component="a" href={`#${section}`}>
              <Typography className={activeSection === section ? 'active' : ''}>{section.charAt(0).toUpperCase() + section.slice(1)}</Typography>
            </ListItem>
          ))}
        </List>
        <Box className="bottom-button">
          <Button variant="contained" color="primary" component={Link} to={buttonLink} fullWidth>
            {buttonText}
          </Button>
        </Box>
      </Box>
      <Container className="profile-content">
        <Paper className="section" id="bio">
          <Typography variant="h5">Bio</Typography>
          <hr />
          <Typography variant="body1">{profile.bio}</Typography>
        </Paper>
        <Paper className="section" id="experience">
          <Typography variant="h5">Experience</Typography>
          <hr />
          {(experience || []).map((exp) => (
            <Box key={exp.experience_id}>
              <Typography variant="h6">{exp.company}</Typography>
              <Typography variant="body1">{exp.position}</Typography>
              <Typography variant="body2">{exp.start} - {exp.End}</Typography>
              <Typography variant="body2">{exp.description}</Typography>
            </Box>
          ))}
        </Paper>
        <Paper className="section" id="qualifications">
          <Typography variant="h5">Qualifications</Typography>
          <hr />
          {qualifications.map((qual) => (
            <Box key={qual.qualification_id}>
              <Typography variant="h6">{qual.title}</Typography>
              <Typography variant="body1">{qual.institution}</Typography>
              <Typography variant="body2">{qual.start} - {qual.end}</Typography>
              <Typography variant="body2">{qual.description}</Typography>
            </Box>
          ))}
        </Paper>
        <Paper className="section" id="skills">
          <Typography variant="h5">Skills</Typography>
          <hr />
          {skills.map((skill) => (
            <Typography key={skill.skill_id} variant="body1">{skill.name} - {skill.proficiency_level}</Typography>
          ))}
        </Paper>
        <Paper className="section" id="certificates">
          <Typography variant="h5">Certificates</Typography>
          <hr />
          {certificates.map((cert) => (
            <Box key={cert.certificate_id}>
              <Typography variant="h6">{cert.title}</Typography>
              <Typography variant="body1">{cert.institution}</Typography>
              <Typography variant="body2">{cert.start} - {cert.end}</Typography>
              <Typography variant="body2">{cert.description}</Typography>
            </Box>
          ))}
        </Paper>
        <Paper className="section" id="journal">
          <Typography variant="h5">Journal</Typography>
          <hr />
          {journal.map((entry) => (
            <Box key={entry.journalID}>
              <Typography variant="h6">{entry.entries[0].title}</Typography>
              <Typography variant="body2" dangerouslySetInnerHTML={{ __html: entry.entries[0].content }} />
              <Button className="read-more-button" component={Link} to={`/journal/${entry.journalID}`}>Read More</Button>
            </Box>
          ))}
        </Paper>
      </Container>
    </div>
  );
};

export default PublicProfile;
