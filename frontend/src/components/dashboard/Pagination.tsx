import styles from "./Pagination.module.css";

interface IProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (value: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: IProps) {
  if (totalPages <= 1) return null;

  const maxVisible = 5;

  let startPage = Math.max(currentPage - Math.floor(maxVisible / 2), 1);
  let endPage = startPage + maxVisible - 1;

  if (endPage > totalPages) {
    endPage = totalPages;
    startPage = Math.max(endPage - maxVisible + 1, 1);
  }

  const pages = [];
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className={styles.container}>
      <button
        className={styles.arrowButton}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <img src="/arrow.svg" alt="" />
      </button>

      <div className={styles.containerButtons}>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={
              currentPage === page ? styles.active : styles.no_active_button
            }
          >
            {page}
          </button>
        ))}
      </div>

      <button
        className={styles.arrowButton}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <img src="/arrow.svg" alt="" />
      </button>
    </div>
  );
}
