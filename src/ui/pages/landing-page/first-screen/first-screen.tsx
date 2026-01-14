import React, { useRef } from "react";
import { Box, keyframes, Typography } from "@mui/material";
import { motion, useScroll, useTransform } from "framer-motion";
import ButtonGroup from "../button-group";
import BlueGrow from "../blue-grow";
import RedGrow from "../red-grow";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";
import DataDevelopmentIcon from "@/icons/landing-page/button-group/data-development.svg";
import DataDecision from "@/icons/landing-page/button-group/data-decision.svg";
import DataSpatial from "@/icons/landing-page/button-group/data-spatial.svg";
import DataForecasting from "@/icons/landing-page/button-group/data-forecasting.svg";
import AiChatbot from "@/icons/landing-page/button-group/chat-bot.svg";
import ApiService from "@/icons/landing-page/button-group/api-service.svg";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";

const gradientAnimation = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 80% 30%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

const FirstScreen: React.FC = () => {
  const t = useTranslations("Header");
  const router = useRouter();
  const { accessibilitySettings } = useThemeSwitcher();

  const buttons = [
    {
      label: `${t("dataDevelopment")}`,
      icon: DataDevelopmentIcon,
      onClick: () => router.push("/services/data-development"),
    },
    {
      label: `${t("dataDecision")}`,
      icon: DataDecision,
      onClick: () => router.push("/services/data-decision"),
    },
    {
      label: `${t("dataSpatial")}`,
      icon: DataSpatial,
      onClick: () => router.push("/services/data-spatial"),
    },
    {
      label: `${t("dataForecasting")}`,
      icon: DataForecasting,
      onClick: () => router.push("/services/data-forecasting"),
    },
    {
      label: `${t("aiChatbot")}`,
      icon: AiChatbot,
      onClick: () => window.location.href = "https://logi.cdd.go.th/cdd_aichatbot",
    },
    {
      label: `${t("apiService")}`,
      icon: ApiService,
      onClick: () => router.push("/services/api-service"),
    },
  ];

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]); // Fade
  const opacity2 = useTransform(scrollYProgress, [0, 0.6], [1, 0]); // Fade

  const { currentTheme } = useThemeSwitcher();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        // background: "linear-gradient(-45deg, #080740, #282457)",
        backgroundSize: "400% 400%",
        animation: `${gradientAnimation} 15s ease infinite`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        ref={ref}
        sx={{
          position: "relative",
          height: "100vh",
          display: "flex",
          paddingTop: "clamp(12vh, 10vw, 20vh)",
          alignItems: "center",
          flexDirection: "column",
          textAlign: "center",
          // backgroundColor: "#191046", // ✅ fallback color on initial load
          backgroundImage: currentTheme === 'normal' ? "url(/images/landing-page/bg_first.png)" : "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <motion.div
          style={{ opacity: opacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeIn" }}
        >
          <Typography
            variant="h1_large"
            sx={{ fontSize: scaleClamp("clamp(32px, 4.5vw, 72px)", accessibilitySettings) }}
            display="block"
          >
            CDD BIG DATA
          </Typography>
        </motion.div>
        <motion.div
          style={{ opacity: opacity2, zIndex: 2 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeIn" }}
        >
          <Typography
            variant="h3_small"
            sx={{ fontSize: scaleClamp("clamp(16px, 2.25vw, 34px)", accessibilitySettings), px: 1 }}
            display="block"
          >
            {t("bigData")}
            <br />
            {t("forDevelopingSustainableQualityofLife")}
          </Typography>
        </motion.div>
        <Box height={"clamp(60px, 7vw, 200px)"}></Box>
        <ButtonGroup buttons={buttons} />
      </Box>
    </Box>
  );
};

export default FirstScreen;
