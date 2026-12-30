import { Card, Flex, Text, Title } from "@mantine/core";
import { VacancyCard } from "../../components/VacancyCard/VacancyCard";
import { useParams } from "react-router";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { getVacancyById } from "../../store/getVacancyByIdThunk";
import {
  selectSelectedVacancy,
  selectIsVacancyLoading,
  selectVacancyError,
} from "../../store/vacanciesSlice";

export const AboutVacancyPage = () => {
  const vacancy = useAppSelector(selectSelectedVacancy);
  const isLoading = useAppSelector(selectIsVacancyLoading);
  const error = useAppSelector(selectVacancyError);
  const dispatch = useAppDispatch();

  const { id } = useParams();

  useEffect(() => {
    if (id) {
      dispatch(getVacancyById(id));
    }
  }, [dispatch, id]);

  if (isLoading) {
    return (
      <Text ta="center" c="gray.7">
        Загрузка вакансии...
      </Text>
    );
  }

  if (error) {
    return (
      <Text ta="center" c="red.9">
        {error}
      </Text>
    );
  }

  if (!id) {
    return <Text ta="center">Вакансия не найдена</Text>;
  }

  if (!vacancy || String(vacancy.id) !== id) {
    return null;
  }

  return (
    <Flex direction="column" w="100%" gap={24}>
      <Flex
        direction="column"
        justify="space-between"
        align={{ base: "stretch", sm: "center" }}
        w="100%"
        maw={698}
        mx="auto"
        px={20}
        gap={20}
      >
        <VacancyCard vacancy={vacancy} withButton={false} />

        <Card
          p={24}
          radius="lg"
          w="100%"
          bg="var(--color-white)"
          data-testid="vacancy-card-by-id"
          style={{ boxShadow: "0px 2px 16px rgba(28, 29, 31, 0.04)" }}
        >
          <Flex
            gap="md"
            justify="space-between"
            align="flex-start"
            direction="column"
          >
            <Title order={2} fz={20} fw={600}>
              Компания
            </Title>
            <Text c="var(--color-black1)" fz={16} fw={400}>
              {vacancy.about_company}
            </Text>
            <Title order={3} fz={16} fw={600}>
              О вакансии:
            </Title>
            <Text c="var(--color-black1)" fz={16} fw={400}>
              {vacancy.description}
            </Text>
          </Flex>
        </Card>
      </Flex>
    </Flex>
  );
};
