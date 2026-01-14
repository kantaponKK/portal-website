"use client";
import { createTheme } from "@mui/material/styles";
import { createTypography } from "./typography";

export function createNormalTheme(settings: {
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
}) {
  return createTheme({
    typography: createTypography(settings),
    palette: {
      primary: {
        main: "#D16CFF",
        contrastText: '#ffffff',
      },
      secondary: {
        main: "#E38DFF",
      },
      neutral: {
        main: "#6c757d",
        light: "#adb5bd",
        dark: "#495057",
        contrastText: "#ffffff",
      },
      info: {
        main: "#6c757d",
      },
      mode: "light",
      background: {
        default: "#191046",
        paper: "#222222",
      },
      text: {
        primary: "#FFFFFF",
        disabled: "#999999",
      },
      custom: {
        button: {
          background: "#191046",
          border: "#B517FF",
        },
        icon: {
          main: "#E8ABFF",
          secondary: "#FFFFFF",
          hover: "#FFFFFF",
        },
        footer: {
          main: "#0C093A",
        },
        typography: {
          primary: "#FFFFFF",
          blue: "#D16CFF",
          blueSecondary: "#D4D4D4",
          lightBlue: "#5A66FF",
          white: "#FFFFFF",
          black: "#1E1E1E",
          grey: "#606060",
          greyTable: "#6B7280",
          titleField: "#374151",
          red: "#FF0000",
          disabled: "#CDCDCD",
        },
        backgroundColor: {
          blue: "#2B3674",
          blueSecondary: "#616F97",
          white: "#FFFFFF",
          black: "#1E1E1E",
          disabled: "#CDCDCD",
        },
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 16, // Rounded corners
            fontSize: "16px",
            textTransform: "none",
            borderWidth: "2px",
            // borderColor: "transparent",
            // color: 'transparent',
            '&.Mui-disabled': {
              color: '#9e9e9e',             // Grey 500 – for disabled text
              backgroundColor: '#e0e0e0',    // Grey 300 – for contained bg
              borderColor: '#bdbdbd',        // Grey 400 – for outlined border
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: "#3C2C6A",
            borderRadius: 16, // Set border radius
            height: 48, // Set the desired height
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: "outlined", // Ensure outlined variant by default
        },
      },
      MuiRadio: {
        styleOverrides: {
          root: {
            color: '#FFFFFF', // default radio color
          },

        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            color: '#F8F8FF', // neutral text
            border: '3px solid #AAAAAA',
            '&.Mui-selected': {
              color: '#ffffff',
              backgroundColor: '#0072B2', // blue (safe for CVD)
              borderColor: '#0072B2',
              '&:hover': {
                backgroundColor: '#005999',
              },
            },
            '&:hover': {
              border: '3px solid #005999',
            },
          },
        },
      },
      MuiTypography: {
        styleOverrides: {
          root: {
            color: '#FFFFFF', // forces all Typography to be white
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            color: '#FFFFFF', // default icon color
            '&:hover': {
              backgroundColor: '#2b2b2b', // optional: keep default or remove hover bg
            },
          },
        },
      },
      MuiStepIcon: {
        styleOverrides: {
          text: {
            fill: "#ffffff", // color for the number inside the step icon
            '&.Mui-completed': {
              color: "#ffffff", // completed step icon color
            },
          },
        },
      },
    },
  })
};
