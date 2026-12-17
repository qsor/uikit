import { Fragment, memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/shared/ui/button/Button.jsx';

export const Pagination = memo(function Pagination({
  page = 1,
  pageCount = 1,
  onChange,
}) {
  const { t } = useTranslation();

  const safeCount = Math.max(1, pageCount);
  const safePage = Math.min(Math.max(1, page), safeCount);

  const items = useMemo(() => {
    return [1, safePage - 1, safePage, safePage + 1, safeCount]
      .filter(
        (item, index, array) =>
          item >= 1 && item <= safeCount && array.indexOf(item) === index
      )
      .sort((a, b) => a - b);
  }, [safeCount, safePage]);

  const handleChange = (nextPage) => {
    onChange?.(nextPage);
  };

  return (
    <nav className="pagination" aria-label="pagination">
      <Button
        variant="ghost"
        disabled={safePage === 1}
        onClick={() => handleChange(safePage - 1)}
        ariaLabel={t('pagination.prev')}
      >
        <ChevronLeft size={16} />
      </Button>

      {items.map((item, index) => {
        const prevItem = items[index - 1];
        const hasGap = prevItem !== undefined && item - prevItem > 1;

        return (
          <Fragment key={item}>
            {hasGap ? <span className="pagination-gap">…</span> : null}

            <Button
              variant={item === safePage ? 'primary' : 'ghost'}
              onClick={() => handleChange(item)}
            >
              {item}
            </Button>
          </Fragment>
        );
      })}

      <Button
        variant="ghost"
        disabled={safePage === safeCount}
        onClick={() => handleChange(safePage + 1)}
        ariaLabel={t('pagination.next')}
      >
        <ChevronRight size={16} />
      </Button>
    </nav>
  );
});