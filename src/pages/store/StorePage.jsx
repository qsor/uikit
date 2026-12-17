import { useTranslation } from 'react-i18next';
import { RefreshCcw } from 'lucide-react';
import { Button } from '@/shared/ui/button/Button.jsx';
import { useExamStore } from '@/shared/store/useExamStore.js';

export function StorePage() {
  const { t } = useTranslation();

  const locale = useExamStore((state) => state.locale);
  const place = useExamStore((state) => state.place);
  const mapStatus = useExamStore((state) => state.mapStatus);
  const setLocale = useExamStore((state) => state.setLocale);

  return (
    <section className="page">
      <h1>{t('store.title')}</h1>

      <ul className="list">
        <li>
          {t('store.locale')}: {locale}
        </li>

        <li>
          {t('store.status')}: {mapStatus}
        </li>

        <li>
          {t('store.place')}:{' '}
          {place ? `${place.title} (${place.lat}, ${place.lon})` : '-'}
        </li>
      </ul>

      <Button
        onClick={() => setLocale(locale === 'ru' ? 'en' : 'ru')}
      >
        <RefreshCcw size={16} />
        {t('store.toggle')}
      </Button>
    </section>
  );
}