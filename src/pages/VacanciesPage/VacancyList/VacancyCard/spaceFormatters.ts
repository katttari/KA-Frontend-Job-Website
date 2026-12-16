import type { VacancySpace } from "../../../../types/vacancy";

export interface SpaceBadgeStyle {
  label: string;
  color: string;
  textColor: string;
}

export const vacancySpaceStyles: Record<VacancySpace, SpaceBadgeStyle> = {
  office: {
    label: "ОФИС",
    color: "var(--color-ultra-light)",
    textColor: "var(--color-gray)",
  },
  remote: {
    label: "МОЖНО УДАЛЁННО",
    color: "var(--color-primary)",
    textColor: "var(--color-white)",
  },
  hybrid: {
    label: "ГИБРИД",
    color: "var(--color-black1)",
    textColor: "var(--color-white)",
  },
};

export const defaultSpaceStyle: SpaceBadgeStyle = {
  label: "НЕ УКАЗАНО",
  color: "gray.4",
  textColor: "var(--color-black1)",
};

export const isKnownSpace = (value: string): value is VacancySpace => {
  return value === "office" || value === "remote" || value === "hybrid";
};
