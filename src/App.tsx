import { Flex } from "@mantine/core";
import "./App.css";
import { Header } from "./components/Header/Header";
import { VacanciesPage } from "./pages/VacanciesPage";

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
      <VacanciesPage />
    </Flex>
  );
}

export default App;
