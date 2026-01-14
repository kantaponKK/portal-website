"use client";
import LeftFooter from "@/ui/components/login-layout/left-footer";
import RightContent from "@/ui/components/login-layout/right-content";
import { Box, CircularProgress, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { signIn, useSession } from "next-auth/react";
import { useEffect } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {

  useEffect(() => {
      signIn("keycloak", { callbackUrl: "/th/home" });
  }, []);

  return (
    <Box
    display="flex"
    flexDirection="column"
    alignItems="center"
    justifyContent="center"
    height="100vh"
  >
    <CircularProgress />
    <Typography variant="h6" mt={2}>
      Redirecting to login...
    </Typography>
  </Box>
  
  );
}
