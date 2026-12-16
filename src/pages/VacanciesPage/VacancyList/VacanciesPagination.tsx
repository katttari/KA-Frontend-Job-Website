import { Pagination } from "@mantine/core";

export interface VacanciesPaginationProps {
  totalPages: number;
  page: number;
  onPageChange: (nextPage: number) => void;
}

export const VacanciesPagination = ({
  totalPages,
  page,
  onPageChange,
}: VacanciesPaginationProps) => {
  if ( totalPages <= 1) {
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
