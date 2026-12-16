import {
  ActionIcon,
  Card,
  Group,
  Pill,
  Stack,
  TextInput,
  Text,
} from "@mantine/core";
import { IconPlus, IconX } from "@tabler/icons-react";
import { useState } from "react";
import { useAppSelector, useAppDispatch } from "../../../../store/store";
import {
  removeSkills,
  selectSkills,
  setSkills,
} from "../../../../store/vacanciesSlice";

export interface SkillsFiltersInputProps {}

export const SkillsFiltersInput = ({}: SkillsFiltersInputProps) => {
  const skills = useAppSelector(selectSkills);
  const dispatch = useAppDispatch();

  const [inputValue, setInputValue] = useState("");

  const handleAddSkill = (newSkill: string) => {
    const newSkillTrimmed = newSkill.trim();
    if (!newSkillTrimmed) return;

    dispatch(setSkills({ value: newSkillTrimmed }));
    setInputValue("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAddSkill(inputValue);
    }
  };

  return (
    <Card
      p={20}
      radius="lg"
      w="100%"
      bg="var(--color-white)"
      data-testid="skills-card"
      style={{ boxShadow: "0px 2px 16px rgba(28, 29, 31, 0.04)" }}
    >
      <Stack gap={12}>
        <Text fw={600} fz={16} lh={1.3}>
          Ключевые навыки
        </Text>

        <Group gap={8} align="center" wrap="nowrap" w="100%">
          <TextInput
            id="skill-input"
            name="skill"
            value={inputValue}
            onChange={(event) => setInputValue(event.currentTarget.value)}
            onKeyDown={handleKeyDown}
            placeholder="Навык"
            size="xs"
            radius="md"
            style={{ flex: 1, minWidth: 0 }}
          />

          <ActionIcon
            type="button"
            variant="filled"
            radius="md"
            color="blue.6"
            w={34}
            h={30}
            aria-label="Добавить навык"
            onClick={() => handleAddSkill(inputValue)}
            style={{
              flexShrink: 0,
              cursor: "pointer",
              opacity: inputValue.trim() ? 1 : 0.5,
            }}
          >
            <IconPlus size={24} stroke={1.75} />
          </ActionIcon>
        </Group>

        {skills && skills.length > 0 && (
          <Group gap={8} wrap="wrap">
            {skills.map((skill) => (
              <Pill
                key={skill}
                withRemoveButton
                removeButtonProps={{
                  "aria-label": `Удалить ${skill}`,
                  icon: <IconX size={12} stroke={3} />,
                }}
                onRemove={() => dispatch(removeSkills({ value: skill }))}
                pl={16}
                pr={6}
                styles={{
                  root: {
                    backgroundColor: "var(--color-bg)",
                  },
                  remove: {
                    color: "var(--color-light-gray)",
                  },
                }}
              >
                {skill}
              </Pill>
            ))}
          </Group>
        )}
      </Stack>
    </Card>
  );
};
