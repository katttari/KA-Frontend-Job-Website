import { Flex, Stack, Text } from "@mantine/core";
import { VacancyCard } from "./VacancyCard/VacancyCard";
import { VacancyCityTabs } from "./VacancyCityTabs/VacancyCityTabs";
import { useAppSelector, useAppDispatch } from "../../../store/store";
import { VacanciesPagination } from "./VacanciesPagination/VacanciesPagination";
import { selectVacanciesData, setPage } from "../../../store/vacanciesSlice";

export interface VacancyListProps {}

export const VacancyList = ({}: VacancyListProps) => {
  const { vacancies, pagination, filters, isLoading, error } =
    useAppSelector(selectVacanciesData);
  const dispatch = useAppDispatch();

  // useEffect(() => {
  //   dispatch(getVacancies());
  // }, [dispatch ]);

  const handlePageChange = (newPage: number) => {
    dispatch(setPage(newPage));
  };

  return (
    <Flex direction="column" gap={16} style={{ flex: 1, minWidth: 0 }}>
      <VacancyCityTabs />

      {error ? (
        <Text c="red.9" fw={400}>
          {error}
        </Text>
      ) : isLoading ? (
        <Text c="gray.7" fw={400}>
          Loading...
        </Text>
      ) : vacancies.length > 0 ? (
        vacancies.map((vacancy) => {
          return <VacancyCard key={vacancy.id} vacancy={vacancy} />;
        })
      ) : (
        <Text c="gray.7" fw={400}>
          К сожалению, подходящих вакансий не найдено.
        </Text>
      )}

      <Stack align="center">
        <VacanciesPagination
          totalPages={pagination?.totalPages}
          page={pagination?.currentPage}
          onPageChange={handlePageChange}
        />
      </Stack>
    </Flex>
  );
};
