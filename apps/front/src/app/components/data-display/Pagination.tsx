import { BORDER_RADIUS } from '@components/layout/Page';
import ArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import ArrowRight from '@mui/icons-material/KeyboardArrowRight';
import DoubleArrowLeft from '@mui/icons-material/KeyboardDoubleArrowLeft';
import DoubleArrowRight from '@mui/icons-material/KeyboardDoubleArrowRight';
import Fab from '@mui/material/Fab';
import { useTheme } from '@mui/material/styles';

const NUMBER_OF_PAGES = 3;

interface PageProps {
  children: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
}

const Page = ({ children, selected, onClick }: PageProps) => {
  const { palette } = useTheme();
  return (
    <Fab
      onClick={onClick}
      css={{
        fontSize: '0.8rem',
        backgroundColor: selected ? palette.primary.main : palette.grey[50],
        borderRadius: '0.25rem',
        minHeight: '2rem',
        height: 'auto',
        width: '2.2rem',
        boxShadow: 'none',
        color: selected ? 'white' : 'inherit',
        ':hover': {
          color: 'white',
          backgroundColor: palette.primary.light,
        },
      }}
    >
      {children}
    </Fab>
  );
};

export interface PaginationProps {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  className?: string;
}

const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: PaginationProps) => {
  const { palette } = useTheme();

  const pages = [];
  if (totalPages <= NUMBER_OF_PAGES) {
    for (let i = 1; i <= totalPages; i += 1) {
      pages.push(i);
    }
  } else {
    let leftSide = Math.ceil(NUMBER_OF_PAGES / 2);
    let rightSide = NUMBER_OF_PAGES - leftSide;

    if (currentPage > totalPages - Math.trunc(NUMBER_OF_PAGES / 2)) {
      rightSide = totalPages - currentPage;
      leftSide = NUMBER_OF_PAGES - rightSide;
    } else if (currentPage < leftSide) {
      leftSide = currentPage;
      rightSide = NUMBER_OF_PAGES - leftSide;
    }
    for (let i = leftSide - 1; i >= 0; i -= 1) {
      pages.push(currentPage - i);
    }
    for (let i = 1; i <= rightSide; i += 1) {
      pages.push(currentPage + i);
    }
  }

  return (
    <div
      css={{
        display: 'flex',
        gap: '0.35rem',
        alignItems: 'center',
        backgroundColor: palette.grey[50],
        borderRadius: BORDER_RADIUS,
      }}
      className={className}
    >
      {totalPages > 1 && (
        <>
          <DoubleArrowLeft
            onClick={() => {
              if (onPageChange) {
                onPageChange(1);
              }
            }}
            css={{
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
              width: 20,
              height: 20,
              marginLeft: '0.5rem',
            }}
            color={currentPage === 1 ? 'disabled' : 'inherit'}
          />
          <span
            onClick={() => {
              if (onPageChange && currentPage !== 1) {
                onPageChange(currentPage - 1);
              }
            }}
            css={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <ArrowLeft
              color={currentPage === 1 ? 'disabled' : 'inherit'}
              css={{
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                width: 18,
                height: 18,
              }}
            />
          </span>
        </>
      )}

      {pages.map((page) => (
        <Page
          key={page}
          onClick={() => {
            if (onPageChange) onPageChange(page);
          }}
          selected={currentPage === page}
        >
          {page}
        </Page>
      ))}
      {totalPages > 1 && (
        <>
          <span
            onClick={() => {
              if (onPageChange && totalPages !== currentPage) {
                onPageChange(currentPage + 1);
              }
            }}
            css={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <ArrowRight
              color={totalPages === currentPage ? 'disabled' : 'inherit'}
              css={{
                cursor: totalPages === currentPage ? 'not-allowed' : 'pointer',
                width: 18,
                height: 18,
              }}
            />
          </span>
          <DoubleArrowRight
            onClick={() => {
              if (onPageChange) onPageChange(totalPages);
            }}
            css={{
              cursor: totalPages === currentPage ? 'not-allowed' : 'pointer',
              width: 20,
              height: 20,
              marginRight: '0.5rem',
            }}
            color={totalPages === currentPage ? 'disabled' : 'inherit'}
          />
        </>
      )}
    </div>
  );
};

export default Pagination;
