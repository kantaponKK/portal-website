"use client";
import { useRouter } from "@/i18n/navigation";
import { Box, IconButton, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { clamp } from "framer-motion";
import { useTranslations } from "next-intl";
import { scaleClamp
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "../theme/theme-context";

export default function BackButton() {
  const router = useRouter();
  const t = useTranslations("Header");
  const { accessibilitySettings } = useThemeSwitcher();

  return (
    <Box
      sx={{
        //   position: "absolute",
        //   top: 0,
        //   left: 0,
        display: "inline-flex",
        // width: "100%",
        alignItems: "center",
        //   p: 2, // Padding to prevent overlapping with content
      }}
    >
      <IconButton
        onClick={() => router.back()}
        //   sx={{ ml: { xs: 0, sm: 0 } }}
      >
        <ChevronLeftIcon
          sx={{ fontSize: "clamp(18px, 2vw, 24px)" }}
        />
      </IconButton>
      <Typography
        variant="body1_medium"
        sx={{ ml: 0, cursor: "pointer", fontSize: scaleClamp("clamp(12px, 2vw, 18px)", accessibilitySettings) }}
        onClick={() => router.back()}
        display={{ xs: "none", sm: "block" }} // Hide on mobile
      >
        {t("back")}
      </Typography>
    </Box>
  );
}
