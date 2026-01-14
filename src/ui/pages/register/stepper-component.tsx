"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Step,
  StepLabel,
  Stepper,
  Typography,
} from "@mui/material";
import { usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const steps = ["stepper1", "stepper2", "stepper3", "stepper4"];

// interface Props {
//   activeStep: number;
// }

// export default function StepperComponent({ activeStep }: Props) {
export default function StepperComponent() {
  // const [activeStep, setActiveStep] = useState(0);

  // const handleNext = () => {
  //   setActiveStep((prevStep) => prevStep + 1);
  // };

  // const handleBack = () => {
  //   setActiveStep((prevStep) => prevStep - 1);
  // };
  const pathname = usePathname();
  const t = useTranslations("Register");

  // Map pathname to step index
  const getStepFromPath = () => {
    if (pathname.includes("/register/information/agency")) return 0;
    if (pathname.includes("/register/information/personal")) return 1;
    if (pathname.includes("/register/information/coordinator")) return 2;
    if (pathname.includes("/register/information/document")) return 3;
    return 0; // Default step
  };

  const activeStep = getStepFromPath();

  return (
    <Box sx={{ width: "100%", mx: "auto" }}>
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label, index) => (
          <Step key={index}>
            <StepLabel>
              <Typography
                sx={{
                  typography: {
                    xs: "body3_medium",
                    sm: "body2_medium",
                  },
                }}
              >
                {t(`information.${label}`)}
              </Typography>
            </StepLabel>
          </Step>
        ))}
      </Stepper>
      <Box sx={{ mt: 1, textAlign: "center" }}>
        {/* <Typography variant="h6">
          {activeStep === steps.length
            ? "Registration Complete!"
            : `ขั้นตอนที่ ${activeStep + 1}: ${steps[activeStep]}`}
        </Typography> */}

        {/* <Box sx={{ mt: 3, display: "flex", justifyContent: "center", gap: 2 }}>
          <Button variant="contained" disabled={activeStep === 0} onClick={handleBack}>
            Back
          </Button>
          <Button variant="contained" color="primary" onClick={handleNext}>
            {activeStep === steps.length - 1 ? "Finish" : "Next"}
          </Button>
        </Box> */}
      </Box>
    </Box>
  );
}
