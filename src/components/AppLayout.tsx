import Box from '@mui/material/Box';
import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';

export const AppLayout = () => {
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
        <Outlet />
      </Box>

      <BottomNav />
    </Box>
  );
};
