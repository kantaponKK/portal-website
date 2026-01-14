"use client";
import { Link, useRouter } from "@/i18n/navigation";
import { showSnackbarAtom } from "@/lib/atoms/snackbar-atom";
import { useRegistration } from "@/lib/hooks/use-registration";
import LoadingComponent from "@/ui/components/common/loading";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useAtom } from "jotai";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export default function Page() {
  const { data, loading, error, registerSession, postEmail } = useRegistration(
    {}
  );
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [idcard, setIdCard] = useState("");
  const [idcardError, setIdCardError] = useState("");
  const router = useRouter();
  const [, showSnackbar] = useAtom(showSnackbarAtom);
  const t = useTranslations("Register");

  const handleIdCardChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.replace(/\D/g, "");
    setIdCard(value);
    setIdCardError(""); // Clear error while typing
  };

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
    setEmailError(""); // Clear error while typing
  };

  const handleEmailBlur = () => {
    if (!isValidEmail(email)) {
      setEmailError(t("pleaseEnterCorrectEmail"));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    console.log("Submit!");
    event.preventDefault(); // Prevent page reload

    if (!email || emailError) return; // Stop if email is invalid
    const result = await postEmail({ email: email });
    if (result) {
      router.push("/register/otp");
    }
  };

  useEffect(() => {
    if (error) {
      showSnackbar({ message: `${t(`error.${error}`)}`, severity: "error" });
    }
  }, [error, showSnackbar]);

  return (
    <Box
      sx={{
        maxWidth: { xs: "100%", sm: "400px" },
        width: "400px",
        margin: "10 auto",
        px: { xs: 2, sm: 0 },
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <form onSubmit={handleSubmit}>
        <Typography
          variant="body1_large"
          gutterBottom
          sx={{ mt: 3 }}
        >
          {t("email")}
        </Typography>
        <TextField
          fullWidth
          type="email"
          value={email}
          onChange={handleEmailChange}
          onBlur={handleEmailBlur}
          error={!!emailError}
          helperText={emailError}
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 4, height: "50px" }}
          disabled={!email || !!emailError || loading}
        >
          {loading ? <LoadingComponent></LoadingComponent> : t("nextButton")}
        </Button>
      </form>
    </Box>
  );
}
