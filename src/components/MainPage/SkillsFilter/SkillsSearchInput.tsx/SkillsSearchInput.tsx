import { Button, Input } from "@mantine/core";
import { SearchIconInput } from "../../../../assets/SearchIconInput";

export const SearchInput = () => {
  return (
    <>
      <Input
        name="search"
        id="vacancy-search"
        variant="default"
        size="md"
        radius="md"
        placeholder="Должность или название компании"
        leftSection={<SearchIconInput />}
        fz={16}
        fw={400}
        w={403}
        styles={{
          input: {
            backgroundColor: "var(--mantine-color-body)",
          },
        }}
      />
      <Button
        variant="filled"
        radius="sm"
        size="sm"
        fz={16}
        fw={400}
        color="indigo.7"
        styles={{
          root: {
            cursor: "pointer",
          },
        }}
      >
        Найти
      </Button>
    </>
  );
};
