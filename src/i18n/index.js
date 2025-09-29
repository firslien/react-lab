import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// 导入语言资源
import zhCommon from '../locales/zh/common.json';
import zhNavigation from '../locales/zh/navigation.json';
import zhPages from '../locales/zh/pages.json';
import enCommon from '../locales/en/common.json';
import enNavigation from '../locales/en/navigation.json';
import enPages from '../locales/en/pages.json';

const resources = {
  zh: {
    common: zhCommon,
    navigation: zhNavigation,
    pages: zhPages,
  },
  en: {
    common: enCommon,
    navigation: enNavigation,
    pages: enPages,
  },
};

i18n
  // 检测用户语言
  .use(LanguageDetector)
  // 传递 i18n 实例给 react-i18next
  .use(initReactI18next)
  // 初始化 i18next
  .init({
    resources,
    fallbackLng: 'zh', // 默认语言
    debug: process.env.NODE_ENV === 'development',
    
    // 语言检测配置
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },

    interpolation: {
      escapeValue: false, // React 已经默认转义了
    },

    // 默认命名空间
    defaultNS: 'common',
    
    // 分离器配置
    keySeparator: '.',
    nsSeparator: ':',
  });

export default i18n;
