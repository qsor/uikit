import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import { useExamStore } from '@/shared/store/useExamStore.js';

export function LanguageSwitcher() {
  const { t } = useTranslation();

  const locale = useExamStore((state) => state.locale);
  const setLocale = useExamStore((state) => state.setLocale);

  return (
    <div className="lang" aria-label={t('lang.label')}>
      <Languages size={16} />

      <button
        type="button"
        className={locale === 'ru' ? 'active' : ''}
        onClick={() => setLocale('ru')}
      >
        RU
      </button>

      <button
        type="button"
        className={locale === 'en' ? 'active' : ''}
        onClick={() => setLocale('en')}
      >
        EN
      </button>
    </div>
  );
}