import { useTranslation } from 'react-i18next';
import { Typography } from 'antd';

const { Title, Paragraph } = Typography;

function Home() {
  const { t } = useTranslation('pages');
  
  return (
    <div>
      <Title level={2}>{t('home.title')}</Title>
      <Paragraph>{t('home.welcome')}</Paragraph>
    </div>
  );
}

export default Home;
