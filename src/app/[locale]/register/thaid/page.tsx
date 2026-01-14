"use client";
import { Link, useRouter } from "@/i18n/navigation";
import { showSnackbarAtom } from "@/lib/atoms/snackbar-atom";
import { useRegistration } from "@/lib/hooks/use-registration";
import { Box, Button, Typography, useTheme } from "@mui/material";
import { useAtom } from "jotai";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
export default function Page() {
  const {
    data: user,
    loading,
    error,
    createSession,
  } = useRegistration<{ id: number; name: string }>({
    autoFetch: false,
  });
  const router = useRouter();
  const t = useTranslations("Register");
  const [, showSnackbar] = useAtom(showSnackbarAtom);
  const theme = useTheme();

  useEffect(() => {
    if (error) {
      showSnackbar({ message: `${t(`error.${error}`)}`, severity: "error" });
    }
  }, [showSnackbar, error]);
  // call crteate session when the component mounts
  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const statusQueryParams = queryParams.get("status");
    const codeQueryParams = queryParams.get("code");
    if (statusQueryParams === "success") {
      router.push("/register/email"); // Redirect to the next page
    } else if (statusQueryParams === "fail") {
      if (codeQueryParams === "409") {
        showSnackbar({
          message: t("thaid.idIsAlreadyBeenRegistered"),
          severity: "error",
        });
      } else {
        showSnackbar({
          message: t("thaid.errorOccurPleaseTryAgainLater"),
          severity: "error",
        });
      }
    }
  }, [router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevent page reload
    // router.push("/register/email"); // Navigate to OTP page

    const result = await createSession();
    const url = result?.url;
    if (!url) {
      showSnackbar({
        message: t("thaid.errorOccurPleaseStartOverAgain"),
        severity: "error",
      });
    }

    window.open(url, "_self"); // Open the URL in the same tab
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
        {t("thaid.registerButton")}
      </Button>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: {
          xs: "100%", // Full width on small screens
          sm: "400px", // 300px max width on small screens (sm)
        },
        width: "400px", // Ensures it takes the full width available within maxWidth constraint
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
        <Typography variant="h3_medium" sx={{ textAlign: "left", maskType: 8 }}>
          {t("thaid.text")}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "center", my: 2 }}>
          <Image
            src="/images/thaid.png"
            alt="thaid"
            width={160}
            height={160}
            style={{ borderRadius: "24px",
              border: `2px solid ${theme.palette.text.disabled}`
             }}
          />
        </Box>
        <Content />
      </form>
    </Box>
  );
}
