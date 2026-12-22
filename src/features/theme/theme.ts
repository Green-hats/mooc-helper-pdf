import {
  alpha,
  createTheme,
  type Theme,
  type ThemeOptions,
} from "@mui/material/styles";
import { deepmerge } from "@mui/utils";

declare module "@mui/material/styles" {
  interface ColorRange {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  }

  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface PaletteColor extends ColorRange {}

  interface Palette {
    primaryDark: PaletteColor;
  }

  interface PaletteOptions {
    primaryDark?: Partial<PaletteColor>;
  }

  interface TypographyVariantsOptions {
    fontWeightSemiBold?: number;
    fontWeightExtraBold?: number;
  }

  interface TypographyVariants {
    fontWeightSemiBold: number;
    fontWeightExtraBold: number;
  }
}

const defaultTheme = createTheme();

const blue = {
  50: "#F0F7FF",
  100: "#C2E0FF",
  200: "#99CCF3",
  300: "#66B2FF",
  400: "#3399FF",
  main: "#007FFF",
  500: "#007FFF",
  600: "#0072E5",
  700: "#0059B2",
  800: "#004C99",
  900: "#003A75",
};

const blueDark = {
  50: "#E2EDF8",
  100: "#CEE0F3",
  200: "#91B9E3",
  300: "#5090D3",
  main: "#5090D3",
  400: "#265D97",
  500: "#1E4976",
  600: "#173A5E",
  700: "#132F4C",
  800: "#001E3C",
  900: "#0A1929",
};

const grey = {
  50: "#F3F6F9",
  100: "#E7EBF0",
  200: "#E0E3E7",
  300: "#CDD2D7",
  400: "#B2BAC2",
  500: "#A0AAB4",
  600: "#6F7E8C",
  700: "#3E5060",
  800: "#2D3843",
  900: "#1A2027",
};

const systemFont = [
  "-apple-system",
  "BlinkMacSystemFont",
  '"Segoe UI"',
  "Roboto",
  '"Helvetica Neue"',
  "Arial",
  "sans-serif",
  '"Apple Color Emoji"',
  '"Segoe UI Emoji"',
  '"Segoe UI Symbol"',
];

function getDesignTokens(mode: "light" | "dark"): ThemeOptions {
  const isDark = mode === "dark";

  return {
    palette: {
      mode,
      primary: {
        ...blue,
        ...(isDark && { main: blue[400] }),
      },
      primaryDark: blueDark,
      divider: isDark ? alpha(blue[100], 0.08) : grey[100],
      ...(isDark && {
        background: {
          default: blueDark[800],
          paper: blueDark[900],
        },
      }),
      common: {
        black: "#1D1D1D",
      },
      text: isDark
        ? { primary: "#fff", secondary: grey[400] }
        : { primary: grey[900], secondary: grey[700] },
      grey,
      error: {
        50: "#FFF0F1",
        100: "#FFDBDE",
        200: "#FFBDC2",
        300: "#FF99A2",
        400: "#FF7A86",
        500: "#FF505F",
        main: "#EB0014",
        600: "#EB0014",
        700: "#C70011",
        800: "#94000D",
        900: "#570007",
      },
      success: {
        50: "#E9FBF0",
        100: "#C6F6D9",
        200: "#9AEFBC",
        300: "#6AE79C",
        400: "#3EE07F",
        500: "#21CC66",
        600: "#1DB45A",
        main: isDark ? "#1DB45A" : "#1AA251",
        700: "#1AA251",
        800: "#178D46",
        900: "#0F5C2E",
      },
      warning: {
        50: "#FFF9EB",
        100: "#FFF3C1",
        200: "#FFECA1",
        300: "#FFDC48",
        400: "#F4C000",
        500: "#DEA500",
        main: "#DEA500",
        600: "#D18E00",
        700: "#AB6800",
        800: "#8C5800",
        900: "#5A3600",
      },
    },
    shape: {
      borderRadius: 10,
    },
    spacing: 10,
    typography: {
      fontFamily: ['"IBM Plex Sans"', ...systemFont].join(","),
      fontWeightSemiBold: 600,
      fontWeightExtraBold: 800,
      h1: {
        fontFamily: ['"PlusJakartaSans-ExtraBold"', ...systemFont].join(","),
        fontSize: "clamp(2.625rem, 1.2857rem + 3.5714vw, 4rem)",
        fontWeight: 800,
        lineHeight: 78 / 70,
        ...(!isDark && { color: blueDark[900] }),
      },
      h2: {
        fontFamily: ['"PlusJakartaSans-ExtraBold"', ...systemFont].join(","),
        fontSize: "clamp(1.5rem, 0.9643rem + 1.4286vw, 2.25rem)",
        fontWeight: 800,
        lineHeight: 44 / 36,
        color: isDark ? grey[100] : blueDark[700],
      },
      h6: {
        fontSize: defaultTheme.typography.pxToRem(20),
        lineHeight: 30 / 20,
      },
      button: {
        textTransform: "initial",
        fontWeight: 700,
        letterSpacing: 0,
      },
      subtitle1: {
        fontSize: defaultTheme.typography.pxToRem(18),
        lineHeight: 24 / 18,
        letterSpacing: 0,
        fontWeight: 500,
      },
      body1: {
        fontSize: defaultTheme.typography.pxToRem(16),
        lineHeight: 24 / 16,
        letterSpacing: 0,
      },
      body2: {
        fontSize: defaultTheme.typography.pxToRem(14),
        lineHeight: 21 / 14,
        letterSpacing: 0,
      },
      caption: {
        display: "inline-block",
        fontSize: defaultTheme.typography.pxToRem(12),
        lineHeight: 18 / 12,
        letterSpacing: 0,
        fontWeight: 700,
      },
    },
  };
}

function getSelectedStyles(theme: Theme) {
  const isDark = theme.palette.mode === "dark";
  return {
    color: isDark ? "#fff" : theme.palette.primary[500],
    borderColor: isDark
      ? `${theme.palette.primary[700]} !important`
      : `${theme.palette.primary[500]} !important`,
    backgroundColor: isDark
      ? theme.palette.primaryDark[700]
      : theme.palette.primary[50],
    "&:hover": {
      backgroundColor: isDark
        ? theme.palette.primaryDark[600]
        : theme.palette.primary[100],
    },
  };
}

function getThemedComponents(theme: Theme): ThemeOptions {
  const isDark = theme.palette.mode === "dark";
  const selectedStyles = getSelectedStyles(theme);

  return {
    components: {
      MuiButtonBase: {
        defaultProps: {
          disableTouchRipple: true,
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          sizeLarge: {
            padding: "0.875rem 1rem",
            ...theme.typography.body1,
            lineHeight: 21 / 16,
            fontWeight: 700,
          },
          sizeSmall: {
            padding: theme.spacing(0.5, 1),
            marginLeft: theme.spacing(-1),
          },
          containedPrimary: {
            backgroundColor: theme.palette.primary[500],
            color: "#fff",
          },
        },
      },
      MuiIconButton: {
        variants: [
          {
            props: { color: "primary" },
            style: {
              height: 34,
              width: 34,
              border: `1px solid ${
                isDark ? theme.palette.primaryDark[700] : theme.palette.grey[200]
              }`,
              borderRadius: theme.shape.borderRadius,
              color: isDark
                ? theme.palette.primary[300]
                : theme.palette.primary[500],
              "&:hover": {
                borderColor: isDark
                  ? theme.palette.primaryDark[600]
                  : theme.palette.grey[300],
                background: isDark
                  ? alpha(theme.palette.primaryDark[700], 0.4)
                  : theme.palette.grey[50],
              },
            },
          },
        ],
      },
      MuiContainer: {
        styleOverrides: {
          root: {
            [theme.breakpoints.up("md")]: {
              paddingLeft: theme.spacing(2),
              paddingRight: theme.spacing(2),
            },
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: {
            borderColor: isDark
              ? alpha(theme.palette.primary[100], 0.08)
              : theme.palette.grey[100],
          },
        },
      },
      MuiLink: {
        defaultProps: {
          underline: "none",
        },
        styleOverrides: {
          root: {
            color: isDark
              ? theme.palette.primary[300]
              : theme.palette.primary[600],
            fontWeight: 700,
            display: "inline-flex",
            alignItems: "center",
            "&:hover": {
              color: isDark
                ? theme.palette.primary[200]
                : theme.palette.primary[700],
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 500,
          },
          outlined: {
            color: isDark ? "#fff" : theme.palette.grey[900],
            backgroundColor: "transparent",
            borderColor: isDark
              ? theme.palette.primaryDark[600]
              : theme.palette.grey[300],
          },
        },
      },
      MuiList: {
        styleOverrides: {
          root: {
            padding: 0,
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            padding: "8px",
            textTransform: "none",
            fontWeight: 500,
            fontSize: theme.typography.pxToRem(14),
            color: isDark ? theme.palette.grey[300] : theme.palette.grey[700],
            borderRadius: 0,
            "&:hover": {
              backgroundColor: isDark
                ? alpha(theme.palette.primaryDark[700], 0.4)
                : theme.palette.grey[50],
            },
            "&.Mui-selected": {
              ...selectedStyles,
              borderRadius: 10,
              border: "1px solid",
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            backgroundColor: isDark ? theme.palette.primaryDark[900] : "#fff",
          },
          outlined: {
            display: "block",
            borderColor: isDark
              ? theme.palette.primaryDark[500]
              : theme.palette.grey[200],
            ...(isDark && { backgroundColor: theme.palette.primaryDark[700] }),
          },
        },
      },
      MuiToggleButtonGroup: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? theme.palette.primaryDark[900] : "#fff",
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 500,
            color: isDark ? theme.palette.grey[300] : theme.palette.grey[700],
            borderColor: isDark
              ? theme.palette.primaryDark[500]
              : theme.palette.grey[200],
            "&.Mui-selected": selectedStyles,
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            padding: "5px 9px",
          },
        },
      },
      MuiPaginationItem: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 700,
            color: isDark ? theme.palette.grey[300] : theme.palette.grey[700],
            borderColor: isDark
              ? theme.palette.primaryDark[500]
              : theme.palette.grey[200],
            "&.Mui-selected": selectedStyles,
          },
        },
      },
      MuiCssBaseline: {
        defaultProps: {
          enableColorScheme: true,
        },
        styleOverrides: {
          "*": {
            scrollbarWidth: "thin",
            scrollbarColor: isDark
              ? `${theme.palette.primaryDark[500]} transparent`
              : `${theme.palette.grey[300]} transparent`,
          },
          "*::-webkit-scrollbar": {
            width: 6,
            height: 6,
          },
          "*::-webkit-scrollbar-track": {
            background: "transparent",
          },
          "*::-webkit-scrollbar-thumb": {
            borderRadius: 999,
            backgroundColor: isDark
              ? theme.palette.primaryDark[500]
              : theme.palette.grey[300],
          },
          "*::-webkit-scrollbar-thumb:hover": {
            backgroundColor: isDark
              ? theme.palette.primaryDark[400]
              : theme.palette.grey[400],
          },
        },
      },
    },
  };
}

export function buildAppTheme(mode: "light" | "dark"): Theme {
  const baseTheme = createTheme(getDesignTokens(mode));
  return deepmerge(baseTheme, getThemedComponents(baseTheme));
}
