"use client";
import { createTheme } from "@mui/material/styles";
import { createTypography } from "./typography";

export function createDarkTheme(settings: {
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
}) {
  return createTheme({
    typography: createTypography(settings),
    palette: {
      primary: {
        main: "#272727",
        contrastText: "#F8F8FF", // White text for better contrast
      },
      secondary: {
        main: "#272727",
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
      mode: "dark",
      background: {
        default: "#000000",
      },
      custom: {
        button: {
          background: "#000000",
          border: "#ffffff",
        },
        icon: {
          main: "#FFFFFF",
          secondary: "#FFFFFF",
          hover: "#FFFFFF",
        },
        footer: {
          main: "#181818",
        },
        typography: {
          primary: "#FFFFFF",
          blue: "#FFFFFF",
          blueSecondary: "#FFFFFF",
          lightBlue: "#FFFFFF",
          white: "#FFFFFF",
          black: "#FFFFFF",
          grey: "#606060",
          greyTable: "#6B7280",
          titleField: "#374151",
          red: "#CDCDCD",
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
            borderStyle: "solid",
            borderColor: '#F8F8FF',
            color: '#F8F8FF', // Neutral text color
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
            color: '#F8F8FF', // default radio color
            '&.Mui-checked': {
              color: "#F8F8FF", // checked
            },
          },

        },
      },
      MuiTypography: {
        styleOverrides: {
          root: {
            color: '#F8F8FF', // forces all Typography to be white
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
      MuiStepIcon: {
        styleOverrides: {
          root: {
            color: "#9e9e9e",
            '&.Mui-active': {
              color: "#ffffff", // active step icon color
            },
            '&.Mui-completed': {
              color: "#ffffff", // completed step icon color
            },
          },
          text: {
            fill: "#1A1A1A", // color for the number inside the step icon
          },
        },
      },
    },
  })
};

