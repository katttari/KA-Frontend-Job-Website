// import { Button, Flex, Group, Stack, Title, Text, Input } from "@mantine/core";
// import { VacancyList } from "../components/VacancyList/VacancyList";
// import { SearchInput } from "../components/SearchInput.tsx/SearchInput";
// import { FiltersInput } from "../components/FiltersInput/FiltersInput";
// import { SkillsFilterCard } from "../components/SkillsFilterCard/SkillsFilterCard";
// import { SkillsAndTownFilter } from "../components/MainPage/SkillsFilter/SkillsAndTownFilter";

import { Flex, Stack, Title, Group, Text } from "@mantine/core";
import { SearchInput } from "../components/MainPage/SearchInput.tsx/SearchInput";
import { SkillsAndTownFilter } from "../components/MainPage/SkillsFilter/SkillsAndTownFilter";
import { VacancyList } from "../components/MainPage/VacancyList/VacancyList";
import { useEffect } from "react";
import { getVacancies } from "../store/getVacanciesThunk";
import { useAppSelector, useAppDispatch } from "../store/store";
import { selectVacanciesData } from "../store/vacanciesSlice";

export interface VacanciesPageProps {}

export const VacanciesPage = ({}: VacanciesPageProps) => {
  const { vacancies, pagination, filters, isLoading, error } =
    useAppSelector(selectVacanciesData);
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
        {/* // список вакансий + поиск */}
        <Flex justify="space-between" align="center" w="100%" gap={20}>
          {/* список вакансий */}
          <Stack align="flex-start" gap={4}>
            <Title order={1}>Список вакансий</Title>
            <Text>по профессии Frontend-разработчик</Text>
          </Stack>

          {/* поиск */}
          <Group gap={12} wrap="nowrap">
            <SearchInput />
          </Group>
        </Flex>

        {/* фильтр + список */}

        <Flex direction="row" align="flex-start" w="100%" gap={24}>
          <SkillsAndTownFilter />
          <VacancyList />
        </Flex>
      </Flex>
    </div>
  );
};
