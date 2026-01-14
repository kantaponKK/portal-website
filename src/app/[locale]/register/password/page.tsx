"use client";
import { Link, useRouter } from "@/i18n/navigation";
import { showSnackbarAtom } from "@/lib/atoms/snackbar-atom";
import { useRegistration } from "@/lib/hooks/use-registration";
import LoadingComponent from "@/ui/components/common/loading";
import PasswordPolicy from "@/ui/components/password/password-policy";
import { VisibilityOff, Visibility } from "@mui/icons-material";
import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import { useAtom } from "jotai";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";

export default function Page() {
  const { loading, error, postPassword, postPasswordWithSession, getSession } =
    useRegistration({});
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorPassword, setErrorPassword] = useState("");
  const [, showSnackbar] = useAtom(showSnackbarAtom);
  const [passwordPolicy, setPasswordPolicy] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialCharacter: false,
  });
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams ? searchParams.get("token") : null;
  const t = useTranslations("Register");

  // To prevent hydration issues, useEffect is used to set client-only state
  useEffect(() => {
    setShowPassword(false); // Initially set to false, only after the client renders
    setShowConfirmPassword(false); // Initially set to false, only after the client renders
  }, []);

  useEffect(() => {
    const fetchSession = async () => {
      const sessionData = await getSession();
      if (!sessionData) {
        showSnackbar({
          message: t("password.accessDenyPleaseTryAgain"),
          severity: "error",
        });
      }
    };
    if (token === null) {
      fetchSession();
    }
  }, [getSession, showSnackbar, token]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      setErrorPassword(t("password.mismatchPassword"));
      return;
    }

    if (token === null) {
      const result = await postPasswordWithSession({
        password: password,
      });
      if (result) {
        router.push("/register/complete");
      }
      return;
    } else {
      const result = await postPassword({
        password: password,
        token: token,
      });
      if (result) {
        router.push("/register/complete");
      }
    }
  };

  useEffect(() => {
    if (error) {
      showSnackbar({ message: `${t(`error.${error}`)}`, severity: "error" });
    }
  }, [showSnackbar, error]);

  const validatePassword = (password: string) => {
    setPasswordPolicy({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      specialCharacter: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    });
  };

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setPassword(value);
    validatePassword(value);

    // Reset error when user starts typing again
    if (value === confirmPassword) {
      setErrorPassword(""); // Clear error if passwords match again
    }
  };

  const handleConfirmPasswordChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setConfirmPassword(event.target.value);

    // Check if password and confirm password match
    if (event.target.value === password) {
      setErrorPassword(""); // Clear error if passwords match
    } else {
      setErrorPassword(t("password.mismatchPassword"));
    }
  };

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
          variant="h2_large"
          color="custom.typography.blue"
          gutterBottom
          sx={{ mt: 3 }}
        >
          {t("password.setupPassword")}
        </Typography>

        <Typography
          variant="body1_large"
          gutterBottom
          sx={{ mt: 2 }}
        >
          {t("password.password")}
        </Typography>
        <TextField
          fullWidth
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={handlePasswordChange}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        {/* Password Policy */}
        <PasswordPolicy
          passwordPolicy={{
            length: passwordPolicy.length,
            uppercase: passwordPolicy.uppercase,
            lowercase: passwordPolicy.lowercase,
            number: passwordPolicy.number,
            specialCharacter: passwordPolicy.specialCharacter,
          }}
        />

        {/* Confirm Password */}
        <Typography
          variant="body1_large"
          gutterBottom
          sx={{ mt: 2 }}
        >
          {t("password.confirmPassword")}
        </Typography>
        <TextField
          fullWidth
          type={showConfirmPassword ? "text" : "password"}
          value={confirmPassword}
          onChange={handleConfirmPasswordChange}
          error={!!errorPassword}
          helperText={errorPassword}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 4, height: "50px" }}
          disabled={
            !password ||
            !confirmPassword ||
            password !== confirmPassword ||
            !Object.values(passwordPolicy).every((rule) => rule) ||
            loading
          }
        >
          {loading ? <LoadingComponent></LoadingComponent> : t("confirm")}
        </Button>
      </form>
    </Box>
  );
}
