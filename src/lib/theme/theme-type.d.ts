// theme/types.d.ts
import "@mui/material/styles";
import { TypographyVariants } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface TypographyVariants {
    h1_large: React.CSSProperties;
    h2_large: React.CSSProperties;
    h3_medium: React.CSSProperties;
    h3_small: React.CSSProperties;
    body1_large: React.CSSProperties;
    body1_medium: React.CSSProperties;
    body2_medium: React.CSSProperties;
    body3_medium: React.CSSProperties;
    body4_medium: React.CSSProperties;
    footer?: React.CSSProperties;
    header_title?: React.CSSProperties;
    body_link?: React.CSSProperties;
    title_bold?: React.CSSProperties;
    dialog_title?: React.CSSProperties;
  }

  interface TypographyVariantsOptions extends Partial<TypographyVariants> {}

  interface Palette {
    neutral: Palette["primary"];
    custom: {
      button: {
        background: string;
        border: string;
      };
      icon: {
        main: string;
        secondary: string;
        hover: string;
      }
      footer: { main: string };
      typography: {
        primary: string;
        blue: string;
        blueSecondary: string;
        lightBlue?: string;
        white: string;
        black: string;
        grey: string;
        greyTable?: string;
        titleField?: string;
        red: string;
        disabled?: string;
      };
      backgroundColor?: {
        blue?: string;
        blueSecondary?: string;
        white?: string;
        black?: string;
        disabled?: string;
      };
    };
  }

  interface PaletteOptions extends Partial<Palette> {}
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides extends Record<keyof TypographyVariants, true> {}
}
