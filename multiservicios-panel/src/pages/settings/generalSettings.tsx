import React from 'react';
import {
  Box,
  Typography,
  FormControlLabel,
  Switch,
  Paper,
  ToggleButtonGroup,
  ToggleButton,
  Stack,
} from '@mui/material';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import { useColorMode } from '../../theme/ThemeProvider';

const GeneralSettings: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { mode, toggleColorMode } = useColorMode();
  const currentLang = i18n.language.startsWith('en') ? 'en' : 'es';

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 680 }}>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5, color: 'text.primary' }}>
        {t('settings.title')}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {t('settings.subtitle')}
      </Typography>

      <Stack spacing={3}>
        <Paper
          elevation={0}
          sx={(theme) => ({
            p: 3,
            borderRadius: 3,
            border: `1px solid ${theme.palette.divider}`,
          })}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            {mode === 'dark' ? (
              <DarkModeRoundedIcon color="primary" />
            ) : (
              <LightModeRoundedIcon color="primary" />
            )}
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {t('settings.appearanceTitle')}
            </Typography>
          </Box>

          <FormControlLabel
            control={
              <Switch checked={mode === 'dark'} onChange={toggleColorMode} color="primary" />
            }
            label={mode === 'dark' ? t('common.darkMode') : t('common.lightMode')}
          />

          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {t('settings.themeHint')}
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          sx={(theme) => ({
            p: 3,
            borderRadius: 3,
            border: `1px solid ${theme.palette.divider}`,
          })}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <TranslateRoundedIcon color="primary" />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {t('settings.languageTitle')}
            </Typography>
          </Box>

          <ToggleButtonGroup
            color="primary"
            value={currentLang}
            exclusive
            onChange={(_e, next) => {
              if (next) {
                void i18n.changeLanguage(next);
              }
            }}
            size="medium"
          >
            <ToggleButton value="es" sx={{ px: 3, fontWeight: 700 }}>
              {t('common.spanish')} (ES)
            </ToggleButton>
            <ToggleButton value="en" sx={{ px: 3, fontWeight: 700 }}>
              {t('common.english')} (EN)
            </ToggleButton>
          </ToggleButtonGroup>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
            {t('settings.languageHint')}
          </Typography>
        </Paper>
      </Stack>
    </Box>
  );
};

export default GeneralSettings;
