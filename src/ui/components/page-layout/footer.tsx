"use client";
import { socials } from "@/lib/constants/socials";
import { useVisitorCount } from "@/lib/hooks/use-visitor-count";
import { Container, Box, Grid2, Typography, Skeleton, Link } from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "../theme/theme-context";
import { footerService } from "@/lib/constants/footer-service";

export default function Footer() {
  const t = useTranslations("Footer");
  const { loading, error, data, getVisitorCount } = useVisitorCount({
    autoFetch: true,
  });
  const { accessibilitySettings } = useThemeSwitcher();
  interface contactInterface {
    titleName: string;
    iconSrc: string;
    url: string;
  }

  const social: contactInterface[] = socials.map((page) => ({
    titleName: page.titleName,
    iconSrc: page.iconSrc,
    url: page.url,
  }));

  const visitorContent = (() => {
    if (loading) {
      return <Skeleton width={80} height={28} variant="text" />;
    }
    if (error) {
      return t("unavailable");
    }

    return `${(data?.visitor_count ?? 0).toLocaleString()} ${t("times")}`;
  })();

  return (
    <Grid2
      container
      justifyContent={{ xs: "space-between", lg: "center" }}
      alignItems={{ xs: "start", md: "start" }}
      direction={{ xs: "column", lg: "row" }}
      gap={{ xs: 1, md: 2, lg: 10 }}
      sx={{
        px: { xs: 2, lg: 0 },
        py: { xs: 1, md: 1, lg: 2 },
        background: (theme) => theme.palette.custom.footer.main,
        display: { xs: 12, lg: 12 },
      }}
    >
      <Grid2
        container
        direction={"column"}
        justifyContent={{ xs: "start", md: "start", lg: "start" }}
        alignItems={{ xs: "start", md: "start", lg: "start" }}
        gap={1}
        sx={{
          my: { xs: 1, lg: 1 },
          display: { xs: 12, lg: 6 },
        }}
      >
        <Typography
          variant="h2_large"
          sx={{ fontSize: scaleClamp("clamp(16px, 4vw, 24px)", accessibilitySettings) }}
        >
          {t("contact")}
        </Typography>
        <Grid2
          container
          direction={"row"}
          justifyContent={"start"}
          alignItems={{ xs: "start", md: "start", lg: "start" }}
          gap={1}
        >
          <Grid2
            container
            direction={{ xs: "column" }}
            justifyContent={"start"}
            alignItems={"start"}
          // gap={1}
          >
            <Typography variant="footer">
              {t("CDDMI")}
            </Typography>
            <Typography variant="footer">
              {`${t("govComplex")} ${t("buildingB")} ${t("floorNumber")}`}
            </Typography>
            <Typography variant="footer">
              {`${t("CWRoad")} ${t("Laksi")} ${t("postalCodeBkk")}`}
            </Typography>
            <Typography variant="footer">
              {"saraban@cdd.mail.go.th"}
            </Typography>
            <Typography variant="footer">
              {`${t("Phone")} 0-2141-6047`}
            </Typography>
          </Grid2>
        </Grid2>
      </Grid2>
      <Grid2
        container
        direction={"column"}
        justifyContent={{ xs: "start", md: "start", lg: "start" }}
        alignItems={{ xs: "start", md: "start", lg: "start" }}
        gap={1}
        sx={{
          my: { xs: 1, lg: 1 },
          display: { xs: 12, lg: 6 },
        }}
      >
        <Typography
          variant="h2_large"
          sx={{ fontSize: scaleClamp("clamp(16px, 4vw, 24px)", accessibilitySettings) }}
        >
          {t("ourService")}
        </Typography>
        <Grid2
          container
          direction={"row"}
          justifyContent={"start"}
          alignItems={{ xs: "start", md: "start", lg: "start" }}
          gap={1}
        >
          <Grid2
            container
            direction={{ xs: "column" }}
            justifyContent={"start"}
            alignItems={"start"}
          // gap={1}
          >
            {footerService.map((item) => (
              <Link
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                underline="none"
              >
                <Typography variant="footer">
                  {t(item.label)}
                </Typography>
              </Link>
            ))}
          </Grid2>
        </Grid2>
      </Grid2>
      <Grid2
        container
        direction={"column"}
        justifyContent={{ xs: "start", md: "start", lg: "start" }}
        alignItems={{ xs: "start", md: "start", lg: "start" }}
        gap={1}
        sx={{
          my: { xs: 1, lg: 1 },
          display: { xs: 12, lg: 6 },
        }}
      >
        <Typography
          variant="h2_large"
          sx={{ fontSize: scaleClamp("clamp(16px, 4vw, 22px)", accessibilitySettings) }}
        >
          {t("contactSocial")}
        </Typography>
        <Grid2
          container
          direction={{ lg: "row", xl: "row" }}
          justifyContent={"start"}
          alignItems={"start"}
          gap={2}
        >
          {social.map((page) => (
            <Link key={page.titleName} href={page.url} aria-label={`${page.titleName} — opens in a new tab`}>
              <Grid2
                container
                direction="row"
                justifyContent={"start"}
                alignItems={"start"}
                gap={1}
                key={page.titleName}
              >
                <Image
                  src={`${page.iconSrc}`}
                  width={48}
                  height={48}
                  alt={`${page.titleName}_logo`}
                />
              </Grid2>
            </Link>
          ))}
        </Grid2>
      </Grid2>

      <Grid2
        container
        direction={"column"}
        justifyContent={{ xs: "start", md: "start", lg: "start" }}
        alignItems={{ xs: "start", md: "start", lg: "start" }}
        gap={1}
        sx={{
          my: { xs: 1, lg: 1 },
          display: { xs: 12, lg: 6 },
        }}
      >
        <Typography
          variant="h2_large"
          sx={{ fontSize: scaleClamp("clamp(16px, 4vw, 22px)", accessibilitySettings) }}
        >
          {t("visitorCount")}
        </Typography>
        <Typography
          variant="h2_large"
          sx={{ fontSize: scaleClamp("clamp(14px, 3vw, 20px)", accessibilitySettings) }}
        >
          {visitorContent}
        </Typography>
      </Grid2>
    </Grid2>
  );
}
