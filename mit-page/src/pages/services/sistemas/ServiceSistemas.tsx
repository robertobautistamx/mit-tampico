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
      heroBgUrl="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2000&auto=format&fit=crop"
      heroPre={t('serviceDetail.sistemas.heroPre')}
      heroHighlight={t('serviceDetail.sistemas.heroHighlight')}
      highlightGradient="linear-gradient(90deg, #A5B4FC 0%, #C7D2FE 100%)"
      accentColor="#4F46E5"
      accentSoftBg="rgba(99, 102, 241, 0.08)"
      sectionTitle={t('serviceDetail.sistemas.sectionTitle')}
      sectionDesc={t('serviceDetail.sistemas.sectionDesc')}
      items={items}
      ctaGradient="linear-gradient(135deg, #1E1B4B 0%, #312E81 100%)"
      ctaTitleColor="#F8FAFC"
      ctaDescColor="#C7D2FE"
      ctaTitle={t('serviceDetail.sistemas.ctaTitle')}
      ctaDesc={t('serviceDetail.sistemas.ctaDesc')}
    />
  );
};

export default ServiceSistemas;
