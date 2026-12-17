import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AppRoutes } from '@/app/routes/AppRoutes.jsx';
import { Navigation } from '@/widgets/navigation/Navigation.jsx';
import { useExamStore } from '@/shared/store/useExamStore.js';

export default function App() {
  const locale = useExamStore((state) => state.locale);
  const { i18n } = useTranslation();

  useEffect(() => {
    if (i18n.language !== locale) {
      i18n.changeLanguage(locale);
    }
  }, [locale, i18n]);

  return (
    <BrowserRouter>
      <Navigation />

      <main className="container main">
        <AppRoutes />
      </main>
    </BrowserRouter>
  );
}