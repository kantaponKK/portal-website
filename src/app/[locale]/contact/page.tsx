"use client";
import ApiGroup from "@/ui/pages/landing-page/api-group";
import SearchComponent from "@/ui/components/page-layout/search-component";
import { ApiBoxSortInterface } from "@/ui/pages/request-data/api-box";
import React from "react";
import { useTranslations } from "next-intl";
import FrameLayout from "@/ui/components/page-layout/frame-layout";
import { Box, Grid2, Typography } from "@mui/material";
import GradientButton from "@/ui/components/button/gradient-button";
import GoogleMap from "@/ui/pages/contact/google-map";
import TravelByMrt from "@/ui/pages/contact/travel-by-mrt";
import TravelByBus from "@/ui/pages/contact/travel-by-bus";
import TravelByCar from "@/ui/pages/contact/travel-by-car";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

const ProtectedPage: React.FC = () => {
  const { accessibilitySettings } = useThemeSwitcher();
  const t = useTranslations("Contact");
  return (
    <Grid2 container sx={{ px: 2, py: 1 }} spacing={2}>
        {/* Left Column */}
        <Grid2 size={{ xs: 12, md: 6 }} sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {/* Top */}
          <Box>
            <Typography
              variant="h2_large"
              sx={{ fontSize: scaleClamp("clamp(20px, 2vw, 32px)", accessibilitySettings) }}
            >
              {t("tel")}
            </Typography>
            <Typography
              variant="body1_medium"
              sx={{ fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings) }}
            >
              {`${t("tel")}: 0-2141-6047`}
            </Typography>
            <Typography
              variant="body1_medium"
              sx={{ fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings) }}
            >
              {`${t("tel")}: 0-2143-8906-7`}
            </Typography>
          </Box>
          {/* Bottom */}
          <Box>
            <Typography
              variant="body1_medium"
              sx={{ fontSize: scaleClamp("clamp(20px, 2vw, 32px)", accessibilitySettings) }}
            >
              {t("address")}
            </Typography>
            <Typography
              variant="body1_medium"
              sx={{ fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings) }}
            >
              {t("location")}
            </Typography>
            <Box sx={{ py: 3 }}>
              <GradientButton
                label={t("viewMap")}
                onClick={() =>
                  window.open(
                    "https://maps.google.com/maps?ll=13.881472,100.564472&z=10&t=m&hl=th-TH&gl=US&mapclient=embed&cid=1682214324744923145",
                    "_blank"
                  )
                }
                className="gradient-button"
              />
            </Box>
            <GoogleMap />
          </Box>
        </Grid2>

        {/* Right Column */}
        <Grid2 size={{ xs: 12, md: 6 }} sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {/* Top */}
          <Box sx={{ pb: {xs: 0, md: 3}, pt: {xs: 2, md: 0}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: scaleClamp("clamp(20px, 2vw, 32px)", accessibilitySettings) }}
            >
              {t("email")}
            </Typography>
            <Typography
              variant="body1_medium"
              sx={{ fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings) }}
            >
              {"saraban@cdd.mail.go.th"}
            </Typography>
          </Box>
          {/* Bottom */}
          <Box>
            <Typography
              variant="body1_medium"
              sx={{ fontSize: scaleClamp("clamp(20px, 2vw, 32px)", accessibilitySettings) }}
            >
              {t("howToGetTo")}
            </Typography>
            <TravelByMrt />
            <TravelByBus />
            <TravelByCar />
          </Box>
        </Grid2>
    </Grid2>
  );
};
export default ProtectedPage;
