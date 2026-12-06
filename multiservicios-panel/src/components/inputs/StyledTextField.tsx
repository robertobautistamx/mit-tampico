import React from 'react';
import { TextField, TextFieldProps } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

const StyledTextField = styled((props: TextFieldProps) => (
  <TextField variant="outlined" fullWidth {...props} />
))(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    backgroundColor: alpha(theme.palette.text.primary, 0.03),
    transition: 'border-color 0.2s ease, background-color 0.2s ease',
    '& fieldset': {
      borderColor: theme.palette.divider,
    },
    '&:hover fieldset': {
      borderColor: alpha(theme.palette.text.primary, 0.25),
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
      borderWidth: 1,
    },
    '&.Mui-focused': {
      backgroundColor: theme.palette.background.paper,
    },
  },
}));

export default StyledTextField;
