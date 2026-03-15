import { ThemeProvider } from '@mui/material';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import SettingsIcon from '@mui/icons-material/Settings';
import HomeIcon from '@mui/icons-material/Home';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import SearchIcon from '@mui/icons-material/Search';
import { theme } from '../App';
import React from 'react';

export const Bottom = () => {
  const [value, setValue] = React.useState('recents');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <ThemeProvider theme={theme}>
      <BottomNavigation
        value={value}
        onChange={handleChange}
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          backgroundColor: '#FFFFFF',
          boxShadow: value !== 'home' ? '0 -2px 8px rgba(0,0,0,0.08)' : '',
          maxWidth: '100%',
        }}
      >
        <BottomNavigationAction label="Home" value="home" icon={<HomeIcon />} />
        <BottomNavigationAction
          label="Reviews"
          value="reviews"
          icon={<FormatListBulletedIcon />}
        />
        <BottomNavigationAction
          label="Search"
          value="Search"
          icon={<SearchIcon />}
        />
        <BottomNavigationAction
          label="Setting"
          value="setting"
          icon={<SettingsIcon />}
        />
      </BottomNavigation>
    </ThemeProvider>
  );
};
