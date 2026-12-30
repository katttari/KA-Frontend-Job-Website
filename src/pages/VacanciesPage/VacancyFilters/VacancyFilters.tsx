import { Stack } from "@mantine/core";
import { useAppSelector } from "../../../store/store";
import { selectCity, selectSkills } from "../../../store/vacanciesSlice";
import { CitySelect } from "./CitySelect";
import { SkillsInput } from "./SkillsInput";
import { useSearchParams } from "react-router";

export const VacancyFilters = () => {
  const city = useAppSelector(selectCity);
  const skills = useAppSelector(selectSkills);

  const [, setSearchParams] = useSearchParams();

  const handleCityChange = (city: string) => {
    setSearchParams((prev) => {
      const cityParams = new URLSearchParams(prev);

      city ? cityParams.set("city", city) : cityParams.delete("city");
      cityParams.delete("page");

      return cityParams;
    });
  };

  const handleAddSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed) return;

    const formattedSkill = trimmed[0].toUpperCase() + trimmed.slice(1);

    if (skills.includes(formattedSkill)) return;

    setSearchParams((prev) => {
      const skillsParams = new URLSearchParams(prev);

      const updatedSkills = [...skills, formattedSkill];

      skillsParams.set("skills", updatedSkills.join(","));
      skillsParams.delete("page");

      return skillsParams;
    });
  };

  const handleRemoveSkill = (skill: string) => {
    setSearchParams((prev) => {
      const skillsParams = new URLSearchParams(prev);

      const updatedDeleteSkills = skills.filter((item) => item !== skill);

      console.log(updatedDeleteSkills);

      skillsParams.set("skills", updatedDeleteSkills.join(","));
      skillsParams.delete("page");

      return skillsParams;
    });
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
