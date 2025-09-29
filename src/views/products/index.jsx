import { useTranslation } from 'react-i18next';
import { Typography } from 'antd';

const { Title, Paragraph } = Typography;

function Products() {
  const { t } = useTranslation('pages');
  
  return (
    <div>
      <Title level={2}>{t('products.title')}</Title>
      <Paragraph>{t('products.description')}</Paragraph>
    </div>
  );
}

export default Products;
