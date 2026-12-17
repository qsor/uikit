import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pagination } from '@/shared/ui/pagination/Pagination.jsx';

const PAGE_SIZE = 5;
const ITEMS = Array.from({ length: 47 }, (_, index) => index + 1);

export function PaginationPage() {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);

  const pageCount = Math.ceil(ITEMS.length / PAGE_SIZE);

  const visibleItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return ITEMS.slice(start, start + PAGE_SIZE);
  }, [page]);

  const handleChange = useCallback((nextPage) => setPage(nextPage), []);

  const from = (page - 1) * PAGE_SIZE + 1;
  const to = Math.min(page * PAGE_SIZE, ITEMS.length);

  return (
    <section className="page">
      <h1>{t('pagination.title')}</h1>

      <ul className="list">
        {visibleItems.map((id) => (
          <li key={id}>
            {t('pagination.item')} {id}
          </li>
        ))}
      </ul>

      <Pagination page={page} pageCount={pageCount} onChange={handleChange} />

      <p className="muted">
        {t('pagination.showing')}: {from}–{to} / {ITEMS.length}
      </p>
    </section>
  );
}
