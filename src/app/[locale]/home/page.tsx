"use client";

import {
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  CircularProgress,
} from "@mui/material";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import dynamic from "next/dynamic";
import Head from "next/head";
import { useTranslations } from "next-intl";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";
import { scaleClamp } from "@/lib/utils/typography-utils";

const FirstScreen = dynamic(
  () => import("@/ui/pages/landing-page/first-screen/first-screen"),
  {
    ssr: false,
    loading: () => <LoadingFallback />,
  }
);
const CardGroup = dynamic(() => import("@/ui/pages/landing-page/card-group"), {
  ssr: false,
});
const SwiperImages = dynamic(
  () => import("@/ui/pages/landing-page/swiper-images"),
  { ssr: false }
);
const ThirdScreen = dynamic(
  () => import("@/ui/pages/landing-page/third-screen/third-screen"),
  { ssr: false }
);
const FourthScreen = dynamic(
  () => import("@/ui/pages/landing-page/fourth-screen/fourth-screen"),
  { ssr: false }
);
const FlyingString = dynamic(
  () => import("@/ui/pages/landing-page/flying-string"),
  { ssr: false }
);
const UpperMovingRing = dynamic(
  () => import("@/ui/pages/landing-page/upper-moving-ring"),
  { ssr: false }
);
const LowerMovingRing = dynamic(
  () => import("@/ui/pages/landing-page/lower-moving-ring"),
  { ssr: false }
);

const images: { url: any; src: string }[] = [
  {
    url: "/services/data-decision?dashboard=1",
    src: "/images/landing-page/dashboard/4dimension_1.png",
  },
  {
    url: "/services/data-decision?dashboard=2",
    src: "/images/landing-page/dashboard/4dimension_2.png",
  },
  {
    url: "/services/data-decision?dashboard=3",
    src: "/images/landing-page/dashboard/4dimension_3.png",
  },
  {
    url: "/services/data-decision?dashboard=4",
    src: "/images/landing-page/dashboard/4dimension_4.png",
  },
  {
    url: "/services/data-development?dashboard=1",
    src: "/images/landing-page/dashboard/data_1.png",
  },
  {
    url: "/services/data-development?dashboard=5",
    src: "/images/landing-page/dashboard/data_2.png",
  },
  {
    url: "/services/data-development?dashboard=7",
    src: "/images/landing-page/dashboard/data_7.png",
  },
  {
    url: "/services/data-development?dashboard=12",
    src: "/images/landing-page/dashboard/data_jpt.png",
  },
  {
    url: "/services/data-development?dashboard=14",
    src: "/images/landing-page/dashboard/data_otop.png",
  },
  {
    url: "/services/data-development?dashboard=23",
    src: "/images/landing-page/dashboard/data_otop_2.png",
  },
];

const preloadImages = [
  "/images/landing-page/upper_ring.png",
  "/images/landing-page/lower_ring.png",
  "/images/landing-page/star_bg.png",
  "/images/landing-page/api_bg.png",
  "/images/landing-page/bg_first.png",
  "/images/landing-page/bg_second.png",
  "/images/landing-page/string_star.png",
  "/images/landing-page/dashboard_1.png",
  "/images/landing-page/dashboard_2.png",
  "/images/landing-page/dashboard_3.png",
  "/images/landing-page/dashboard_4.png",
];

const LandingPage: React.FC = () => {
  const t = useTranslations("Header");
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const scale2 = useTransform(scrollYProgress, [0, 0.35], [0.8, 1.2]);
  const opacityTitle = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
  const opacityDashboard = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);

  const { currentTheme, accessibilitySettings } = useThemeSwitcher();

  return (
    <Box sx={{ width: "100%", maxWidth: "100vw", overflowX: "hidden" }}>
      <Head>
        {preloadImages.map((src) => (
          <link key={src} rel="preload" as="image" href={src} />
        ))}
      </Head>
      <main>
        {isLargeScreen && currentTheme === 'normal' && <UpperMovingRing />}
        {isLargeScreen && currentTheme === 'normal' && <LowerMovingRing />}
        <FirstScreen />
        <Box
          ref={ref}
          sx={{
            position: "relative",
            width: "100%",
            zIndex: 0,
            backgroundImage: currentTheme === 'normal' ? "url(/images/landing-page/bg_second.png)" : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <Box sx={{ position: "relative", zIndex: 2 }}>
            <motion.div
              style={{ opacity: opacityTitle, scale }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeIn" }}
            >
              <Typography
                variant="h1_large"
                align="center"
                sx={{ fontSize: scaleClamp("clamp(20px, 4vw, 40px)", accessibilitySettings), pt: 12, pb: 6 }}
              >
                {t("informationYouShouldntMiss")}
              </Typography>
            </motion.div>

            <CardGroup />

            <Box height={80} />

            <motion.div
              style={{ opacity: opacityDashboard, scale: scale2 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2, ease: "easeIn" }}
            >
              <Typography
                variant="h1_large"
                align="center"
                sx={{ fontSize: scaleClamp("clamp(20px, 4vw, 40px)", accessibilitySettings), pt: 12, pb: 6 }}
              >
                {t("dashboard")}
              </Typography>
            </motion.div>

            {isLargeScreen && currentTheme === 'normal' && <FlyingString />}
            <SwiperImages images={images} />
            <Box height={240} />
          </Box>
        </Box>
        <ThirdScreen />
        <FourthScreen />
      </main>
    </Box>
  );
};

const LoadingFallback = () => (
  <Box
    height="100vh"
    display="flex"
    alignItems="center"
    justifyContent="center"
  >
  </Box>
);

export default LandingPage;
