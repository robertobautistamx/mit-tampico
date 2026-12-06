import React from 'react';
import { useAppTranslation } from '../../../i18n/translate';
import ServiceDetailLayout from '../ServiceDetailLayout';

const ServiceRefrigeracion: React.FC = () => {
  const { t } = useAppTranslation();

  const items = [
    t('serviceDetail.refrigeracion.item1'),
    t('serviceDetail.refrigeracion.item2'),
    t('serviceDetail.refrigeracion.item3'),
    t('serviceDetail.refrigeracion.item4'),
    t('serviceDetail.refrigeracion.item5'),
    t('serviceDetail.refrigeracion.item6'),
    t('serviceDetail.refrigeracion.item7'),
  ];

  return (
    <ServiceDetailLayout
      division="refrigeracion"
      categoryId={38}
      preferredImageId={2}
      breadcrumbLabel={t('header.refrigeracion')}
      heroPre={t('serviceDetail.refrigeracion.heroPre')}
      heroHighlight={t('serviceDetail.refrigeracion.heroHighlight')}
      sectionTitle={t('serviceDetail.refrigeracion.sectionTitle')}
      sectionDesc={t('serviceDetail.refrigeracion.sectionDesc')}
      items={items}
      ctaTitle={t('serviceDetail.refrigeracion.ctaTitle')}
      ctaDesc={t('serviceDetail.refrigeracion.ctaDesc')}
    />
  );
};

export default ServiceRefrigeracion;
