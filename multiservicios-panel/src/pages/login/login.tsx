import React, { useState } from 'react';
import { Box, InputAdornment, IconButton, ButtonGroup, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import { Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import Background from '../../components/background/background';
import LoginButton from '../../components/login/login-button';
import LoginHeader from '../../components/login/login-header';
import LoginInput from '../../components/login/login-input';
import LoginMessage from '../../components/login/login-message';
import { useLogin } from '../../hooks/useLogin';

interface LocationState {
  from?: {
    pathname?: string;
  };
}

const Card = styled('div')({
  position: 'relative',
  textAlign: 'center',
  width: '100%',
  maxWidth: 420,
  borderRadius: 24,
  padding: '36px 40px 40px',
  background: 'linear-gradient(180deg, rgba(14, 22, 46, 0.94) 0%, rgba(10, 16, 35, 0.88) 100%)',
  backdropFilter: 'blur(20px) saturate(145%)',
  WebkitBackdropFilter: 'blur(20px) saturate(145%)',
  border: '1px solid rgba(96, 165, 250, 0.22)',
  boxShadow: '0 28px 70px rgba(0, 0, 0, 0.62), 0 10px 36px rgba(37, 99, 235, 0.18)',
  '@media (max-width: 480px)': {
    padding: '28px 24px 32px',
    borderRadius: 20,
  },
});

const LoginPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as LocationState | null;
  const from = locationState?.from?.pathname || '/dashboard';
  const { user, login, loading, error } = useLogin();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const currentLang = i18n.language.startsWith('en') ? 'en' : 'es';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result) {
      navigate(from, { replace: true });
    }
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 2,
        overflow: 'hidden',
        isolation: 'isolate',
      }}
    >
      <Background />

      <Box sx={{ position: 'absolute', top: 20, right: 20, zIndex: 10 }}>
        <ButtonGroup size="small" variant="outlined">
          <Button
            onClick={() => void i18n.changeLanguage('es')}
            sx={{
              color: '#f8fafc',
              borderColor: 'rgba(148, 163, 184, 0.3)',
              bgcolor: currentLang === 'es' ? 'rgba(37, 99, 235, 0.65)' : 'rgba(15, 23, 42, 0.6)',
              fontWeight: 700,
              minWidth: 42,
            }}
          >
            ES
          </Button>
          <Button
            onClick={() => void i18n.changeLanguage('en')}
            sx={{
              color: '#f8fafc',
              borderColor: 'rgba(148, 163, 184, 0.3)',
              bgcolor: currentLang === 'en' ? 'rgba(37, 99, 235, 0.65)' : 'rgba(15, 23, 42, 0.6)',
              fontWeight: 700,
              minWidth: 42,
            }}
          >
            EN
          </Button>
        </ButtonGroup>
      </Box>

      <Card>
        <LoginHeader title={t('login.title')} description={t('login.description')} />

        <LoginMessage message={error ?? undefined} />

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
          noValidate
        >
          <LoginInput
            label={t('login.emailLabel')}
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <LoginInput
            label={t('login.passwordLabel')}
            type={showPassword ? 'text' : 'password'}
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            slotProps={{
              input: {
                endAdornment: password ? (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={showPassword ? t('login.hidePassword') : t('login.showPassword')}
                      onClick={() => setShowPassword((prev) => !prev)}
                      edge="end"
                      sx={{
                        color: 'rgba(226, 232, 240, 0.9)',
                        mr: 0.25,
                      }}
                    >
                      {showPassword ? (
                        <VisibilityOffRoundedIcon fontSize="small" />
                      ) : (
                        <VisibilityRoundedIcon fontSize="small" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ) : undefined,
              },
            }}
          />

          <LoginButton type="submit" loading={loading}>
            {t('login.submit')}
          </LoginButton>
        </Box>
      </Card>
    </Box>
  );
};

export default LoginPage;
