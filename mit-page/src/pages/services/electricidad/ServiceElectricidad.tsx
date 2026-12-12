import React from 'react';
import { useAppTranslation } from '../../../i18n/translate';
import ServiceDetailLayout from '../ServiceDetailLayout';

const ServiceElectricidad: React.FC = () => {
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
    />
  );
};

export default ServiceElectricidad;
