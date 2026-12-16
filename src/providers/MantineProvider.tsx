import {
  MantineProvider as BaseMantineProvider,
  createTheme,
  type CSSVariablesResolver,
} from "@mantine/core";

const theme = createTheme({
  primaryColor: "indigo",
  fontFamily: "Open Sans, sans-serif",

  other: {
    primary: "#4263EB",
    darkPrimary: "#364FC7",
    black1: "#0F0F10",
    gray: "rgba(15, 15, 16, 0.5)",
    lightGray: "rgba(15, 15, 16, 0.3)",
    preLight: "rgba(15, 15, 16, 0.2)",
    ultraLight: "rgba(15, 15, 16, 0.1)",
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
