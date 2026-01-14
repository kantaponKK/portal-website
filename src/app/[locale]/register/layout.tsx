"use client";
import LeftFooter from "@/ui/components/login-layout/left-footer";
import RightContent from "@/ui/components/login-layout/right-content";
import { Box, IconButton, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function Layout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("Register");
  const router = useRouter();
  const pathname = usePathname();

  const BackButton = () => {
    if(pathname === "/register/consent") {
      return (<></>)
    }
    return (
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          display: "flex",
          alignItems: "center",
          p: 2, // Padding to prevent overlapping with content
        }}
      >
        <IconButton
          onClick={() => router.back()}
          sx={{ ml: { xs: 0, sm: 0 } }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Typography
          variant="body1_medium"
          sx={{ ml: 0, cursor: "pointer" }}
          onClick={() => router.back()}
        >
          {t("back")}
        </Typography>
      </Box>
    );
  }

  return (
    <Grid
      container
      columns={{ xs: 6, lg: 12 }}
      sx={{ width: "100%", height: "100vh" }}
    >
      <Grid
        size={6}
        container
        spacing={"20px"}
        alignItems="center"
        justifyContent="center"
        // columns={{ xs: 7, sm: 9, md: 11, lg: 12 }}
        // sx={{ p: 4 }}
      >
        <Grid
          container
          sx={{
            display: "flex",
            justifyContent: "center", // Center content horizontally
            alignItems: "center", // Center content vertically (optional, depending on height)
            mb: 9,
          }}
        >
          <BackButton />
          {children}
          <Grid sx={{ display: { xs: "none", lg: "block" } }}>
            <LeftFooter />
          </Grid>
        </Grid>
      </Grid>
      <Grid size={6} sx={{ display: { xs: "none", lg: "block" } }}>
        <RightContent />
      </Grid>
    </Grid>
    // );
  );
}
