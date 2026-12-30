import { Button, Input } from "@mantine/core";
import { SearchIconInput } from "../../../assets/SearchIconInput";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

export const SearchInput = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const inputValueURL = searchParams.get("search") ?? "";

  const [inputValue, setInputValue] = useState<string>(inputValueURL);

  useEffect(() => {
    setInputValue(inputValueURL);
  }, [inputValueURL]);

  const handleSearch = () => {
    const trimmed = inputValue.trim();

    setSearchParams((prev) => {
      const inputSearchParams = new URLSearchParams(prev);

      trimmed
        ? inputSearchParams.set("search", trimmed)
        : inputSearchParams.delete("search");

      inputSearchParams.delete("page");

      return inputSearchParams;
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSearch();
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
        style={{ flex: 1, minWidth: 0 }}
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
        onClick={handleSearch}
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
