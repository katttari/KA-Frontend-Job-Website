import { Flex, Stack, Title, Group, Text, Divider } from "@mantine/core";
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
    <Flex
      direction="column"
      w="100%"
      // px={20}
      // px={216}
      gap={32}
    >
      <Flex
        direction={{ base: "column", sm: "row" }}
        justify="space-between"
        align={{ base: "stretch", sm: "center" }}
        w="100%"
        maw={1048}
        mx="auto"
        px={20}
        gap={20}
      >
        <Stack align="flex-start" gap={4}>
          <Title order={1} fz={26} fw={700}>
            Список вакансий
          </Title>
          <Text fz={20} fw={500} c="var(--color-gray)">
            по профессии Frontend-разработчик
          </Text>
        </Stack>

        <Group
          gap={12}
          wrap="nowrap"
          w="100%"
          maw={{ base: "100%", sm: 510 }}
          style={{ minWidth: 0 }}
        >
          <SearchInput />
        </Group>
      </Flex>

      <Divider color="var(--color-ultra-light)" size={1} />

      <Flex
        direction={{ base: "column", sm: "row" }}
        align={{ base: "center", sm: "flex-start" }}
        w="100%"
        maw={1048}
        mx="auto"
        px={20}
        gap={24}
      >
        <VacancyFilters />

        <Stack
          gap={16}
          w={{ base: "100%", sm: 316 }}
          style={{ flex: 1, minWidth: 0 }}
        >
          <VacancyCityTabs />
          <VacancyList />
        </Stack>
      </Flex>
    </Flex>
  );
};
