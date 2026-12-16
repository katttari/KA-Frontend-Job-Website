import { Badge } from "@mantine/core";
import type { VacancySpace } from "../../../../types/types";
import {
  vacancySpaceStyles,
  defaultSpaceStyle,
  isKnownSpace,
} from "./SpaceFormatters";

export interface SpaceBadgeProps {
  space: VacancySpace;
}

export const SpaceBadge = ({ space }: SpaceBadgeProps) => {
  const badgeStyle = isKnownSpace(space)
    ? vacancySpaceStyles[space]
    : defaultSpaceStyle;

  return (
    <Badge
      color={badgeStyle.color}
      c={badgeStyle.textColor}
      radius="xs"
      size="xs"
      fz={9}
      fw={700}
    >
      {badgeStyle.label}
    </Badge>
  );
};
