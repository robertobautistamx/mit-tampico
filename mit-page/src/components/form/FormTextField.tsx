import React from 'react';
import { TextField, TextFieldProps } from '@mui/material';
import { MIT_COLORS } from '../../theme/tokens';

const FormTextField: React.FC<TextFieldProps> = ({ sx, ...props }) => (
  <TextField
    variant="outlined"
    fullWidth
    {...props}
    sx={[
      {
        '& .MuiInputLabel-root': {
          color: MIT_COLORS.slate,
          fontWeight: 500,
          '&.Mui-focused': {
            color: MIT_COLORS.cobalt,
          },
        },
        '& .MuiOutlinedInput-root': {
          borderRadius: '4px',
          backgroundColor: MIT_COLORS.white,
          color: MIT_COLORS.ink,
          '& fieldset': {
            borderColor: MIT_COLORS.borderStrong,
          },
          '&:hover fieldset': {
            borderColor: MIT_COLORS.navy,
          },
          '&.Mui-focused fieldset': {
            borderColor: MIT_COLORS.cobalt,
            borderWidth: '1.5px',
          },
        },
      },
      ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
    ]}
  />
);

export default FormTextField;
