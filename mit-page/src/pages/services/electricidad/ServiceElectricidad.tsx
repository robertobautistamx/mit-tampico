import React from 'react';
import { Button as MuiButton } from '@mui/material';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import { useAppTranslation } from '../../../i18n/translate';
import ServiceDetailLayout from '../ServiceDetailLayout';

interface ServiceElectricidadProps {
  onOpenCotizador?: () => void;
}

const ServiceElectricidad: React.FC<ServiceElectricidadProps> = ({ onOpenCotizador }) => {
  const { t } = useAppTranslation();

  const items = [
    t('serviceDetail.electricidad.item1'),
    t('serviceDetail.electricidad.item2'),
    t('serviceDetail.electricidad.item3'),
    t('serviceDetail.electricidad.item4'),
    t('serviceDetail.electricidad.item5'),
    t('serviceDetail.electricidad.item6'),
    t('serviceDetail.electricidad.item7'),
  ];

  return (
    <ServiceDetailLayout
      heroBgUrl="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=2069&auto=format&fit=crop"
      heroPre={t('serviceDetail.electricidad.heroPre')}
      heroHighlight={t('serviceDetail.electricidad.heroHighlight')}
      highlightGradient="linear-gradient(90deg, #FCD34D 0%, #FDE68A 100%)"
      accentColor="#D97706"
      accentSoftBg="rgba(245, 158, 11, 0.08)"
      sectionTitle={t('serviceDetail.electricidad.sectionTitle')}
      sectionDesc={t('serviceDetail.electricidad.sectionDesc')}
      items={items}
      ctaGradient="linear-gradient(135deg, #451A03 0%, #78350F 100%)"
      ctaTitleColor="#FEF3C7"
      ctaDescColor="#FDE68A"
      ctaTitle={t('serviceDetail.electricidad.ctaTitle')}
      ctaDesc={t('serviceDetail.electricidad.ctaDesc')}
      heroExtra={
        onOpenCotizador ? (
          <MuiButton
            onClick={onOpenCotizador}
            startIcon={<BoltRoundedIcon />}
            sx={{
              mt: 1,
              px: 3.25,
              py: 1.25,
              bgcolor: '#F59E0B',
              color: '#0F172A',
              borderRadius: 50,
              fontWeight: 800,
              fontSize: '0.95rem',
              boxShadow: '0 8px 25px rgba(245, 158, 11, 0.4)',
              '&:hover': {
                bgcolor: '#D97706',
                transform: 'translateY(-1px)',
              },
            }}
          >
            {t('serviceDetail.electricidad.heroQuoteBtn')}
          </MuiButton>
        ) : undefined
      }
      sectionExtra={
        onOpenCotizador ? (
          <MuiButton
            onClick={onOpenCotizador}
            startIcon={<DescriptionRoundedIcon />}
            sx={{
              mt: 2.5,
              px: 3,
              py: 1.2,
              bgcolor: '#1E3A8A',
              color: '#FFFFFF',
              borderRadius: 2.5,
              fontWeight: 700,
              '&:hover': {
                bgcolor: '#172554',
              },
            }}
          >
            {t('serviceDetail.electricidad.excelBtn')}
          </MuiButton>
        ) : undefined
      }
      ctaExtra={
        onOpenCotizador ? (
          <MuiButton
            onClick={onOpenCotizador}
            startIcon={<BoltRoundedIcon />}
            sx={{
              px: 3.5,
              py: 1.5,
              fontSize: '1rem',
              fontWeight: 700,
              bgcolor: '#FFFFFF',
              color: '#78350F',
              borderRadius: 2,
              '&:hover': {
                bgcolor: '#FEF3C7',
              },
            }}
          >
            {t('serviceDetail.electricidad.quoteWorkBtn')}
          </MuiButton>
        ) : undefined
      }
    />
  );
};

export default ServiceElectricidad;
