import { Grid2, Typography } from "@mui/material";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";
interface InformationContentProps {
  attribute: string;
  value: string;
}

export function InformationContent(props: InformationContentProps) {
  const { currentTheme, accessibilitySettings } = useThemeSwitcher();
  const isNormal = currentTheme === 'normal';

  return (
    <Grid2
      container
      direction={"row"}
      justifyContent={"space-between"}
      size={{ xs: 12 }}
    >
      <Grid2 container justifyContent={"start"} size={{ xs: 6 }}>
        <Typography 
          variant="h3_medium" 
          color={isNormal ? "#E0E0E0" : "inherit"} 
          sx={{ fontSize: scaleClamp("clamp(14px, 1.75vw, 20px)", accessibilitySettings) }}
        >
          {props.attribute}
        </Typography>
      </Grid2>
      <Grid2 container justifyContent={"end"} size={{ xs: 6 }}>
        <Typography
          variant="h3_medium"
          align="right"
          sx={{
            width: {
              xs: "100%",
              sm: "100%",
            },
            display: "inline-block",
            wordBreak: "break-word",
            fontSize: scaleClamp("clamp(14px, 1.75vw, 20px)", accessibilitySettings)
          }}
        >
          {validate(props.value)}
        </Typography>
      </Grid2>
    </Grid2>
  );
}

export function InformationMinistryContent(props: InformationContentProps) {
  const { accessibilitySettings } = useThemeSwitcher();

  return (
    <Grid2
      container
      direction={"row"}
      justifyContent={"space-between"}
      size={{ xs: 12 }}
    >
      <Grid2 container justifyContent={"start"} size={{ xl: 3 }}>
        <Typography variant="h3_medium" color="custom.typography.grey">
          {props.attribute}
        </Typography>
      </Grid2>
      <Grid2 container justifyContent={"end"} size={{ xl: 9 }}>
        <Typography
          variant="h3_medium"
          align="right"
          color="custom.typography.blue"
          sx={{
            width: {
              xs: "100%",
              sm: "100%",
            },
            display: "inline-block",
            wordBreak: "break-word",
            fontSize: scaleClamp("clamp(14px, 1.75vw, 20px)", accessibilitySettings)
          }}
        >
          {validate(props.value)}
        </Typography>
      </Grid2>
    </Grid2>
  );
}

function validate(input: string) {
  if (
    typeof input === "string" &&
    input !== null &&
    input !== undefined &&
    input !== "" &&
    input !== "null" &&
    input !== "undefined" &&
    input.replaceAll("-", "") !== "undefined" &&
    input.replaceAll("-", "") !== "null"
  ) {
    return `${input}`;
  } else {
    return "-";
  }
}
