import Box from '@mui/material/Box';
import './App.css';
import { MyReviews } from './components/MyReviews';
import { createTheme } from '@mui/material/styles';
import FirstPage from './components/FirstPage';
import { Bottom } from './components/Bottom';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#5B778E',
    },
  },
});

function App() {
  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '98vh',
        }}
      >
        <MyReviews />
      </Box>
      <Bottom />
    </Box>
  );
}

export default App;
