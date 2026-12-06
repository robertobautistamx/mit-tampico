import React from 'react';
import { useAppTranslation } from '../../../i18n/translate';
import ServiceDetailLayout from '../ServiceDetailLayout';

const ServiceSistemas: React.FC = () => {
  const { t } = useAppTranslation();

  const items = [
    t('serviceDetail.sistemas.item1'),
    t('serviceDetail.sistemas.item2'),
    t('serviceDetail.sistemas.item3'),
    t('serviceDetail.sistemas.item4'),
    t('serviceDetail.sistemas.item5'),
    t('serviceDetail.sistemas.item6'),
    t('serviceDetail.sistemas.item7'),
  ];

  return (
    <ServiceDetailLayout
      division="sistemas"
      categoryId={39}
      preferredImageId={3}
      breadcrumbLabel={t('header.sistemas')}
      heroPre={t('serviceDetail.sistemas.heroPre')}
      heroHighlight={t('serviceDetail.sistemas.heroHighlight')}
      sectionTitle={t('serviceDetail.sistemas.sectionTitle')}
      sectionDesc={t('serviceDetail.sistemas.sectionDesc')}
      items={items}
      ctaTitle={t('serviceDetail.sistemas.ctaTitle')}
      ctaDesc={t('serviceDetail.sistemas.ctaDesc')}
    />
  );
};

export default ServiceSistemas;
