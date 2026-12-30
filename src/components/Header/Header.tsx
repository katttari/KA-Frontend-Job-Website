import { Box, Button, Flex, Group } from "@mantine/core";
import { HeaderLogo } from "../../assets/HeaderLogo";
import { AboutMeIcon } from "../../assets/AboutMeIcon";
import { VacancyIcon } from "../../assets/VacancyIcon";
import { Link } from "react-router";

export const Header = () => {
  return (
    <Flex
      component="header"
      align="center"
      pos="sticky"
      top={0}
      w="100%"
      px={20}
      py={14}
      mb={24}
      bg="var(--color-white)"
      style={{
        boxShadow: "0px 2px 22.5px rgba(28, 29, 31, 0.05)",
        zIndex: 100,
      }}
    >
      <Group justify="flex-start" style={{ flex: 1 }}>
        <Link to={`/vacancies/`}>
          <HeaderLogo />
        </Link>
      </Group>

      <Group gap={24} wrap="nowrap" style={{ flexShrink: 0 }}>
        <Button
          variant="subtle"
          px={4}
          fz={14}
          fw={500}
          c={"var(--color-black1)"}
          rightSection={<VacancyIcon />}
          styles={{
            root: {
              backgroundColor: "transparent",
              cursor: "pointer",
            },
          }}
        >
          Вакансии FE
        </Button>

        <Button
          variant="subtle"
          px={4}
          fw={500}
          c={"var(--color-gray)"}
          leftSection={<AboutMeIcon />}
          styles={{
            root: {
              backgroundColor: "transparent",
              cursor: "pointer",
            },
          }}
        >
          Обо мне
        </Button>
      </Group>

      <Box style={{ flex: 1 }} />
    </Flex>
  );
};
