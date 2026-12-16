import { Pagination } from "@mantine/core";

export interface VacanciesPaginationProps {
  totalPages?: number;
  page?: number;
  onPageChange?: (nextPage: number) => void;
  // currentPage: 1;
  // totalPages: 10;
  // totalItems: 100;
  // itemsPerPage: 10;
  // hasNextPage: true;
  // hasPrevPage: false;
}

export const VacanciesPagination = ({
  totalPages,
  page,
  onPageChange,
}: VacanciesPaginationProps) => {
  if (!totalPages || totalPages <= 1) {
    return null;
  }
  return (
    <Pagination
      size="md"
      color="indigo"
      radius="xs"
      withEdges
      total={totalPages}
      value={page}
      onChange={onPageChange}
      mt={24}
    />
  );
};
