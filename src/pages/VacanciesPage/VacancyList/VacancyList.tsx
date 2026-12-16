import { Flex, Stack, Text } from "@mantine/core";
import { VacancyCard } from "./VacancyCard/VacancyCard";
import { useAppSelector, useAppDispatch } from "../../../store/store";
import {
  selectError,
  selectIsLoading,
  selectPagination,
  selectVacancies,
  setPage,
} from "../../../store/vacanciesSlice";
import { VacanciesPagination } from "./VacanciesPagination";

export const VacancyList = () => {
  const vacancies = useAppSelector(selectVacancies);
  const pagination = useAppSelector(selectPagination);
  const isLoading = useAppSelector(selectIsLoading);
  const error = useAppSelector(selectError);

  const dispatch = useAppDispatch();

  const handlePageChange = (newPage: number) => {
    dispatch(setPage(newPage));
  };

  if (isLoading) {
    return <Text c="gray.7">Loading...</Text>;
  }

  if (error) {
    return <Text c="red.9">{error}</Text>;
  }

  if (vacancies.length === 0) {
    return <Text c="gray.7">К сожалению, подходящих вакансий не найдено.</Text>;
  }

  return (
    <Flex direction="column" gap={16} style={{ flex: 1, minWidth: 0 }}>
      {vacancies.map((vacancy) => {
        return <VacancyCard key={vacancy.id} vacancy={vacancy} />;
      })}

      {pagination && (
        <Stack align="center">
          <VacanciesPagination
            totalPages={pagination.totalPages}
            page={pagination.currentPage}
            onPageChange={handlePageChange}
          />
        </Stack>
      )}
    </Flex>
  );
};
