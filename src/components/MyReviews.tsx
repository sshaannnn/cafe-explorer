import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { ThemeProvider } from '@mui/material';
import { theme } from '../App';

export const MyReviews = () => {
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
        <StarBorderIcon sx={{ fontSize: '3.75rem' }}></StarBorderIcon>
        <Typography sx={{ fontSize: '1.25rem', marginTop: '0.85rem' }}>
          Guest Mode
        </Typography>
        <Typography sx={{ fontSize: '1rem', marginTop: '0.3125rem' }}>
          Please login to see and write reviews.
        </Typography>
        <Button
          variant="contained"
          size="large"
          sx={{
            marginTop: '1rem',
            padding: '0.65rem',
          }}
        >
          LOGIN NOW
        </Button>
      </Box>
    </ThemeProvider>
  );
};
