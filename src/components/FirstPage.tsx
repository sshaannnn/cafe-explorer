import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import { ThemeProvider } from '@mui/material';
import { theme } from '../App';

const FirstPage = () => {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography>Cafe Explorer</Typography>
        <Typography sx={{ marginBottom: '1.5rem' }}>
          Find your perfect spot and share your experiences.
        </Typography>
        <Paper
          elevation={3}
          sx={{
            p: 4,
            width: '100%',
            maxWidth: 400,
            borderRadius: '0.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          }}
        >
          <TextField fullWidth label="Email" variant="outlined" />
          <TextField fullWidth label="UserId" variant="outlined" />
          <Button variant="contained" size="large" fullWidth>
            LOGIN
          </Button>
          <Divider>OR</Divider>
          <Button variant="outlined" size="large" fullWidth>
            Continue as Guest
          </Button>
        </Paper>
      </Box>
    </ThemeProvider>
  );
};

export default FirstPage;
