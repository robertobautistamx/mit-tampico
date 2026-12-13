import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider, CssBaseline } from '@mui/material';
import './i18n';
import theme from './theme/theme';
import { CmsProvider } from './context/CmsContext';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CmsProvider>
        <App />
      </CmsProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
