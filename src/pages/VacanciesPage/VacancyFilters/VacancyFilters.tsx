import { Stack } from "@mantine/core";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import {
  selectCity,
  selectSkills,
  setCity,
  setSkill,
  removeSkill,
} from "../../../store/vacanciesSlice";
import { CitySelect } from "./CitySelect";
import { SkillsInput } from "./SkillsInput";

export const VacancyFilters = () => {
  const city = useAppSelector(selectCity);
  const skills = useAppSelector(selectSkills);
  const dispatch = useAppDispatch();

  const handleCityChange = (city: string) => {
    dispatch(setCity(city));
  };

  const handleAddSkill = (skill: string) => {
    dispatch(setSkill(skill));
  };

  const handleRemoveSkill = (skill: string) => {
    dispatch(removeSkill(skill));
  };

  return (
    <Stack gap={16} w={{ base: "100%", sm: 316 }} style={{ flexShrink: 0 }}>
      <SkillsInput
        skills={skills ?? []}
        onAddSkill={handleAddSkill}
        onRemoveSkill={handleRemoveSkill}
      />

      <CitySelect city={city ?? ""} onCityChange={handleCityChange} />
    </Stack>
  );
};
