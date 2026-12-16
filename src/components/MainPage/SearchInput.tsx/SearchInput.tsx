import { Button, Input } from "@mantine/core";
import { SearchIconInput } from "../../../assets/SearchIconInput";
import { useState } from "react";
import { useAppDispatch } from "../../../store/store";
import { setSearch } from "../../../store/vacanciesSlice";

export const SearchInput = () => {
  const dispatch = useAppDispatch();

  const [inputValue, setInputValue] = useState<string>("");

  const handleSearch = (newSearch: string) => {
    const newSearchTrimmed = newSearch.trim();
    if (!newSearchTrimmed) return;

    dispatch(setSearch(newSearchTrimmed));
    setInputValue("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSearch(inputValue);
    }
  };

  return (
    <>
      <Input
        name="search"
        id="vacancy-search"
        variant="default"
        size="md"
        radius="md"
        value={inputValue}
        onChange={(event) => setInputValue(event.currentTarget.value)}
        onKeyDown={handleKeyDown}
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
        size="md"
        fz={16}
        fw={400}
        color="indigo.7"
        onClick={() => handleSearch(inputValue)}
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
