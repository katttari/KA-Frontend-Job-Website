import { Button, Card, Flex, Group, Stack, Text, Title } from "@mantine/core";
import type { Vacancy } from "../../types/vacancy";
import { SpaceBadge } from "./SpaceBadge";
import { Link } from "react-router";

export interface VacancyCardProps {
  vacancy: Vacancy;
  withButton: boolean;
}

export const VacancyCard = ({ vacancy, withButton }: VacancyCardProps) => {
  const salary = vacancy.salary;
  const formattedSalary = salary.slice(0, -3) + " " + salary.slice(-3) + " ₽";

  return (
    <Card
      p={24}
      radius="lg"
      w="100%"
      bg="var(--color-white)"
      data-testid="vacancy-card"
      style={{ boxShadow: "0px 2px 16px rgba(28, 29, 31, 0.04)" }}
    >
      <Flex
        gap="md"
        justify="space-between"
        align="flex-start"
        direction="column"
      >
        <Stack gap={8}>
          <Title
            c="var(--color-dark-primary)"
            order={3}
            fz={20}
            fw={600}
            lh={1.2}
          >
            {vacancy.name}
          </Title>

          <Group gap={16}>
            <Text c="var(--color-black1)" fz={16} fw={400}>
              {formattedSalary}
            </Text>
            <Text c="var(--color-gray)" fz={14} fw={400}>
              Опыт {vacancy.experience}
            </Text>
          </Group>
        </Stack>

        <Stack gap={6} align="flex-start">
          <Text c="var(--color-gray)" fz={14} fw={400}>
            {vacancy.company_name}
          </Text>
          <SpaceBadge space={vacancy.space} />
          <Text c="var(--color-black1)" fz={16} fw={400}>
            {vacancy.city}
          </Text>
        </Stack>

        {withButton && (
          <Button
            component={Link}
            to={`/vacancies/${vacancy.id}`}
            variant="filled"
            radius="sm"
            size="sm"
            fz={14}
            fw={400}
            color="dark.6"
            styles={{
              root: {
                cursor: "pointer",
              },
            }}
          >
            Смотреть вакансию
          </Button>
        )}
      </Flex>
    </Card>
  );
};
