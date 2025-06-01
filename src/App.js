import React, { useContext, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useMediaQuery, useTheme } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Layout from './components/Layout';
import SimpleLayout from './components/SimpleLayout';
import Login from './components/Login';
import Register from './components/Register';
import Profile from './pages/Profile';
import Journal from './pages/Journal';
import PrivateRoute from './components/PrivateRoute';
import { UserProvider } from './context/UserContext';
import UserContext from './context/UserContext';
import NewJournalEntry from './pages/NewJournalEntry';
import ViewJournalEntry from './pages/ViewJournalEntry';
import PublicJournals from './pages/PublicJournals';
import PublicProfile from './pages/PublicProfile';
import Summary from './pages/Summary';
import Experience from './pages/Experience';
import Qualifications from './pages/Qualifications';
import Certificates from './pages/Certificates';
import Skills from './pages/Skills';
import { getProfile } from './api';

const theme = createTheme({
  palette: {
    primary: {
      main: '#8B4513', // Brown color
    },
    secondary: {
      main: '#A0522D', // SaddleBrown color
    },
  },
  typography: {
    fontFamily: 'Georgia, serif',
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          padding: 0,
          width: '100%',
          height: '100%',
          overflowX: 'hidden',
        },
        '#root': {
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        maxWidthLg: {
          maxWidth: 'none !important',
        }
      }
    },
  },
});

//const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <UserProvider>
        <Router>
          <Routes>
            <Route
              path="/login"
              element={<SimpleLayout><Login /></SimpleLayout>}
            />
            <Route
              path="/register"
              element={<SimpleLayout><Register /></SimpleLayout>}
            />
            <Route
              path="/dashboard/*"
              element={<PrivateRoute element={<DashboardRoutes />} />}
            />
            <Route path="/profile/:profileId" element={<PublicProfile />} />
            <Route
              path="/"
              element={<Layout><Journal /></Layout>}
            />
          </Routes>
        </Router>
      </UserProvider>
    </ThemeProvider>
  );
};

const DashboardRoutes = () => {
  const { user, setProfile } = useContext(UserContext);

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        const profileData = await getProfile(user.userId);
        setProfile(profileData);
      }
    };

    fetchProfile();
  }, [user, setProfile]);

  return (
    <Layout>
      <Routes>
        <Route path="profile" element={<Profile />} />
        <Route path="profile/summary" element={<Summary />} />
        <Route path="profile/experience" element={<Experience />} />
        <Route path="profile/qualifications" element={<Qualifications />} />
        <Route path="profile/certificates" element={<Certificates />} />
        <Route path="profile/skills" element={<Skills />} />
        <Route path="journal/new" element={<NewJournalEntry />} />
        <Route path="journal/:journalId" element={<ViewJournalEntry />} />
        <Route path="journal" element={<Journal />} />
        <Route path="journals" element={<PublicJournals />} />
        <Route path="/" element={<Journal />} />
      </Routes>
    </Layout>
  );
};

export default App;
