import React from 'react';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import { useAppTranslation } from '../../../i18n/translate';
import ServiceDetailLayout from '../ServiceDetailLayout';
import Button from '../../../components/buttons/Button';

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
      division="electricidad"
      categoryId={40}
      preferredImageId={5}
      breadcrumbLabel={t('header.electricidad')}
      heroPre={t('serviceDetail.electricidad.heroPre')}
      heroHighlight={t('serviceDetail.electricidad.heroHighlight')}
      sectionTitle={t('serviceDetail.electricidad.sectionTitle')}
      sectionDesc={t('serviceDetail.electricidad.sectionDesc')}
      items={items}
      ctaTitle={t('serviceDetail.electricidad.ctaTitle')}
      ctaDesc={t('serviceDetail.electricidad.ctaDesc')}
      heroExtra={
        onOpenCotizador ? (
          <Button
            variant="secondary"
            startIcon={<BoltRoundedIcon aria-hidden="true" />}
            onClick={onOpenCotizador}
          >
            {t('serviceDetail.electricidad.heroQuoteBtn')}
          </Button>
        ) : undefined
      }
      sectionExtra={
        onOpenCotizador ? (
          <Button
            variant="outlineDark"
            startIcon={<DescriptionRoundedIcon aria-hidden="true" />}
            onClick={onOpenCotizador}
          >
            {t('serviceDetail.electricidad.excelBtn')}
          </Button>
        ) : undefined
      }
      ctaExtra={
        onOpenCotizador ? (
          <Button
            variant="secondary"
            startIcon={<BoltRoundedIcon aria-hidden="true" />}
            onClick={onOpenCotizador}
          >
            {t('serviceDetail.electricidad.quoteWorkBtn')}
          </Button>
        ) : undefined
      }
    />
  );
};

export default ServiceElectricidad;
