import { Card, Select } from "@mantine/core";
import { IconMapPin, IconSelector } from "@tabler/icons-react";

export interface CitySelectProps {
  city: string;
  onCityChange: (city: string) => void;
}

const CITY_OPTIONS = [
  { value: "", label: "Все города" },
  { value: "Москва", label: "Москва" },
  { value: "Санкт-Петербург", label: "Санкт-Петербург" },
];

export const CitySelect = ({ city, onCityChange }: CitySelectProps) => {
  return (
    <Card p={24} radius="lg" bg="var(--color-white)">
      <Select
        id="city-select"
        name="city"
        value={city}
        onChange={(value) => onCityChange(value ?? "")}
        data={CITY_OPTIONS}
        placeholder="Все города"
        radius="md"
        size="md"
        clearable={false}
        leftSection={
          <IconMapPin size={18} stroke={1.75} color="var(--color-light-gray)" />
        }
        rightSection={
          <IconSelector
            size={16}
            stroke={1.75}
            color="var(--color-light-gray)"
          />
        }
        styles={{
          input: {
            backgroundColor: "var(--color-white)",
            fontSize: "14px",
            fontWeight: "400",
            color: city ? "var(--color-black1)" : "var(--color-light-gray)",
          },
          dropdown: {
            borderRadius: "var(--mantine-radius-md)",
            boxShadow: "0px 4px 16px rgba(28, 29, 31, 0.08)",
          },
        }}
      />
    </Card>
  );
};
