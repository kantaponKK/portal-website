"use client";
import { useRouter } from "@/i18n/navigation";
import { useRegistration } from "@/lib/hooks/use-registration";
import { Box, Button, Typography } from "@mui/material";
import { motion } from "framer-motion";
import animationData from "@/assets/animations/success.json";
// import Lottie from "react-lottie";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

const Lottie = dynamic(() => import("react-lottie"), { ssr: false }); // Disable SSR for Lottie

export default function Page() {
  const {
    data: user,
    loading,
    error,
  } = useRegistration<{ id: number; name: string }>({
    autoFetch: false,
  });
  const router = useRouter();
  const t = useTranslations("Register");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevent page reload
    router.push("/login"); // Navigate to OTP page
  };

  const options = {
    animationData, // Your Lottie JSON animation data
    loop: false, // Set to true to make the animation loop
    autoplay: true, // Automatically play when it renders
  };

  // return <p>Welcome, {user?.name}!</p>;
  function Content() {
    // if (loading) return <LoadingComponent />;
    // if (error) return <ErrorComponent />;

    return (
      <Button
        type="submit"
        variant="contained"
        color="primary"
        sx={{ mt: 4, height: "50px" }}
        fullWidth
      >
        {t("backToLoginPage")}
      </Button>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: {
          xs: "100%", // Full width on small screens
          sm: "420px", // 300px max width on small screens (sm)
        },
        width: "420px", // Ensures it takes the full width available within maxWidth constraint
        margin: "10 auto", // Center the Box
        px: {
          xs: 2, // Padding on small screens
          sm: 0, // Padding on medium screens
        },
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <form onSubmit={handleSubmit}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Typography variant="h2_large" sx={{ textAlign: "center" }}>
            {t("requestComplete.completeStatus")}
          </Typography>
        </motion.div>
        {/* <div style={{ width: "100%", maxWidth: 400, height: 400, margin: "auto" }}> */}
        <Box sx={{height: "280px"}}>
        <Lottie options={options} height={280} width={280} />
        </Box>
        {/* </div> */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 2 }}
        >
         
          <Typography variant="body1_medium">
            {t("requestComplete.description1")}
          </Typography>
          <Typography variant="body1_medium">
            {t("requestComplete.description2")}
          </Typography>
          <Typography variant="body1_medium">
            {t("requestComplete.description3")}
          </Typography>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 2 }}
        >
          <Content />
        </motion.div>
      </form>
    </Box>
  );
}
