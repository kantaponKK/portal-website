"use client";
import { Box, Typography, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import Image from "next/image";
import GradientButton from "@/ui/components/button/gradient-button";
import Lottie from "react-lottie";
import animationData from "@/assets/animations/not-found.json";

export default function NotFound() {
  const router = useRouter();

  const options = {
    animationData, // Your Lottie JSON animation data
    loop: false, // Set to true to make the animation loop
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
      sx={{
      }}
    >
      {/* <Image src="/images/page_not_found.png" alt="Logo" width={120} height={120} /> */}
              <Box sx={{ height: "280px" }}>
                <Lottie options={options} height={280} width={280} />
              </Box>
      {/* <Typography variant="h2" sx={{mt: 2}}>404</Typography>
      <Typography variant="h6" gutterBottom>Oops! Page not found.</Typography> */}
            <Typography variant="h2" sx={{mt: 2}}>ไม่พบเนื้อหา</Typography>
            <Typography variant="h6" gutterBottom>ขออภัย เราไม่พบเนื้อหานี้ โปรดลองใหม่อีกครั้งภายหลัง</Typography>
      
      {/* <Button variant="contained" onClick={() => router.push("/")} sx={{ mt: 3, backgroundColor: "#2B3674", borderRadius:"16px", fontWeight: 600, padding: "10px 20px", color: "#FFFFFF"}}>
        Go to Homepage
      </Button> */}
      <GradientButton label={"กลับสู่หน้าหลัก"} onClick={() => router.push("/") }/>
    </Box>
  );
}
