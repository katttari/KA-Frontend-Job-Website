import { Flex, Text } from "@mantine/core";
import { Header } from "./components/Header/Header";
import { VacanciesPage } from "./pages/VacanciesPage/VacanciesPage";
import { AboutVacancyPage } from "./pages/AboutVacancyPage/AboutVacancyPage";
import { Navigate, Route, Routes } from "react-router";

function App() {
  return (
    <Flex
      maw={1440}
      px={0}
      pb={84}
      pos="relative"
      direction="column"
      mx="auto"
      w="100%"
    >
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/vacancies" replace />} />
        <Route path="/vacancies" element={<VacanciesPage />} />
        <Route path="/vacancies/:id" element={<AboutVacancyPage />} />
        <Route
          path="*"
          element={
            <Text ta="center" c="red.9">
              Страница не найдена
            </Text>
          }
        />
      </Routes>
    </Flex>
  );
}

export default App;
