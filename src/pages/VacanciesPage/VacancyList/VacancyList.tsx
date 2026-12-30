import { Flex, Stack, Text } from "@mantine/core";
import { VacancyCard } from "../../../components/VacancyCard/VacancyCard";
import { useAppSelector } from "../../../store/store";
import {
  selectError,
  selectIsLoading,
  selectPagination,
  selectVacancies,
} from "../../../store/vacanciesSlice";
import { VacanciesPagination } from "./VacanciesPagination";
import { useSearchParams } from "react-router";

export const VacancyList = () => {
  const vacancies = useAppSelector(selectVacancies);
  const pagination = useAppSelector(selectPagination);
  const isLoading = useAppSelector(selectIsLoading);
  const error = useAppSelector(selectError);

  const [, setSearchParams] = useSearchParams();

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      const pageParams = new URLSearchParams(prev);

      newPage <= 1
        ? pageParams.delete("page")
        : pageParams.set("page", String(newPage));

      return pageParams;
    });
  };

  if (isLoading) {
    return <Text c="gray.7">Загрузка...</Text>;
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
        return (
          <VacancyCard key={vacancy.id} vacancy={vacancy} withButton={true} />
        );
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
