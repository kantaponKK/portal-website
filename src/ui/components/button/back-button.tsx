"use client";
import { Button, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
export default function BackButton({
  gobackFunction,
}: {
  gobackFunction: () => void;
}) {
  const t = useTranslations("Register");

  return (
    <Button onClick={gobackFunction}>
      <Typography
        variant="h3_medium"
        sx={{
          color: "custom.typography.blue",
        }}
      >
        {`← ${t("back")}`}
      </Typography>
    </Button>
  );
}
