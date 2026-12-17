import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Search } from 'lucide-react';
import { Input } from '@/shared/ui/input/Input.jsx';
import { Button } from '@/shared/ui/button/Button.jsx';
import { Form } from '@/shared/ui/form/Form.jsx';
import { Map2Gis } from '@/shared/ui/map/Map2Gis.jsx';
import { fetchPlace } from '@/shared/api/twoGis.js';
import { useExamStore } from '@/shared/store/useExamStore.js';

const DEFAULT_PLACE = {
  title: 'Новосибирск',
  lat: 55.0084,
  lon: 82.9351,
};

export function MapPage() {
  const { t } = useTranslation();

  const [query, setQuery] = useState('Новосибирск');
  const [submittedQuery, setSubmittedQuery] = useState('Новосибирск');

  const place = useExamStore((state) => state.place);
  const mapStatus = useExamStore((state) => state.mapStatus);
  const error = useExamStore((state) => state.error);

  const setPlace = useExamStore((state) => state.setPlace);
  const setLoading = useExamStore((state) => state.setLoading);
  const setError = useExamStore((state) => state.setError);

  useEffect(() => {
    if (!submittedQuery) {
      return;
    }

    const controller = new AbortController();

    setLoading();

    fetchPlace(submittedQuery, controller.signal)
      .then(setPlace)
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message);
        }
      });

    return () => {
      controller.abort();
    };
  }, [submittedQuery, setPlace, setLoading, setError]);

  const handleInput = useCallback((event) => {
    setQuery(event.target.value);
  }, []);

  const handleSubmit = useCallback(() => {
    const nextQuery = query.trim();
    if (!nextQuery) return;
    setSubmittedQuery(nextQuery);
  }, [query]);

  const currentPlace = place ?? DEFAULT_PLACE;

  return (
    <section className="page">
      <h1>{t('map.title')}</h1>

      <Form onSubmit={handleSubmit} className="row">
        <Input
          label={t('map.label')}
          value={query}
          onChange={handleInput}
          placeholder={t('map.placeholder')}
          icon={<MapPin size={16} />}
        />

        <Button type="submit" loading={mapStatus === 'loading'}>
          <Search size={16} />
          {t('map.search')}
        </Button>
      </Form>

      {error ? <p className="error">{error}</p> : null}

      <p className="muted">
        {currentPlace.title}: {currentPlace.lat.toFixed(5)}, {currentPlace.lon.toFixed(5)}
      </p>

      <Map2Gis lat={currentPlace.lat} lon={currentPlace.lon} />
    </section>
  );
}
