import { createTheme } from '@mui/material/styles';

export const parkTheme = createTheme({
  palette: {
    primary: {
      main: '#2E7D32',
      contrastText: '#FFFFFF'
    },
    secondary: {
      main: '#FFC107',
      contrastText: '#212121'
    },
    background: {
      default: '#F5F5F5'
    }
  },
  typography: {
    fontFamily: 'Open Sans, sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700
    },
    button: {
      textTransform: 'none'
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 20px'
        }
      }
    }
  }
});