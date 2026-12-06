import React, { useMemo } from 'react';
import { Box, Link, Typography } from '@mui/material';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import { resolveBreadcrumb } from '../../utils/breadcrumbUtils';

const PageBreadcrumbs: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const items = useMemo(() => resolveBreadcrumb(location.pathname, t), [location.pathname, t]);

  if (items.length === 1 && location.pathname === '/dashboard') {
    return null;
  }

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 0.5,
        px: { xs: 2, md: 4 },
        pt: { xs: 2, md: 3 },
        pb: 0.5,
      }}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={`${item.path}-${index}`}>
            {index > 0 && <ChevronRightRoundedIcon sx={{ fontSize: 16, color: 'text.disabled' }} />}
            <Link
              component="button"
              onClick={() => navigate(item.path)}
              underline="none"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                color: isLast ? 'text.primary' : 'text.secondary',
                fontWeight: isLast ? 700 : 500,
                fontSize: '0.85rem',
                lineHeight: 1,
                transition: 'color 160ms ease',
                '&:hover': {
                  color: 'primary.main',
                },
              }}
            >
              {item.icon}
              <Typography component="span" sx={{ font: 'inherit' }}>
                {item.label}
              </Typography>
            </Link>
          </React.Fragment>
        );
      })}
    </Box>
  );
};

export default PageBreadcrumbs;
