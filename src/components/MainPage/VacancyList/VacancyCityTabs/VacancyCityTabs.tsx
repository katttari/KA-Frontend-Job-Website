import { useState } from "react";
import { Tabs } from "@mantine/core";
import styles from "./VacancyCityTabs.module.scss";

export const VacancyCityTabs = () => {
  const [activeCity, setActiveCity] = useState<string | null>("moscow");

  return (
    <Tabs
      value={activeCity}
      onChange={setActiveCity}
      variant="default"
      radius="xs"
      orientation="horizontal"
      color="var(--color-primary)"
      mb={24}
      classNames={{ list: styles.cityTabs }}
    >
      <Tabs.List>
        <Tabs.Tab value="moscow" fz={14} fw={400}>
          Москва
        </Tabs.Tab>
        <Tabs.Tab value="spb" fz={14} fw={400}>
          Санкт-Петербург
        </Tabs.Tab>
      </Tabs.List>
    </Tabs>
  );
};
