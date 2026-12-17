import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import { Input } from '@/shared/ui/input/Input.jsx';
import { Button } from '@/shared/ui/button/Button.jsx';
import { Form } from '@/shared/ui/form/Form.jsx';

export function HomePage() {
  const { t } = useTranslation();

  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState('');

  const handleInput = useCallback((event) => {
    setValue(event.target.value);
  }, []);

  const handleSubmit = useCallback(() => {
    setSubmitted(value);
  }, [value]);

  return (
    <section className="page">
      <h1>{t('home.title')}</h1>

      <Form onSubmit={handleSubmit} className="row">
        <Input
          label={t('home.inputLabel')}
          value={value}
          onChange={handleInput}
          placeholder={t('home.inputPlaceholder')}
          icon={<Search size={16} />}
        />

        <Button type="submit">{t('home.submit')}</Button>
      </Form>

      <p className="muted">
        {t('home.current')}: {submitted || '-'}
      </p>
    </section>
  );
}