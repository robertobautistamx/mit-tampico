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
      heroBgUrl="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop"
      heroPre={t('serviceDetail.refrigeracion.heroPre')}
      heroHighlight={t('serviceDetail.refrigeracion.heroHighlight')}
      highlightGradient="linear-gradient(90deg, #3B82F6 0%, #60A5FA 100%)"
      accentColor="#2563EB"
      accentSoftBg="rgba(37, 99, 235, 0.08)"
      sectionTitle={t('serviceDetail.refrigeracion.sectionTitle')}
      sectionDesc={t('serviceDetail.refrigeracion.sectionDesc')}
      items={items}
      ctaGradient="linear-gradient(135deg, #1E3A8A 0%, #1E40AF 100%)"
      ctaTitleColor="#F8FAFC"
      ctaDescColor="#93C5FD"
      ctaTitle={t('serviceDetail.refrigeracion.ctaTitle')}
      ctaDesc={t('serviceDetail.refrigeracion.ctaDesc')}
    />
  );
};

export default ServiceRefrigeracion;
