import React from 'react';
import ReactDOM from 'react-dom/client';
import './i18n';
import App from './App';
import AppThemeProvider from './theme/ThemeProvider';
import { AuthProvider } from './hooks/useLogin';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <AppThemeProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </AppThemeProvider>
  </React.StrictMode>,
);
