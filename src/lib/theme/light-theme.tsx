"use client";
import { createTheme } from "@mui/material/styles";
import { createTypography } from "./typography";

export function createLightTheme(settings: {
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
}) {
  return createTheme({
    typography: createTypography(settings),
    palette: {
      primary: {
        main: "#F8F8FF",
        contrastText: "#272727", // Black text for better contrast
      },
      secondary: {
        main: "#F8F8FF",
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
      custom: {
        button: {
          background: "#ffffff",
          border: "#000000",
        },
        icon: {
          main: "#000000",
          secondary: "#000000",
          hover: "#000000",
        },
        footer: {
          main: "#ffffff", // Dark background for footer
        },
        typography: {
          primary: "#000000",
          blue: "#000000",
          blueSecondary: "#000000",
          lightBlue: "#000000",
          white: "#000000",
          black: "#1E1E1E",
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
            borderColor: '#1A1A1A',
            color: '#1A1A1A', // Neutral text color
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
            color: '#1A1A1A', // default radio color
            '&.Mui-checked': {
              color: "#1A1A1A", // checked
            },
          },

        },
      },
      MuiTypography: {
        styleOverrides: {
          root: {
            color: '#1A1A1A', // forces all Typography to be white
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            color: '#333333', // neutral text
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
            color: "#CDCDCD",
            '&.Mui-active': {
              color: "#1A1A1A", // active step icon color
            },
            '&.Mui-completed': {
              color: "#1A1A1A", // completed step icon color
            },
          },
          text: {
            fill: "#ffffff", // color for the number inside the step icon
          },
        },
      },
    },
  })
};
