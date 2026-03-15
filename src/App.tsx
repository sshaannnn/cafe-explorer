import Box from '@mui/material/Box';
import './App.css';
import { MyReviews } from './components/MyReviews';
import { createTheme } from '@mui/material/styles';
import FirstPage from './components/FirstPage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import CafeDetails from './components/CafeDetails';
import SearchViews from './components/SearchViews';
import { SettingViews } from './components/SettingViews';
import { AppLayout } from './components/AppLayout';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#5B778E',
    },
  },
});

function App() {
  return (
    <BrowserRouter>
      <Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '98vh',
          }}
        >
          <Routes>
            <Route path="/" element={<FirstPage />} />

            <Route element={<AppLayout />}>
              <Route path="/cafeDetails" element={<CafeDetails />} />
              <Route path="/myReviews" element={<MyReviews />} />
              <Route path="/search" element={<SearchViews />} />
              <Route path="/setting" element={<SettingViews />} />
            </Route>
          </Routes>
        </Box>
      </Box>
    </BrowserRouter>
  );
}

export default App;
