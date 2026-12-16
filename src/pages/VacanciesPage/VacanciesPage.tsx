import { Flex, Stack, Title, Group, Text } from "@mantine/core";
import { useEffect } from "react";
import { getVacancies } from "../../store/getVacanciesThunk";
import { useAppSelector, useAppDispatch } from "../../store/store";
import { selectFilters } from "../../store/vacanciesSlice";
import { SearchInput } from "./SearchInput/SearchInput";
import { VacancyFilters } from "./VacancyFilters/VacancyFilters";
import { VacancyList } from "./VacancyList/VacancyList";
import { VacancyCityTabs } from "./VacancyCityTabs/VacancyCityTabs";

export const VacanciesPage = () => {
  const filters = useAppSelector(selectFilters);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getVacancies(filters));
  }, [dispatch, filters]);

  return (
    <div>
      <Flex
        direction="column"
        w="100%"
        px={20}
        // px={216}
        gap={32}
      >
        <Flex justify="space-between" align="center" w="100%" gap={20}>
          <Stack align="flex-start" gap={4}>
            <Title order={1}>Список вакансий</Title>
            <Text>по профессии Frontend-разработчик</Text>
          </Stack>

          <Group gap={12} wrap="nowrap">
            <SearchInput />
          </Group>
        </Flex>

        <Flex direction="row" align="flex-start" w="100%" gap={24}>
          <VacancyFilters />

          <Stack gap={16} style={{ flex: 1, minWidth: 0 }}>
            <VacancyCityTabs />
            <VacancyList />
          </Stack>
        </Flex>
      </Flex>
    </div>
  );
};
