import React from 'react';
import { TextField, TextFieldProps } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

const StyledTextField = styled((props: TextFieldProps) => (
  <TextField variant="outlined" fullWidth {...props} />
))(({ theme }) => {
  const isDark = theme.palette.mode === 'dark';
  return {
    '& .MuiInputLabel-root': {
      fontSize: '0.86rem',
      fontWeight: 600,
      color: theme.palette.text.secondary,
      '&.Mui-focused': {
        color: theme.palette.primary.main,
      },
      '&.Mui-error': {
        color: theme.palette.error.main,
      },
    },
    '& .MuiOutlinedInput-root': {
      borderRadius: '10px',
      fontSize: '0.9rem',
      backgroundColor: isDark ? alpha('#ffffff', 0.03) : '#f8fafc',
      transition:
        'border-color 180ms ease, background-color 180ms ease, box-shadow 180ms ease',
      '& fieldset': {
        borderColor: isDark ? alpha('#94a3b8', 0.18) : alpha('#0f172a', 0.12),
        transition: 'border-color 180ms ease',
      },
      '&:hover': {
        backgroundColor: isDark ? alpha('#ffffff', 0.045) : '#ffffff',
        '& fieldset': {
          borderColor: isDark ? alpha('#94a3b8', 0.34) : alpha('#0f172a', 0.24),
        },
      },
      '&.Mui-focused': {
        backgroundColor: theme.palette.background.paper,
        boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, isDark ? 0.24 : 0.13)}`,
        '& fieldset': {
          borderColor: theme.palette.primary.main,
          borderWidth: '1.5px',
        },
      },
      '&.Mui-error.Mui-focused': {
        boxShadow: `0 0 0 3px ${alpha(theme.palette.error.main, isDark ? 0.24 : 0.14)}`,
      },
      '& input, & textarea': {
        paddingTop: 12.5,
        paddingBottom: 12.5,
      },
      '& textarea': {
        paddingTop: 0,
        paddingBottom: 0,
      },
    },
    '& .MuiFormHelperText-root': {
      marginLeft: 2,
      fontSize: '0.76rem',
      fontWeight: 500,
    },
  };
});

export default StyledTextField;
