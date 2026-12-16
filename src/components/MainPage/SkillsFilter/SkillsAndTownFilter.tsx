import { Stack } from "@mantine/core";
import { CitySelect } from "./CitySelect/CitySelect";
import { SkillsFiltersInput } from "./SkillsFiltersInput/SkillsFiltersInput";

export interface SkillsAndTownFilterProps {}

export const SkillsAndTownFilter = ({}: SkillsAndTownFilterProps) => {
  return (
    <Stack gap={16} w={316} style={{ flexShrink: 0 }}>
      <SkillsFiltersInput />
      <CitySelect />
    </Stack>
  );
};
