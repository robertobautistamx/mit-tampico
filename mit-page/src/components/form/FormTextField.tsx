import React from 'react';
import { TextField, TextFieldProps } from '@mui/material';

const FormTextField: React.FC<TextFieldProps> = (props) => (
  <TextField
    variant="outlined"
    fullWidth
    {...props}
    sx={{
      '& .MuiOutlinedInput-root': {
        borderRadius: 2,
        backgroundColor: '#FFFFFF',
        '& fieldset': {
          borderColor: '#CBD5E1',
        },
        '&:hover fieldset': {
          borderColor: '#94A3B8',
        },
        '&.Mui-focused fieldset': {
          borderColor: '#2563EB',
          borderWidth: 1.5,
        },
      },
      ...props.sx,
    }}
  />
);

export default FormTextField;
