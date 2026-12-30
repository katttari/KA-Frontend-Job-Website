import { Flex, Stack, Title, Group, Text, Divider } from "@mantine/core";
import { useEffect, useMemo } from "react";
import { getVacancies } from "../../store/getVacanciesThunk";
import { useAppDispatch } from "../../store/store";
import { setFilters } from "../../store/vacanciesSlice";
import { SearchInput } from "./SearchInput/SearchInput";
import { VacancyFilters } from "./VacancyFilters/VacancyFilters";
import { VacancyList } from "./VacancyList/VacancyList";
import { VacancyCityTabs } from "./VacancyCityTabs/VacancyCityTabs";
import {
  DEFAULT_SKILLS,
  type VacancyFilters as VacancyFiltersType,
} from "../../types/vacancy";
import { useSearchParams } from "react-router";

export const VacanciesPage = () => {
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const pageParam = Number(searchParams.get("page"));
  const isInvalidPage = searchParams.has("page") && pageParam <= 1;

  const vacancyFiltersURL = useMemo<VacancyFiltersType>(() => {
    const skillsParam = searchParams.get("skills");

    return {
      search: searchParams.get("search") ?? "",
      city: searchParams.get("city") ?? "",
      page: pageParam > 0 ? pageParam : 1,
      skills:
        skillsParam !== null
          ? skillsParam
              .split(",")
              .map((skill) => skill.trim())
              .filter(Boolean)
          : DEFAULT_SKILLS,
    };
  }, [searchParams, pageParam]);

  useEffect(() => {
    if (isInvalidPage) {
      const params = new URLSearchParams(searchParams);

      params.delete("page");

      setSearchParams(params, { replace: true });
      return;
    }

    dispatch(setFilters(vacancyFiltersURL));
    dispatch(getVacancies(vacancyFiltersURL));
  }, [
    dispatch,
    vacancyFiltersURL,
    isInvalidPage,
    searchParams,
    setSearchParams,
  ]);

  return (
    <Flex direction="column" w="100%" gap={24}>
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

      <Stack w="100%" maw={1048} mx="auto" px={20} gap={24}>
        <Flex pl={{ base: 0, sm: 340 }}>
          <VacancyCityTabs />
        </Flex>

        <Flex
          direction={{ base: "column", sm: "row" }}
          align={{ base: "stretch", sm: "flex-start" }}
          w="100%"
          gap={24}
        >
          <VacancyFilters />
          <VacancyList />
        </Flex>
      </Stack>
    </Flex>
  );
};
