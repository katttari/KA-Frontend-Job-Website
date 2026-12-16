import {
  MantineProvider as BaseMantineProvider,
  createTheme,
  type CSSVariablesResolver,
} from "@mantine/core";
import "@mantine/core/styles.css";

// Нужно ли создавать customBlue?
// В Mantine по умолчанию уже есть палитра indigo, где 6-й оттенок (indigo.6) — это #4263EB (Primary в таблице),
// а 8-й (indigo.8) — это #364FC7 (Dark Primary для состояния hover).
// Поэтому переписывать вручную 10 квадратиков из нижней линейки не нужно
// — достаточно просто указать primaryColor: 'indigo' в createTheme.

// Цвета и главный акцент (colors, primaryColor, primaryShade):
// colors — добавление своих палитр (каждая обязательно должна состоять ровно из 10 оттенков от самого светлого [0] до самого тёмного [9]).

// primaryColor — имя цвета из colors, который по умолчанию получат все кнопки (Button),
// активные чекбоксы, ссылки и фокусы инпутов (например, 'customBlue' вместо стандартного 'blue').

// primaryShade — индекс основного оттенка по умолчанию (обычно 6).

// Типографика (fontFamily, headings):
// fontFamily — основной шрифт всего интерфейса (например, 'Open Sans', sans-serif или 'Inter', sans-serif).

// headings — отдельный шрифт, размеры и жирность для заголовков h1–h6 (Title).

// Скругления и тени (defaultRadius, radius, shadows):
// defaultRadius — скругление углов по умолчанию для всех кнопок, карточек и полей ввода ('xs', 'sm', 'md', 'lg', 'xl' или число в пикселях).

const theme = createTheme({
  primaryColor: "indigo", // Закрывает Primary (#4263EB) и Dark Primary (#364FC7)
  fontFamily: "Open Sans, sans-serif",
  // defaultRadius: "md",

  other: {
    primary: "#4263EB",
    darkPrimary: "#364FC7",
    black1: "#0F0F10",
    gray: "rgba(15, 15, 16, 0.5)", // 50%
    lightGray: "rgba(15, 15, 16, 0.3)", // 30%
    preLight: "rgba(15, 15, 16, 0.2)", // 20%
    ultraLight: "rgba(15, 15, 16, 0.1)", // 10%
    background: "#F6F6F7",
    white: "#FFFFFF",
  },
});

const resolver: CSSVariablesResolver = (theme) => ({
  variables: {
    "--color-primary": theme.other.primary,
    "--color-dark-primary": theme.other.darkPrimary,
    "--color-black1": theme.other.black1,
    "--color-gray": theme.other.gray,
    "--color-light-gray": theme.other.lightGray,
    "--color-pre-light": theme.other.preLight,
    "--color-ultra-light": theme.other.ultraLight,
    "--color-bg": theme.other.background,
    "--color-white": theme.other.white,
  },
  light: {
    "--mantine-color-body": theme.other.background,
    "--mantine-color-text": theme.other.black1,
  },
  dark: {},
});

interface ProvidersProps {
  children: React.ReactNode;
}

export function MantineProvider({ children }: ProvidersProps) {
  return (
    <BaseMantineProvider theme={theme} cssVariablesResolver={resolver}>
      {children}
    </BaseMantineProvider>
  );
}
