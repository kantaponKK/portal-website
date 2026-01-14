"use client";
import { Box, Typography, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import GradientButton from "@/ui/components/button/gradient-button";
import animationData from "@/assets/animations/not-found.json";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { scaleClamp } from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

const Lottie = dynamic(() => import("react-lottie"), { ssr: false }); // Disable SSR for Lottie
// Import accessibility settings from theme context

export default function NotFound() {
  const router = useRouter();
  const t = useTranslations("Notfound");
  const { accessibilitySettings } = useThemeSwitcher(); 

  const options = {
    animationData, // Your Lottie JSON animation data
    loop: true, // Set to true to make the animation loop
    autoplay: true, // Automatically play when it renders
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      textAlign="center"
      height="100vh"
      sx={{ pt: { xs: 1, md: 2, lg: 8 } }}
    >
      {/* <Image src="/images/page_not_found.png" alt="Logo" width={120} height={120} /> */}
      <Box sx={{ height: "280px" }}>
        <Lottie options={options} height={280} width={280} />
      </Box>
      {/* <Typography variant="h2" sx={{mt: 2}}>404</Typography>
      <Typography variant="h6" gutterBottom>Oops! Page not found.</Typography> */}
      <Typography
        variant="h2_large"
        sx={{ mt: 1, fontSize: scaleClamp("clamp(24px, 3vw, 42px)", accessibilitySettings) }}
      >
        {t("notFound")}
      </Typography>
      <Typography
        variant="h3_medium"
        sx={{ mt: 2, mb: 4, fontSize: scaleClamp("clamp(14px, 2vw, 24px)", accessibilitySettings) }}
        gutterBottom
      >
        {t("pageNotFoundPleaseTryAgain")}
      </Typography>

      {/* <Button variant="contained" onClick={() => router.push("/")} sx={{ mt: 3, backgroundColor: "#2B3674", borderRadius:"16px", fontWeight: 600, padding: "10px 20px", color: "#FFFFFF"}}>
        Go to Homepage
      </Button> */}
      <GradientButton
        label={t("backToHome")}
        onClick={() => router.push("/")}
      />
    </Box>
  );
}
