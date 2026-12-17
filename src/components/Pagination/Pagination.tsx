import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import styles from './Pagination.module.css';

type PageItem = number | 'ellipsis-start' | 'ellipsis-end';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  firstItem: number;
  lastItem: number;
  totalItems: number;
  itemLabel?: string;
  disabled?: boolean;
  onPageChange: (page: number) => void;
}

function getPageItems(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
  const validPages = [...pages]
    .filter((page) => page > 1 && page < totalPages)
    .sort((a, b) => a - b);
  const items: PageItem[] = [1];

  for (const [index, page] of validPages.entries()) {
    const previousPage = index === 0 ? 1 : validPages[index - 1];

    if (page - previousPage === 2) {
      items.push(previousPage + 1);
    } else if (page - previousPage > 2) {
      items.push('ellipsis-start');
    }

    items.push(page);
  }

  const lastMiddlePage = validPages.at(-1) ?? 1;

  if (totalPages - lastMiddlePage === 2) {
    items.push(lastMiddlePage + 1);
  } else if (totalPages - lastMiddlePage > 2) {
    items.push('ellipsis-end');
  }

  items.push(totalPages);

  return items;
}

function Pagination({
  currentPage,
  totalPages,
  firstItem,
  lastItem,
  totalItems,
  itemLabel = 'games',
  disabled = false,
  onPageChange,
}: PaginationProps) {
  if (totalPages < 1) {
    return null;
  }

  const pageItems = getPageItems(currentPage, totalPages);

  return (
    <div className={styles.pagination}>
      <div className={styles.info}>
        Showing <strong>{firstItem}–{lastItem}</strong> of{' '}
        <strong>{totalItems}</strong> {itemLabel}
      </div>

      <nav className={styles.controls} aria-label={`${itemLabel} pages`}>
        <button
          type='button'
          className={styles.navButton}
          disabled={disabled || currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <FiChevronLeft aria-hidden='true' />
          <span>Prev</span>
        </button>

        {pageItems.map((item) =>
          typeof item === 'number' ? (
            <button
              type='button'
              className={`${styles.page} ${
                item === currentPage ? styles.active : ''
              }`}
              aria-current={item === currentPage ? 'page' : undefined}
              aria-label={`Go to page ${item}`}
              disabled={disabled}
              onClick={() => onPageChange(item)}
              key={item}
            >
              {item}
            </button>
          ) : (
            <span className={styles.ellipsis} aria-hidden='true' key={item}>
              ...
            </span>
          ),
        )}

        <button
          type='button'
          className={styles.navButton}
          disabled={disabled || currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          <span>Next</span>
          <FiChevronRight aria-hidden='true' />
        </button>
      </nav>
    </div>
  );
}

export default Pagination;
